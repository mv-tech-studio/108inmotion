"use client";

import { useEffect, useState } from "react";
import { STUDIO_NAV, studioHref, type StudioSectionId } from "@/lib/studio-routes";

function headerOffset() {
  return (document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 90) + 16;
}

/** Jump in one frame; never animate past the intervening scroll scenes. */
export function jumpToStudioAnchor(href: string, updateHistory = false, focus = false) {
  let id: string;
  try { id = decodeURIComponent(studioHref(href).slice(1)); } catch { return false; }
  const target = document.getElementById(id);
  if (!target) return false;
  const disclosure = target.closest("details");
  if (disclosure) disclosure.open = true;
  if (updateHistory && location.hash !== `#${id}`) history.pushState(null, "", `#${encodeURIComponent(id)}`);
  const top = id === "top" || id === "main" ? 0 : Math.max(0, scrollY + target.getBoundingClientRect().top - headerOffset());
  scrollTo({ top, behavior: "instant" });
  if (focus) {
    const temporaryTabIndex = !target.hasAttribute("tabindex");
    if (temporaryTabIndex) target.setAttribute("tabindex", "-1");
    target.focus({ preventScroll: true });
    if (temporaryTabIndex) target.addEventListener("blur", () => target.removeAttribute("tabindex"), { once: true });
  }
  // Scene-specific anchors (for example an individual roadmap milestone) can
  // select the right card after the page has arrived at its destination.
  if (updateHistory) dispatchEvent(new HashChangeEvent("hashchange"));
  return true;
}

export function useActiveStudioSection() {
  const [active, setActive] = useState<StudioSectionId>("top");
  useEffect(() => {
    const groups = STUDIO_NAV.map(section => ({
      id: section.id,
      element: document.querySelector<HTMLElement>(`[data-studio-section="${section.id}"]`),
    }));
    let frame = 0;
    let initialFrame = 0;
    let interacted = false;
    let settled = false;
    const settleTimer = setTimeout(() => { settled = true; }, 1500);
    const initialHash = location.hash;
    const update = () => {
      frame = 0;
      let current: StudioSectionId = "top";
      const line = headerOffset() + 8;
      for (const group of groups) {
        if (group.element && group.element.getBoundingClientRect().top <= line) current = group.id;
      }
      setActive(previous => previous === current ? previous : current);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const align = () => {
      if (location.hash) jumpToStudioAnchor(location.hash);
      schedule();
    };
    const settle = () => {
      if (!settled && !interacted && initialHash && location.hash === initialHash) align();
      schedule();
    };
    const interact = () => { interacted = true; };
    const observer = new ResizeObserver(settle);
    const main = document.getElementById("main");
    if (main) observer.observe(main);
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    addEventListener("hashchange", align);
    addEventListener("popstate", align);
    addEventListener("wheel", interact, { passive: true });
    addEventListener("touchstart", interact, { passive: true });
    addEventListener("pointerdown", interact, { passive: true });
    addEventListener("keydown", interact);
    initialFrame = requestAnimationFrame(() => { initialFrame = requestAnimationFrame(settle); });
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(initialFrame);
      clearTimeout(settleTimer);
      observer.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      removeEventListener("hashchange", align);
      removeEventListener("popstate", align);
      removeEventListener("wheel", interact);
      removeEventListener("touchstart", interact);
      removeEventListener("pointerdown", interact);
      removeEventListener("keydown", interact);
    };
  }, []);
  return active;
}
