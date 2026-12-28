"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useStudioMotion } from "./studio-interactive";

export function StoryRecording({ name, title, active, expanded }: { name: string; title: string; active: boolean; expanded: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { paused, reduced } = useStudioMotion();
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [device, setDevice] = useState(false);
  const clip = device ? "jewellery-device" : name;
  const path = `/assets/stories/previews/${clip}`;
  const shouldPlay = active && visible && !paused && (choice ?? !reduced);

  useEffect(() => {
    if (!root.current) return;
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting && entry.intersectionRatio >= .45);
      if (entry.isIntersecting) setLoaded(true);
    }, { threshold: [0, .45] });
    observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (shouldPlay) {
      const pending = player.play();
      pending?.then(() => { if (!active || paused || document.hidden) player.pause(); }).catch(() => {});
    } else player.pause();
    return () => player.pause();
  }, [shouldPlay, active, paused, clip, loaded]);

  useEffect(() => {
    const visibility = () => {
      if (document.hidden) video.current?.pause();
      else if (shouldPlay) video.current?.play().catch(() => {});
    };
    document.addEventListener("visibilitychange", visibility);
    return () => document.removeEventListener("visibilitychange", visibility);
  }, [shouldPlay]);

  return <div ref={root} className="story-recording">
    <video key={clip} ref={video} src={loaded ? `${path}.mp4` : undefined} poster={loaded ? `${path}.jpg` : undefined} width={name === "animation-studio" ? 672 : name === "design-studio" ? 932 : device ? 1136 : 628} height={name === "animation-studio" ? 478 : name === "design-studio" ? 710 : device ? 780 : 446} muted loop playsInline preload="none" controls={expanded} aria-label={`${title} recorded website walkthrough (silent)`} onPlay={event => { if (paused) event.currentTarget.pause(); else setPlaying(true); }} onPause={() => setPlaying(false)} onError={() => setFailed(true)}>
      Your browser cannot play this website recording.
    </video>
    <div className="story-recording-tools">
      <span>RECORDED WALKTHROUGH</span>
      {name === "jewellery" && <button type="button" onClick={() => { setDevice(value => !value); setFailed(false); }} aria-label={`${device ? "Full website" : "Device view"}: ${title} recording`}>{device ? "FULL WEBSITE" : "DEVICE VIEW"}</button>}
      <button type="button" disabled={paused || failed} aria-label={`${playing ? "Pause" : "Play"} ${title} recording`} onClick={() => setChoice(!playing)}>{playing ? <Pause size={12} /> : <Play size={12} />}<span>{playing ? "PAUSE" : "PLAY"}</span></button>
    </div>
    {failed && <p className="story-recording-error">Preview unavailable. <a href={`${path}.mp4`}>Open the recording</a>.</p>}
  </div>;
}
