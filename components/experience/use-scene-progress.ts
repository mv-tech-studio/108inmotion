"use client";

import { useEffect, useRef } from "react";
import { useStudioMotion } from "./studio-interactive";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** Natural scroll progression; the complete composition is the no-JS fallback. */
export function useSceneProgress<T extends HTMLElement>() {
  const root = useRef<T>(null);
  const { paused, reduced } = useStudioMotion();
  const pausedRef = useRef(paused);
  const refresh = useRef<() => void>(() => {});
  useEffect(() => { pausedRef.current = paused; if (!paused) refresh.current(); }, [paused]);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (reduced) { element.style.setProperty("--scene-progress", "1"); return; }
    element.classList.add("scene-motion");
    let frame = 0;
    const path = element.querySelector<SVGPathElement>("[data-motion-path]");
    const marker = element.querySelector<SVGCircleElement>("[data-path-marker]");
    const length = path?.getTotalLength() ?? 0;
    const paint = () => {
      frame = 0;
      if (pausedRef.current || document.hidden) return;
      const box = element.getBoundingClientRect();
      element.dataset.inView = String(box.top < innerHeight && box.bottom > 0);
      if (box.top > innerHeight || box.bottom < 0) return;
      const progress = clamp((innerHeight * .72 - box.top) / Math.max(1, box.height - innerHeight * .22));
      element.style.setProperty("--scene-progress", String(progress));
      element.querySelectorAll<HTMLElement>("[data-scene-item]").forEach((item, index, items) => {
        item.style.setProperty("--item-progress", String(clamp(progress * (items.length + .5) - index * .72)));
      });
      if (path && marker) {
        const point = path.getPointAtLength(progress * length);
        marker.setAttribute("cx", String(point.x)); marker.setAttribute("cy", String(point.y));
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    refresh.current = schedule;
    const resize = new ResizeObserver(schedule); resize.observe(element);
    addEventListener("scroll", schedule, { passive: true }); addEventListener("resize", schedule);
    document.addEventListener("visibilitychange", schedule); schedule();
    return () => {
      refresh.current = () => {};
      cancelAnimationFrame(frame); resize.disconnect();
      removeEventListener("scroll", schedule); removeEventListener("resize", schedule);
      document.removeEventListener("visibilitychange", schedule);
      element.classList.remove("scene-motion"); element.removeAttribute("data-in-view");
      element.style.removeProperty("--scene-progress");
      element.querySelectorAll<HTMLElement>("[data-scene-item]").forEach(item => item.style.removeProperty("--item-progress"));
    };
  }, [reduced]);
  return root;
}
