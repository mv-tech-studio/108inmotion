"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useStudioMotion } from "./studio-interactive";

const services = [
  { label: "Website storytelling", href: "#story", kind: "website", number: "01" },
  { label: "Automation", href: "#automation", kind: "automation", number: "02" },
  { label: "Custom software", href: "#custom-software", kind: "software", number: "03" },
  { label: "GEO", href: "#geo", kind: "geo", number: "04" },
  { label: "Content optimization", href: "#content-optimization", kind: "content", number: "05" },
  { label: "Business outreach", href: "#business-outreach", kind: "outreach", number: "06" },
];

function ServiceArtwork({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 120 76" fill="none" aria-hidden="true" className={`orbit-artwork orbit-artwork-${kind}`}>
      {kind === "website" && <>
        <rect x="12" y="9" width="96" height="59" rx="5" fill="currentColor" fillOpacity=".05" stroke="currentColor" strokeOpacity=".4" />
        <path d="M12 21H108" stroke="currentColor" strokeOpacity=".3" />
        <circle cx="19" cy="15" r="1.5" fill="currentColor" /><circle cx="25" cy="15" r="1.5" fill="currentColor" />
        <path d="M23 33H60M23 40H49M23 53H42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path d="M76 29L96 36V57L76 50Z" fill="currentColor" fillOpacity=".3" /><path d="M66 36L86 43V64L66 57Z" stroke="currentColor" />
      </>}
      {kind === "automation" && <>
        <path d="M26 38H48Q55 38 55 29V24Q55 17 64 17H87M55 35V53Q55 60 64 60H88" stroke="currentColor" strokeWidth="1.5" />
        <rect x="9" y="24" width="28" height="28" rx="8" fill="currentColor" fillOpacity=".1" stroke="currentColor" />
        <rect x="81" y="5" width="26" height="26" rx="7" fill="currentColor" fillOpacity=".15" stroke="currentColor" />
        <rect x="81" y="47" width="26" height="26" rx="7" fill="currentColor" fillOpacity=".07" stroke="currentColor" />
        <path d="M19 38L23 42L29 34M89 18L93 22L100 14M90 60H99" stroke="currentColor" strokeWidth="2" />
      </>}
      {kind === "software" && <>
        <rect x="10" y="10" width="100" height="58" rx="6" fill="currentColor" fillOpacity=".07" stroke="currentColor" strokeOpacity=".5" />
        <path d="M32 10V68M10 24H110" stroke="currentColor" strokeOpacity=".3" />
        <path d="M19 32H24M19 39H24M19 46H24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <rect x="40" y="32" width="25" height="13" rx="3" fill="currentColor" fillOpacity=".2" /><rect x="72" y="32" width="27" height="13" rx="3" fill="currentColor" fillOpacity=".1" />
        <path d="M42 59L54 51L64 55L78 47L98 52" stroke="currentColor" strokeWidth="2" />
      </>}
      {kind === "geo" && <>
        <circle cx="60" cy="38" r="30" stroke="currentColor" strokeOpacity=".2" /><ellipse cx="60" cy="38" rx="16" ry="30" stroke="currentColor" strokeOpacity=".25" />
        <path d="M32 26H88M30 48H90" stroke="currentColor" strokeOpacity=".2" />
        <path d="M60 12Q61 35 84 38Q61 41 60 64Q57 41 36 38Q57 35 60 12Z" fill="currentColor" fillOpacity=".65" />
        <path d="M94 10V22M88 16H100" stroke="currentColor" strokeWidth="1.5" />
      </>}
      {kind === "content" && <>
        <rect x="26" y="5" width="67" height="66" rx="5" fill="currentColor" fillOpacity=".06" stroke="currentColor" strokeOpacity=".4" />
        <text x="37" y="32" fill="currentColor" fontFamily="Georgia, serif" fontSize="22">Aa</text>
        <path d="M39 42H80M39 49H73M39 56H65" stroke="currentColor" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
        <circle cx="87" cy="54" r="13" fill="var(--orbit-tile-bg)" stroke="currentColor" /><path d="M81 54L85 58L93 50" stroke="currentColor" strokeWidth="2" />
      </>}
      {kind === "outreach" && <>
        <path d="M21 26H99V66H21Z" fill="currentColor" fillOpacity=".08" stroke="currentColor" strokeOpacity=".5" />
        <path d="M21 26L60 51L99 26M21 66L46 43M99 66L74 43" stroke="currentColor" strokeOpacity=".5" />
        <path d="M49 15H70M63 8L70 15L63 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>}
    </svg>
  );
}

export function ServiceOrbit() {
  const orbit = useRef<HTMLElement>(null);
  const angle = useRef(0);
  const inView = useInView(orbit, { amount: .05 });
  const { paused, reduced } = useStudioMotion();
  useEffect(() => {
    const element = orbit.current;
    if (!element) return;
    if (reduced) {
      element.style.removeProperty("--services-turn");
      return;
    }
    if (paused || !inView) return;
    let frame = 0;
    let previous: number | undefined;
    const draw = (now: number) => {
      const elapsed = previous === undefined ? 0 : Math.min(64, now - previous);
      previous = now;
      const hovered = matchMedia("(hover: hover)").matches && element.matches(":hover");
      const keyboard = element.querySelector(":focus-visible");
      const hidden = element.closest<HTMLElement>(".hero-orbit-scene")?.inert;
      if (!hovered && !keyboard && !hidden && document.visibilityState === "visible") {
        angle.current = (angle.current + elapsed * .008) % 360;
        element.style.setProperty("--services-turn", `${angle.current}deg`);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [paused, reduced, inView]);

  return (
    <nav className="service-orbit" ref={orbit} aria-label="Explore our services">
      <div className="service-orbit-guide" aria-hidden="true" />
      <div className="service-orbit-logo" aria-hidden="true"><span>108<i>✳</i></span><small>in motion</small></div>
      <div className="service-orbit-track">
        {services.map((service, index) => (
          <a className={`orbit-card orbit-card-${service.kind}`} href={service.href} key={service.kind} aria-label={`Explore ${service.label}`} style={{ "--slot": `${index * 60}deg`, "--card-tilt": `${index % 2 ? 5 : -5}deg` } as CSSProperties}>
            <span className="orbit-card-face">
              <span className="orbit-card-top"><span>{service.number}</span><ArrowUpRight size={10} /></span>
              <ServiceArtwork kind={service.kind} />
              <span className="orbit-card-label">{service.label}</span>
            </span>
          </a>
        ))}
      </div>
      <span className="service-orbit-hint" aria-hidden="true">SCROLL TO ENTER · SELECT A SERVICE</span>
    </nav>
  );
}
