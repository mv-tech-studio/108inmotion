"use client";

import { MomentumLoop } from "./momentum-loop";
import { StudioLink } from "./studio-link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { useInView } from "motion/react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useStudioMotion } from "./studio-interactive";

const services = [
  { label: "Storytelling Websites", href: "#service-storytelling", kind: "website", image: "Golden filament into a story website.png" },
  { label: "3D Web Experiences", href: "#service-spatial", kind: "architecture", image: "Warm-lit cutaway architectural model.png" },
  { label: "Workflow Automation", href: "#service-automation", kind: "automation", image: "Golden enquiry-to-approval flow.png" },
  { label: "Custom Software & Portals", href: "#custom-software", kind: "software", image: "Custom portal with oak finishes.png" },
  { label: "SEO, GEO & Content", href: "#geo", kind: "geo", image: "Question to answer.png" },
  { label: "MVP Design & Development", href: "#service-mvp", kind: "booking", image: "Booking App From Blueprint to Gold.png" },
  { label: "Interactive Web Experiences", href: "#service-motion", kind: "interactive", image: "Brass Pendulum in Motion.png" },
];

const mobileQuery = "(max-width: 700px)";
const subscribeMobile = (callback: () => void) => {
  const media = matchMedia(mobileQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};

export function ServiceOrbit() {
  const orbit = useRef<HTMLElement>(null);
  const angle = useRef(0);
  const [held, setHeld] = useState(false);
  const mobile = useSyncExternalStore(subscribeMobile, () => matchMedia(mobileQuery).matches, () => false);
  const inView = useInView(orbit, { amount: .05 });
  const { paused, reduced } = useStudioMotion();
  useEffect(() => {
    const element = orbit.current;
    if (!element) return;
    if (reduced) {
      element.style.removeProperty("--services-turn");
      return;
    }
    if (paused || held || !inView) return;
    let frame = 0;
    let previous: number | undefined;
    const draw = (now: number) => {
      const elapsed = previous === undefined ? 0 : Math.min(64, now - previous);
      previous = now;
      const hovered = matchMedia("(hover: hover)").matches && element.matches(":hover");
      const keyboard = element.querySelector(":focus-visible");
      const hidden = element.closest<HTMLElement>(".hero-orbit-scene")?.inert;
      if (!hovered && !keyboard && !hidden && document.visibilityState === "visible") {
        angle.current = (angle.current + elapsed * .003) % 360;
        element.style.setProperty("--services-turn", `${angle.current}deg`);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [paused, reduced, inView, held]);

  return (
    <nav className="service-orbit" ref={orbit} aria-label="Explore our services" onKeyDown={event => {
      if (!mobile || !reduced || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>(".orbit-card"));
      const current = links.indexOf(event.target as HTMLAnchorElement);
      if (current < 0) return;
      event.preventDefault();
      const next = event.key === "Home" ? 0 : event.key === "End" ? links.length - 1 : Math.max(0, Math.min(links.length - 1, current + (event.key === "ArrowRight" ? 1 : -1)));
      links[next].focus({ preventScroll: true });
      links[next].scrollIntoView({ block: "nearest", inline: "center", behavior: reduced ? "instant" : "smooth" });
    }}>
      <div className="service-orbit-guide" aria-hidden="true" />
      <div className="service-orbit-logo service-orbit-logo-momentum" aria-hidden="true"><MomentumLoop compact still={paused || reduced} running={inView && !held && !paused && !reduced} /></div>
      <div className="service-orbit-track">
        {services.map((service, index) => (
          <StudioLink className={`orbit-card orbit-card-${service.kind}`} href={service.href} key={service.kind} aria-label={`Explore ${service.label}`} style={{ "--slot": `${index * 360 / services.length}deg`, "--card-tilt": "0deg" } as CSSProperties}>
            <span className="orbit-card-face orbit-card-image">
              <Image
                src={`/assets/cards/${encodeURIComponent(service.image)}`}
                width={1122}
                height={1402}
                sizes={reduced ? "(max-width: 700px) 176px, (max-width: 900px) 100px, 140px" : "(max-width: 700px) 96px, (max-width: 900px) 100px, 140px"}
                loading="eager"
                fetchPriority={index === 0 ? "high" : "auto"}
                alt=""
                className="orbit-card-asset"
              />
              <span className="orbit-image-caption"><span className="orbit-card-label">{service.label}</span><ArrowUpRight size={10} /></span>
            </span>
          </StudioLink>
        ))}
      </div>
      <div className="orbit-reading-controls"><span>Hover or focus a card to pause</span><button type="button" onClick={() => setHeld(value => !value)} aria-pressed={held} disabled={paused || reduced}>{held ? <Play size={12} /> : <Pause size={12} />}{held ? "Resume cards" : "Pause cards"}</button></div>
    </nav>
  );
}
