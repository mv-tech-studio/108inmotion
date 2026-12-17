"use client";

import { useEffect, useRef, useSyncExternalStore, type ReactNode } from "react";
// import { ConnectedExample } from "./connected-example";
import { ArrowUpRight } from "lucide-react";
import { MotionToggle, useStudioMotion } from "./studio-interactive";

const shortQuery = "(max-width: 700px), (max-height: 650px)";
const subscribe = (callback: () => void) => {
  const media = matchMedia(shortQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const subscribeHydration = () => () => {};
const clamp = (value: number) => Math.max(0, Math.min(1, value));
const phase = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function LivingSignal() {
  const nodes = [[210, 270], [790, 270], [135, 435], [865, 435], [300, 565], [700, 565]];
  return (
    <>
      <div className="signal-atmosphere" aria-hidden="true" />
      <div className="signal-floor" aria-hidden="true" />
      <svg className="living-signal" viewBox="0 0 1000 700" aria-hidden="true">
        <defs>
          <radialGradient id="signal-aura"><stop stopColor="var(--accent)" stopOpacity=".28" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0" /></radialGradient>
          <radialGradient id="signal-pearl" cx=".35" cy=".25"><stop stopColor="var(--text-primary)" /><stop offset=".32" stopColor="var(--accent-soft)" /><stop offset=".7" stopColor="#6c5535" /><stop offset="1" stopColor="var(--bg-primary)" /></radialGradient>
          <linearGradient id="signal-thread"><stop stopColor="var(--accent)" stopOpacity=".1" /><stop offset=".5" stopColor="var(--accent-soft)" stopOpacity=".9" /><stop offset="1" stopColor="var(--accent)" stopOpacity=".1" /></linearGradient>
        </defs>
        <ellipse cx="500" cy="390" rx="310" ry="250" fill="url(#signal-aura)" />
        <g className="signal-filaments" fill="none" stroke="url(#signal-thread)" strokeWidth=".8">
          {Array.from({ length: 23 }, (_, i) => {
            const shift = (i - 11) * 9;
            return <path key={i} pathLength="1" d={`M${45 + i * 10} ${440 + shift}C260 ${105 + shift} 335 ${650 - shift} 500 390S750 ${90 + shift} ${955 - i * 10} ${440 - shift}`} />;
          })}
        </g>
        <g className="signal-connections" stroke="var(--accent)" strokeOpacity=".5" fill="none">
          {nodes.map(([x, y], index) => <path key={index} pathLength="1" d={`M500 390Q${x < 500 ? 340 : 660} ${y < 390 ? 230 : 540} ${x} ${y}`} />)}
        </g>
        <g className="signal-nodes">
          {nodes.map(([x, y], index) => <g key={index} transform={`translate(${x} ${y})`}><circle r="19" fill="var(--accent-soft)" fillOpacity=".05" stroke="var(--accent)" strokeOpacity=".3" /><circle r="5" fill={index % 2 ? "var(--accent)" : "var(--text-primary)"} /><circle r="10" fill="none" stroke="var(--accent-soft)" strokeOpacity=".25" /></g>)}
        </g>
        <ellipse cx="500" cy="390" rx="129" ry="48" fill="none" stroke="var(--accent-soft)" strokeOpacity=".4" transform="rotate(-24 500 390)" />
        <circle cx="500" cy="390" r="61" fill="url(#signal-pearl)" stroke="var(--accent)" strokeOpacity=".6" />
        <ellipse cx="500" cy="390" rx="129" ry="48" fill="none" stroke="var(--accent)" strokeOpacity=".5" transform="rotate(24 500 390)" />
        <path d="M500 365V415M475 390H525" stroke="var(--text-primary)" strokeOpacity=".65" strokeWidth=".8" />
      </svg>
      <div className="signal-copy">
        <span className="eyebrow">THE MOMENT YOUR WORLD OPENS UP</span>
        <h2>Good work.<br /><em>Set in motion.</em></h2>
      </div>
      <div className="signal-bottom-copy">
        <p>A story people feel.<br />Connections that carry it further.</p>
        <a className="quiet-link" href="#story">It begins with you <ArrowUpRight size={16} /></a>
      </div>
      <div className="signal-signature" aria-hidden="true"><span>STORY</span><i /><span>CONNECTION</span><i /><span>POSSIBILITY</span></div>
    </>
  );
}

export function HeroJourney({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const outside = useRef<HTMLDivElement>(null);
  const inside = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const { paused, reduced } = useStudioMotion();
  const hydrated = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const short = useSyncExternalStore(subscribe, () => matchMedia(shortQuery).matches, () => false);
  const enabled = hydrated && !reduced && !short;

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
