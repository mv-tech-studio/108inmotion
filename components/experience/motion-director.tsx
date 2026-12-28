"use client";

// @refresh reset

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const clamp = (value: number) => Math.max(0, Math.min(1, value));

/** Progressive enhancement: content stays visible before hydration and without JS. */
export function MotionDirector({ paused, reduced }: { paused: boolean; reduced: boolean }) {
  const pathname = usePathname();
  const pausedRef = useRef(paused);
  const animations = useRef<Animation[]>([]);
  const updateRef = useRef<() => void>(() => {});

  useEffect(() => {
    pausedRef.current = paused;
    animations.current.forEach((animation) => {
      if (animation.playState === "finished") return;
      if (paused) animation.finish();
      else animation.play();
    });
    if (!paused) updateRef.current();
  }, [paused]);

  useEffect(() => {
    if (reduced) return;
    const root = document.querySelector<HTMLElement>(".studio-site");
    if (!root) return;
    root.classList.add("motion-enabled");
    const targets = Array.from(root.querySelectorAll<HTMLElement>(
      ".section-heading, .story-intro, .story-prompt, .growth-journey li, .discovery-method, .discovery-illustration, .example-copy, .service-card, .automation-copy, .process-row, .faq-list details, .package-card, .contact-intro, .contact-form",
    ));
    const reveal = (element: HTMLElement, delay = 0) => {
      if (element.dataset.revealed) return;
      element.dataset.revealed = "true";
      element.style.removeProperty("opacity");
      if (pausedRef.current) return;
      const animation = element.animate([
        { opacity: 0, transform: "translate3d(0, 34px, 0)" },
        { opacity: 1, transform: "translate3d(0, 0, 0)" },
      ], { duration: 850, delay, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
      animations.current.push(animation);
      element.querySelectorAll<HTMLElement>(".heading-word").forEach((word) => {
        const order = Number(word.style.getPropertyValue("--word-order"));
        const textAnimation = word.animate([
          { transform: "translate3d(0, 108%, 0) rotate(3deg)" },
          { transform: "translate3d(0, 0, 0) rotate(0deg)" },
        ], { duration: 1150, delay: delay + order * 32, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
        animations.current.push(textAnimation);
      });
      if (pausedRef.current) animation.finish();
    };
    const observer = new IntersectionObserver((entries) => {
      let order = 0;
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target as HTMLElement, (order++ % 4) * 85);
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });
    targets.forEach((element) => {
      if (element.dataset.revealed) return;
      // Never hide the destination of a deep link or content above the viewport.
      if (element.getBoundingClientRect().top < innerHeight * .95) reveal(element);
      else {
        element.style.opacity = "0";
        observer.observe(element);
      }
    });
    root.querySelectorAll<HTMLElement>(".hero-line > span").forEach((line, index) => {
      const animation = line.animate([
        { transform: "translateY(110%) rotate(3deg)" },
        { transform: "translateY(0) rotate(0deg)" },
      ], { duration: 1200, delay: 120 + index * 140, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" });
      animations.current.push(animation);
      if (pausedRef.current) animation.finish();
    });
    const hero = root.querySelector<HTMLElement>(".hero");
    const examples = Array.from(root.querySelectorAll<HTMLElement>(".professional-example"));
    const manifesto = root.querySelector<HTMLElement>(".manifesto-section");
    const words = Array.from(root.querySelectorAll<HTMLElement>(".manifesto-word"));
    let frame = 0;
    const update = () => {
      frame = 0;
      if (pausedRef.current) return;
      const height = innerHeight;
      const mobile = innerWidth <= 700;
      root.style.setProperty("--reading-progress", String(clamp(scrollY / Math.max(1, document.documentElement.scrollHeight - height))));
      if (hero) {
        const progress = clamp(-hero.getBoundingClientRect().top / hero.offsetHeight);
        hero.style.setProperty("--hero-drift", `${progress * (mobile ? 32 : 110)}px`);
        hero.style.setProperty("--hero-turn", `${progress * 18}deg`);
      }
      examples.forEach((example) => {
        const box = example.getBoundingClientRect();
        const progress = clamp((height - box.top) / (height + box.height * .25));
        example.style.setProperty("--scene-scale", String((mobile ? .96 : .87) + progress * (mobile ? .04 : .13)));
        example.style.setProperty("--scene-radius", `${24 - progress * 17}px`);
      });
      if (manifesto) {
        const box = manifesto.getBoundingClientRect();
        const progress = clamp((height * .55 - box.top) / (box.height - height * .4));
        words.forEach((word, index) => {
          word.style.setProperty("--word-fill", `${clamp(progress * (words.length + 3) - index) * 100}%`);
        });
        manifesto.style.setProperty("--manifesto-turn", `${progress * 90}deg`);
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    updateRef.current = schedule;
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule, { passive: true });
    const focus = (event: FocusEvent) => {
      targets.filter((element) => element.contains(event.target as Node)).forEach((element) => {
        element.style.removeProperty("opacity");
        element.dataset.revealed = "true";
        element.getAnimations().forEach((animation) => animation.finish());
        observer.unobserve(element);
      });
    };
    root.addEventListener("focusin", focus);
    const pointer = (event: PointerEvent) => {
      if (pausedRef.current || event.pointerType !== "mouse") return;
      const card = (event.target as Element).closest<HTMLElement>(".service-card, .package-card");
      if (card) {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--pointer-x", `${event.clientX - box.left}px`);
        card.style.setProperty("--pointer-y", `${event.clientY - box.top}px`);
      }
      const target = (event.target as Element).closest<HTMLElement>(".button-primary, .header-contact");
      if (target) {
        const box = target.getBoundingClientRect();
        target.style.setProperty("--magnet-x", `${(event.clientX - box.left - box.width / 2) * .08}px`);
        target.style.setProperty("--magnet-y", `${(event.clientY - box.top - box.height / 2) * .12}px`);
      }
      const art = (event.target as Element).closest<HTMLElement>(".hero-art-wrap");
      if (art) {
        const box = art.getBoundingClientRect();
        art.style.setProperty("--art-y", `${(event.clientX - box.left - box.width / 2) / box.width * 9}deg`);
        art.style.setProperty("--art-x", `${-(event.clientY - box.top - box.height / 2) / box.height * 9}deg`);
      }
    };
    const leave = (event: PointerEvent) => {
      const target = (event.target as Element).closest<HTMLElement>(".button-primary, .header-contact, .hero-art-wrap");
      if (!target || target.contains(event.relatedTarget as Node)) return;
      target.style.setProperty("--magnet-x", "0px");
      target.style.setProperty("--magnet-y", "0px");
      target.style.setProperty("--art-x", "0deg");
      target.style.setProperty("--art-y", "0deg");
    };
    root.addEventListener("pointermove", pointer, { passive: true });
    root.addEventListener("pointerout", leave);
    schedule();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      root.removeEventListener("focusin", focus);
      root.removeEventListener("pointermove", pointer);
      root.removeEventListener("pointerout", leave);
      root.classList.remove("motion-enabled");
      targets.forEach((element) => element.style.removeProperty("opacity"));
      animations.current.forEach((animation) => animation.cancel());
      animations.current = [];
      updateRef.current = () => {};
    };
  }, [reduced, pathname]);

  return <div className="reading-progress" aria-hidden="true" />;
}
