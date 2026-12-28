"use client";

// @refresh reset
// Remount this scroll scene during development edits to discard stale hook state.

import { StudioLink } from "./studio-link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { ServiceDemo } from "./service-demos";
import { useStudioMotion } from "./studio-interactive";

type Service = {
  id: string;
  name: string;
  headline: string;
  text: string;
  deliverables: string[];
};
const query = "(min-width: 901px) and (min-height: 760px)";
const subscribe = (callback: () => void) => {
  const media = matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const clamp = (n: number) => Math.max(0, Math.min(1, n));

export function ServiceTunnel({ services }: { services: Service[] }) {
  const root = useRef<HTMLElement>(null);
  const { paused, reduced } = useStudioMotion();
  const desktop = useSyncExternalStore(
    subscribe,
    () => matchMedia(query).matches,
    () => false,
  );
  const layout = desktop && !reduced;
  const enabled = !reduced && !paused;

  useEffect(() => {
    const element = root.current;
    if (!element || !enabled) return;
    const chapters = [
      ...element.querySelectorAll<HTMLElement>(".service-tunnel-chapter"),
    ];
    let frame = 0;
    const paint = () => {
      frame = 0;
      if (document.hidden) return;
      chapters.forEach((chapter) => {
        // Keep the current pose while someone uses a control. Changing the
        // transform on focus can move the control between pointer-down and up.
        if (chapter.querySelector(".service-tunnel-panel:focus-within")) return;
        const box = chapter.getBoundingClientRect();
        if (box.top > innerHeight * 1.3 || box.bottom < -innerHeight * 0.3)
          return;
        const enter = clamp(
          (innerHeight * 0.92 - box.top) / (innerHeight * 0.6),
        );
        const leave = clamp(
          (innerHeight * 0.5 - box.bottom) / (innerHeight * 0.5),
        );
        chapter.style.setProperty(
          "--service-x",
          `${(1 - enter) * Math.min(innerWidth * (desktop ? 0.25 : 0.16), 280) - (desktop ? leave * 55 : 0)}px`,
        );
        chapter.style.setProperty(
          "--service-scale",
          String(
            desktop ? 0.87 + enter * 0.13 - leave * 0.07 : 0.96 + enter * 0.04,
          ),
        );
        chapter.style.setProperty(
          "--service-turn",
          `${(desktop ? -12 : -5) * (1 - enter) + (desktop ? leave * 4 : 0)}deg`,
        );
        chapter.style.setProperty(
          "--service-light",
          String(enter * (1 - leave)),
        );
        chapter.dataset.phase =
          leave > 0.05 ? "leaving" : enter > 0.99 ? "reading" : "approaching";
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const measure = () => {
      const heights = chapters.map(
        (chapter) =>
          chapter.querySelector<HTMLElement>(".service-tunnel-panel")
            ?.offsetHeight ?? 600,
      );
      chapters.forEach((chapter, i) =>
        chapter.style.setProperty("--service-panel-height", `${heights[i]}px`),
      );
      schedule();
    };
    const observer = new ResizeObserver(measure);
    chapters.forEach((chapter) => {
      const panel = chapter.querySelector(".service-tunnel-panel");
      if (panel) observer.observe(panel);
    });
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    element.addEventListener("focusout", schedule);
    document.addEventListener("visibilitychange", schedule);
    measure();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      element.removeEventListener("focusout", schedule);
      document.removeEventListener("visibilitychange", schedule);
      chapters.forEach((chapter) => {
        // Keep measured height so pausing does not move the sticky reading position.
        [
          "--service-x",
          "--service-scale",
          "--service-turn",
          "--service-light",
        ].forEach((property) => chapter.style.removeProperty(property));
        delete chapter.dataset.phase;
      });
    };
  }, [enabled, desktop, services.length]);

  return (
    <section
      id="service-details"
      ref={root}
      className={`service-tunnel${layout ? " tunnel-layout" : ""}${enabled ? " tunnel-motion" : ""}`}
      aria-label="What we bring together"
    >
      <div className="section-wrap service-tunnel-heading">
        <span className="eyebrow">WHAT WE BRING TOGETHER</span>
        <div className="heading-row">
          <h2>
            One possibility.
            <br />
            <em>Then another.</em>
          </h2>
          <p>
            From the story people see to the systems behind it. Scroll through
            what we build, and try the ideas as they come into view.
          </p>
        </div>
        <span className="service-tunnel-invitation">
          SEVEN WAYS TO MOVE YOUR WORK FORWARD{" "}
          <ArrowDown size={14} aria-hidden="true" />
        </span>
      </div>
      <div className="service-tunnel-chapters section-wrap">
        {services.map((service, index) => (
          <article
            className="service-tunnel-chapter"
            id={service.id}
            key={service.id}
            aria-labelledby={`${service.id}-label`}
          >
            <div className="service-tunnel-panel">
              <div className="service-tunnel-frame" aria-hidden="true" />
              <div className="service-tunnel-surface">
                <header className="service-tunnel-panel-top">
                  <span className="service-tunnel-number">
                    0{index + 1} <i>/ 0{services.length}</i>
                  </span>
                  <h3 id={`${service.id}-label`}>{service.name}</h3>
                  <span className="service-tunnel-top-mark" aria-hidden="true">
                    ✳
                  </span>
                </header>
                <div className="service-tunnel-body">
                  <div className="service-tunnel-copy">
                    <h4>{service.headline}</h4>
                    <p className="service-panel-intro">{service.text}</p>
                    <ul className="service-deliverables">
                      {service.deliverables.map((item) => (
                        <li key={item}>
                          <Check size={13} aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <StudioLink
                      className="quiet-link service-detail-cta"
                      href="#contact"
                    >
                      Let’s talk about your {[
                        "story", "experience", "project", "workflow",
                        "assistant", "product", "idea",
                      ][index]}
                      <ArrowUpRight size={15} />
                    </StudioLink>
                  </div>
                  <div className="service-tunnel-demonstration">
                    <ServiceDemo index={index} />
                  </div>
                </div>
                <footer className="service-tunnel-panel-bottom">
                  <span>BUILT AROUND YOUR WORK</span>
                  <span>
                    {index < services.length - 1
                      ? `UP NEXT / ${services[index + 1].name}`
                      : "YOUR NEXT CHAPTER / LET’S BEGIN"}
                    <ArrowDown size={12} aria-hidden="true" />
                  </span>
                </footer>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
