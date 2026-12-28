"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
// import { ConnectedExample } from "./connected-example";
import { LivingSignal } from "./living-signal";
import { usePinnedScene } from "./use-pinned-scene";
import { MotionToggle, useStudioMotion } from "./studio-interactive";

const subscribeHydration = () => () => {};
const clamp = (value: number) => Math.max(0, Math.min(1, value));
const phase = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};

export function HeroJourney({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const outside = useRef<HTMLDivElement>(null);
  const inside = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const { paused, reduced } = useStudioMotion();
  const hydrated = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const enabled = hydrated && !reduced && !paused;
  usePinnedScene(stage, enabled);

  useEffect(() => {
    if (!enabled || !root.current || !stage.current) return;
    const outsideElement = outside.current;
    const insideElement = inside.current;
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (!root.current || !stage.current || !outside.current || !inside.current) return;
      const section = root.current.getBoundingClientRect();
      const viewport = stage.current.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(stage.current).top) || 0;
      if (!paused && !outside.current.querySelector(":focus-visible")) {
        progress.current = clamp((top - section.top) / Math.max(1, section.height - viewport.height));
      }
      const p = progress.current;
      const art = outside.current.querySelector<HTMLElement>(".hero-art-wrap");
      if (!art) return;
      const box = art.getBoundingClientRect();
      const cx = box.left + box.width / 2;
      const cy = box.top + box.height / 2;
      const dx = viewport.left + viewport.width / 2 - cx;
      const dy = viewport.top + viewport.height / 2 - cy;
      const t = phase(p, .12, .7);
      const endScale = Math.hypot(viewport.width, viewport.height) / Math.max(1, box.width * .28) * 1.2;
      root.current.style.setProperty("--entry-scale", String(Math.exp(Math.log(Math.max(1, endScale)) * t)));
      root.current.style.setProperty("--entry-x", `${dx * t}px`);
      root.current.style.setProperty("--entry-y", `${dy * t}px`);
      root.current.style.setProperty("--entry-sides", String(1 - phase(p, .08, .25)));
      root.current.style.setProperty("--entry-cards", String(1 - phase(p, .22, .45)));
      root.current.style.setProperty("--entry-lettering", String(1 - phase(p, .3, .54)));
      root.current.style.setProperty("--entry-outside", String(1 - phase(p, .72, .84)));
      root.current.style.setProperty("--entry-reveal", `${phase(p, .48, .85) * Math.hypot(viewport.width, viewport.height) * .6}px`);
      root.current.style.setProperty("--entry-focus-x", `${cx - viewport.left + dx * t}px`);
      root.current.style.setProperty("--entry-focus-y", `${cy - viewport.top + dy * t}px`);
      root.current.style.setProperty("--entry-inside", String(phase(p, .48, .58)));
      root.current.style.setProperty("--signal-reveal", String(phase(p, .64, .94)));
      root.current.style.setProperty("--signal-copy", String(phase(p, .78, .96)));
      root.current.dataset.scene = p < .65 ? "orbit" : "signal";
      outside.current.inert = p > .46;
      inside.current.inert = p < .76;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    const observer = new ResizeObserver(schedule);
    observer.observe(stage.current);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      if (outsideElement) outsideElement.inert = false;
      if (insideElement) insideElement.inert = false;
    };
  }, [enabled, paused]);

  return (
    <section id="top" ref={root} className={`hero-journey${enabled ? " hero-scroll-enabled" : ""}`} aria-label="108 in motion: a world of possibilities">
      <div className="hero-journey-sticky" ref={stage}>
        <div className="hero hero-orbit-scene section-wrap" ref={outside}>{children}</div>
        <div className="hero-next-scene" ref={inside}>
          {/* <ConnectedExample /> — architect example saved, hidden at your request. */}
          <LivingSignal />
        </div>
        <div className="hero-journey-controls"><MotionToggle /></div>
      </div>
    </section>
  );
}
