"use client";

import { Children, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useStudioMotion } from "./studio-interactive";

const subscribeHydration = () => () => {};
const smallQuery = "(max-height: 740px)";
const subscribeSmall = (callback: () => void) => {
  const media = matchMedia(smallQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const clamp = (value: number) => Math.max(0, Math.min(1, value));

export function ServiceWave({ children, labels, heading }: { children: ReactNode; labels: string[]; heading: ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const progress = useRef(0);
  const scriptedLeft = useRef(0);
  const navigate = useRef<(index: number) => void>(() => {});
  const drag = useRef<{ id: number; x: number; left: number } | null>(null);
  const [position, setPosition] = useState(0);
  const { paused, reduced } = useStudioMotion();
  const hydrated = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const small = useSyncExternalStore(subscribeSmall, () => matchMedia(smallQuery).matches, () => false);
  const enabled = hydrated && !reduced && !small;
  const items = Children.toArray(children);

  useEffect(() => {
    const section = root.current;
    const sticky = stage.current;
    const rail = viewport.current;
    if (!section || !sticky || !rail) return;
    const slots = Array.from(rail.querySelectorAll<HTMLElement>(".service-wave-slot"));
    let frame = 0;
    let forcePaint = false;
    const geometry = () => {
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      const last = slots[slots.length - 1];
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
      const current = Math.min(slots.length - 1, Math.round(progress.current * (slots.length - 1)));
      setPosition(value => value === current ? value : current);
      slots.forEach(slot => {
        if (reduced) { slot.style.removeProperty("transform"); return; }
        if (paused && !forcePaint) return;
        const distance = slot.offsetLeft + slot.offsetWidth / 2 - rail.scrollLeft - rail.clientWidth / 2;
        const offset = Math.max(-1.4, Math.min(1.4, distance / rail.clientWidth));
        // Upright planes on the inside of a cylindrical reel. The outer cards
        // turn toward the centre and move closer to the camera, like the reference.
        const turn = -offset * 48;
        const depth = Math.abs(offset) * 130;
        const rise = -offset * offset * 35;
        slot.style.transform = `translate3d(0, ${rise}px, ${depth}px) rotateY(${turn}deg)`;
      });
      forcePaint = false;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    navigate.current = index => {
      const { start, range, maximum } = geometry();
      const p = clamp(index / Math.max(1, slots.length - 1));
      if (enabled) {
        if (paused) { progress.current = p; scriptedLeft.current = p * maximum; rail.scrollLeft = scriptedLeft.current; forcePaint = true; schedule(); }
        scrollTo({ top: start + p * range, behavior: paused ? "instant" : "smooth" });
      }
      else rail.scrollTo({ left: p * maximum, behavior: reduced || paused ? "instant" : "smooth" });
    };
    const horizontal = () => {
      if (enabled && Math.abs(rail.scrollLeft - scriptedLeft.current) > 2) {
        const { start, range, maximum } = geometry();
        if (maximum) scrollTo({ top: start + rail.scrollLeft / maximum * range, behavior: "instant" });
      }
      schedule();
    };
    const targetHash = () => {
      let id: string;
      try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      const index = slots.findIndex(slot => target && slot.contains(target));
      if (index >= 0) navigate.current(index);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(sticky);
    observer.observe(rail);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    addEventListener("hashchange", targetHash);
    rail.addEventListener("scroll", horizontal, { passive: true });
    schedule();
    if (location.hash === "#custom-software") requestAnimationFrame(targetHash);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      removeEventListener("scroll", schedule); removeEventListener("resize", schedule); removeEventListener("hashchange", targetHash);
      rail.removeEventListener("scroll", horizontal); navigate.current = () => {};
    };
  }, [enabled, paused, reduced, items.length]);

  const release = () => {
    if (drag.current && viewport.current?.hasPointerCapture(drag.current.id)) viewport.current.releasePointerCapture(drag.current.id);
    drag.current = null;
    viewport.current?.removeAttribute("data-dragging");
  };

  return (
    <section id="user-stories" className={`services-section service-reel user-story-reel${enabled ? " reel-scroll-enabled" : ""}`} ref={root} aria-label="05 / Our user stories: who we build for">
      <div className="service-reel-stage" ref={stage}>
        <div className="section-wrap service-reel-heading">{heading}</div>
        <div className="service-wave">
          <div className="service-wave-viewport" ref={viewport} role="region" aria-label="Who we build for, curved horizontal reel" tabIndex={0}
            onPointerDown={event => {
              if (event.pointerType !== "mouse" || event.button !== 0 || (event.target as HTMLElement).closest("a, button")) return;
              drag.current = { id: event.pointerId, x: event.clientX, left: event.currentTarget.scrollLeft };
              event.currentTarget.setPointerCapture(event.pointerId);
              event.currentTarget.setAttribute("data-dragging", "true");
            }}
            onPointerMove={event => {
              if (!drag.current) return;
              event.preventDefault();
              event.currentTarget.scrollLeft = drag.current.left - (event.clientX - drag.current.x);
            }}
            onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release}
            onKeyDown={event => {
              if (event.target !== viewport.current) return;
              if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
                event.preventDefault();
                navigate.current(event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : position + (event.key === "ArrowRight" ? 1 : -1));
              }
            }}>
            <div className="service-wave-rail" role="list">
              {items.map((item, index) => <div className="service-wave-slot" role="listitem" key={index}>{item}</div>)}
            </div>
          </div>
          <div className="section-wrap service-wave-controls">
            <div className="service-wave-caption"><span>{enabled ? "SCROLL TO TURN THE REEL" : "SWIPE OR DRAG TO EXPLORE"}</span><span>{String(position + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span></div>
            <div className="service-wave-dots" role="group" aria-label="Choose a user story">
              {labels.map((label, index) => <button key={label} type="button" aria-label={`Show ${label}`} aria-pressed={position === index} onClick={() => navigate.current(index)}><span /></button>)}
            </div>
            <div className="service-wave-buttons">
              <button type="button" aria-label="Previous user story" disabled={position === 0} onClick={() => navigate.current(position - 1)}><ArrowLeft size={16} /></button>
              <button type="button" aria-label="Next user story" disabled={position === items.length - 1} onClick={() => navigate.current(position + 1)}><ArrowRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
