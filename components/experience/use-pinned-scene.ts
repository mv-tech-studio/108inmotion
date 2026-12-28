"use client";

import { useEffect, type RefObject } from "react";

/** Let tall scenes scroll fully into view before pinning on short screens. */
export function usePinnedScene(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const stage = ref.current;
    if (!stage || !enabled) return;
    const measure = () => {
      stage.style.setProperty("--motion-stage-top", `${innerHeight - stage.offsetHeight}px`);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      removeEventListener("resize", measure);
      stage.style.removeProperty("--motion-stage-top");
    };
  }, [ref, enabled]);
}
