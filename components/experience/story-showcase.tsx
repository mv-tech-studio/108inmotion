"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import { useStudioMotion } from "./studio-interactive";
import { WEBSITE_STORIES, WebsiteStory } from "./story-sites";

const subscribeHydration = () => () => {};
const smallQuery = "(max-height: 740px)";
const subscribeSmall = (callback: () => void) => {
  const media = matchMedia(smallQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function StoryShowcase() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const navigate = useRef<(index: number) => void>(() => {});
  const scriptedLeft = useRef(0);
  const progress = useRef(0);
  const drag = useRef<{ id: number; x: number; left: number } | null>(null);
  const [position, setPosition] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);
  const { paused, reduced } = useStudioMotion();
  const hydrated = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const small = useSyncExternalStore(subscribeSmall, () => matchMedia(smallQuery).matches, () => false);
  const enabled = hydrated && !reduced && !small;

  useEffect(() => {
    const section = root.current;
    const sticky = stage.current;
    const rail = viewport.current;
    if (!section || !sticky || !rail) return;
    const cards = Array.from(rail.querySelectorAll<HTMLElement>(".website-story-card"));
    let frame = 0;
    const geometry = () => {
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      const last = cards[cards.length - 1];
      const padding = parseFloat(getComputedStyle(rail.firstElementChild!).paddingRight) || 0;
      const width = last ? last.offsetLeft + last.offsetWidth + padding : rail.clientWidth;
      return { start: section.getBoundingClientRect().top + scrollY - top, range: Math.max(1, section.offsetHeight - sticky.offsetHeight), maximum: Math.max(0, width - rail.clientWidth) };
    };
    const paint = () => {
      frame = 0;
      const { start, range, maximum } = geometry();
      if (enabled && !paused) {
        progress.current = clamp((scrollY - start) / range);
        scriptedLeft.current = progress.current * maximum;
        rail.scrollLeft = scriptedLeft.current;
      } else if (!enabled) progress.current = maximum ? rail.scrollLeft / maximum : 0;
      const index = Math.min(cards.length - 1, Math.round(progress.current * (cards.length - 1)));
      setPosition(current => current === index ? current : index);
      section.style.setProperty("--story-progress", String(progress.current));
      cards.forEach(card => {
        if (reduced) { card.style.removeProperty("transform"); card.style.removeProperty("opacity"); return; }
        if (paused) return;
        const distance = card.offsetLeft + card.offsetWidth / 2 - rail.scrollLeft - rail.clientWidth / 2;
        const offset = Math.max(-1.5, Math.min(1.5, distance / rail.clientWidth));
        card.style.transform = `translateY(${Math.abs(offset) * 30}px) rotateY(${-offset * 7}deg) scale(${1 - Math.min(.07, Math.abs(offset) * .045)})`;
        card.style.opacity = String(1 - Math.min(.24, Math.abs(offset) * .22));
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    navigate.current = index => {
      const { start, range, maximum } = geometry();
      const p = clamp(index / (cards.length - 1));
      if (enabled && !paused) scrollTo({ top: start + p * range, behavior: "smooth" });
      else {
        progress.current = p;
        scriptedLeft.current = p * maximum;
        rail.scrollTo({ left: p * maximum, behavior: reduced || paused ? "instant" : "smooth" });
        if (enabled) scrollTo({ top: start + p * range, behavior: "instant" });
        schedule();
      }
    };
    const horizontal = () => {
      if (enabled && Math.abs(rail.scrollLeft - scriptedLeft.current) > 2) {
        const { start, range, maximum } = geometry();
        if (maximum) scrollTo({ top: start + rail.scrollLeft / maximum * range, behavior: "instant" });
      }
      schedule();
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(sticky); observer.observe(rail);
    addEventListener("scroll", schedule, { passive: true }); addEventListener("resize", schedule);
    rail.addEventListener("scroll", horizontal, { passive: true }); schedule();
    return () => { cancelAnimationFrame(frame); observer.disconnect(); removeEventListener("scroll", schedule); removeEventListener("resize", schedule); rail.removeEventListener("scroll", horizontal); navigate.current = () => {}; };
  }, [enabled, paused, reduced]);

  useEffect(() => {
    const modal = dialog.current;
    if (!modal) return;
    if (expanded === null) { modal.close(); return; }
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    if (!modal.open) modal.showModal();
    return () => { document.documentElement.style.overflow = previousOverflow; };
  }, [expanded]);

  const release = () => {
    const current = drag.current;
    drag.current = null;
    if (current && viewport.current?.hasPointerCapture(current.id)) viewport.current.releasePointerCapture(current.id);
    viewport.current?.removeAttribute("data-dragging");
  };

  return <>
    <section id="experiences" className={`story-showcase${enabled ? " story-scroll-enabled" : ""}`} ref={root} aria-label="04 / Feel the possibilities: immersive website stories">
      <div className="story-showcase-stage" ref={stage}>
        <Image src="/assets/stories/Satin%20gold%20emblem%20in%20shadow.png" alt="" fill sizes="100vw" className="story-showcase-backdrop" />
        <div className="story-showcase-shade" aria-hidden="true" />
        <div className="section-wrap story-showcase-heading"><div><span className="eyebrow">04 / FEEL THE POSSIBILITIES</span><h2>A world within <em>your work.</em></h2></div><p>Recorded design references. Explore how a profession can become a story.</p></div>
        <div className="storybook-viewport" ref={viewport} role="region" aria-label={`Explore ${WEBSITE_STORIES.length} website stories`} tabIndex={0}
          onKeyDown={event => {
            if (event.target !== viewport.current) return;
            if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
              event.preventDefault(); navigate.current(event.key === "Home" ? 0 : event.key === "End" ? WEBSITE_STORIES.length - 1 : position + (event.key === "ArrowRight" ? 1 : -1));
            }
          }}
          onPointerDown={event => {
            if (event.pointerType !== "mouse" || event.button !== 0 || (event.target as Element).closest("button,a,input,select,video")) return;
            drag.current = { id: event.pointerId, x: event.clientX, left: event.currentTarget.scrollLeft };
            event.currentTarget.setPointerCapture(event.pointerId); event.currentTarget.setAttribute("data-dragging", "true");
          }}
          onPointerMove={event => { if (drag.current) { event.preventDefault(); event.currentTarget.scrollLeft = drag.current.left - (event.clientX - drag.current.x); } }}
          onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}>
          <div className="storybook-track" role="list">
            {WEBSITE_STORIES.map((story, index) => <article className="website-story-card" key={story.title} role="listitem" aria-label={`${story.title}, ${story.type.toLowerCase()}`}>
              <div className="story-browser"><div className="story-browser-bar"><span className="story-browser-dots" aria-hidden="true"><i /><i /><i /></span><span>{story.title} / {story.recording ? "recorded reference" : story.type === "OUR STUDIO" ? "our studio" : "website concept"}</span><button type="button" aria-label={`Expand ${story.title} website preview`} onClick={() => setExpanded(index)}><Maximize2 size={13} /><span>OPEN PREVIEW</span></button></div><div className="story-preview"><WebsiteStory index={index} active={index === position && expanded === null} /></div></div>
              <div className="website-story-caption"><div><span>{story.type}</span><p>{story.caption}</p></div><a className="quiet-link" href="#contact">Make it yours <ArrowUpRight size={14} /></a></div>
            </article>)}
          </div>
        </div>
        <div className="section-wrap story-showcase-controls"><span className="story-position">{String(position + 1).padStart(2, "0")} <i /> {String(WEBSITE_STORIES.length).padStart(2, "0")}</span><div className="story-chapters" role="group" aria-label="Choose a website story">{WEBSITE_STORIES.map((story, index) => <button type="button" key={story.title} aria-pressed={index === position} aria-label={`Show ${story.title} story`} onClick={() => navigate.current(index)}><span /></button>)}</div><div className="story-step-buttons"><button type="button" aria-label="Previous website story" disabled={position === 0} onClick={() => navigate.current(position - 1)}><ArrowLeft size={16} /></button><button type="button" aria-label="Next website story" disabled={position === WEBSITE_STORIES.length - 1} onClick={() => navigate.current(position + 1)}><ArrowRight size={16} /></button></div></div>
      </div>
    </section>
    <dialog className="story-preview-dialog" ref={dialog} aria-label={expanded === null ? "Website preview" : `${WEBSITE_STORIES[expanded].title} website preview`} onClose={() => setExpanded(null)}><div className="story-dialog-bar"><span>{expanded === null ? "" : WEBSITE_STORIES[expanded].title} / {expanded !== null && WEBSITE_STORIES[expanded].recording ? "recorded reference" : expanded !== null && WEBSITE_STORIES[expanded].type === "OUR STUDIO" ? "our studio" : "design concept"}</span><button type="button" aria-label="Close website preview" onClick={() => setExpanded(null)}><X size={19} /></button></div><div className="story-preview expanded-story-preview">{expanded !== null && <WebsiteStory index={expanded} expanded />}</div><div className="story-dialog-footer"><span>Explore the details. Recorded references are video previews.</span><a className="quiet-link" href="#contact" onClick={() => setExpanded(null)}>Create your story <ArrowUpRight size={15} /></a></div></dialog>
  </>;
}
