"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ArrowDown, ArrowLeft, ArrowRight } from "lucide-react";
import { GrowthDrawing } from "./growth-drawing";
import { useStudioMotion } from "./studio-interactive";

const query = "(min-width: 701px) and (min-height: 741px)";
const subscribe = (callback: () => void) => {
  const media = matchMedia(query);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
};
const clamp = (value: number) => Math.max(0, Math.min(1, value));
const chapters = ["THE FIRST CONNECTION", "A REASON TO BELIEVE", "INTEREST BECOMES A CONVERSATION", "KEEP THE CONNECTION ALIVE", "TOWARDS MEANINGFUL GROWTH"];

export function GrowthJourney({ heading, steps }: { heading: ReactNode; steps: { title: string; text: string }[] }) {
  const root = useRef<HTMLElement>(null);
  const runway = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLOListElement>(null);
  const navigate = useRef<(index: number) => void>(() => {});
  const progress = useRef(0);
  const scriptedLeft = useRef(0);
  const [active, setActive] = useState(0);
  const { paused, reduced } = useStudioMotion();
  const desktop = useSyncExternalStore(subscribe, () => matchMedia(query).matches, () => false);
  const enabled = desktop && !reduced;

  useEffect(() => {
    const section = root.current;
    const area = runway.current;
    const sticky = stage.current;
    const list = rail.current;
    if (!section || !area || !sticky || !list) return;
    const cards = [...list.querySelectorAll<HTMLElement>(".growth-milestone")];
    let frame = 0;
    let forcePaint = false;
    const geometry = () => {
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      return { start: area.getBoundingClientRect().top + scrollY - top, range: Math.max(1, area.offsetHeight - sticky.offsetHeight), maximum: Math.max(0, list.scrollWidth - list.clientWidth) };
    };
    const paint = () => {
      frame = 0;
      const { start, range, maximum } = geometry();
      if (enabled && !paused) {
        progress.current = clamp((scrollY - start) / range);
        scriptedLeft.current = progress.current * maximum;
        list.scrollLeft = scriptedLeft.current;
      } else if (!enabled) progress.current = maximum ? list.scrollLeft / maximum : 0;
      const index = Math.round(progress.current * (cards.length - 1));
      setActive(current => current === index ? current : index);
      section.style.setProperty("--milestone-progress", String(progress.current));
      cards.forEach(card => {
        if (paused && !forcePaint) return;
        const center = card.offsetLeft + card.offsetWidth / 2 - list.clientWidth / 2;
        const offset = (center - list.scrollLeft) / Math.max(1, card.offsetWidth + (parseFloat(getComputedStyle(list).columnGap) || 0));
        const light = Math.max(0, 1 - Math.abs(offset));
        const faded = offset < 0 ? .16 : .32;
        card.style.opacity = reduced ? "1" : String(faded + (1 - faded) * light);
        card.style.setProperty("--phase-light", reduced ? "1" : String(light));
      });
      forcePaint = false;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    navigate.current = index => {
      const target = Math.max(0, Math.min(cards.length - 1, index));
      const { start, range, maximum } = geometry();
      const p = target / (cards.length - 1);
      if (enabled && !paused) scrollTo({ top: start + p * range, behavior: "smooth" });
      else {
        forcePaint = true;
        progress.current = p;
        scriptedLeft.current = p * maximum;
        list.scrollTo({ left: p * maximum, behavior: reduced || paused ? "instant" : "smooth" });
        if (enabled) scrollTo({ top: start + p * range, behavior: "instant" });
        schedule();
      }
    };
    const horizontal = () => {
      if (enabled && Math.abs(list.scrollLeft - scriptedLeft.current) > 2) {
        const { start, range, maximum } = geometry();
        if (maximum) scrollTo({ top: start + list.scrollLeft / maximum * range, behavior: "instant" });
      }
      schedule();
    };
    const deepLink = () => { if (location.hash === "#business-outreach") navigate.current(3); };
    const observer = new ResizeObserver(schedule);
    observer.observe(list); observer.observe(sticky);
    addEventListener("scroll", schedule, { passive: true }); addEventListener("resize", schedule); addEventListener("hashchange", deepLink);
    list.addEventListener("scroll", horizontal, { passive: true }); schedule(); deepLink();
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      removeEventListener("scroll", schedule); removeEventListener("resize", schedule); removeEventListener("hashchange", deepLink);
      list.removeEventListener("scroll", horizontal); navigate.current = () => {};
      cards.forEach(card => { card.inert = false; });
    };
  }, [enabled, paused, reduced]);

  return <section id="growth" ref={root} className={`growth-section growth-motion-section growth-horizontal${enabled ? " growth-flow-enabled" : ""}`}><div className="section-wrap section-space">
    {heading}
    <div className="growth-flow-runway" ref={runway}><div className="growth-experience" ref={stage}>
      <div className="growth-flow-topline"><span>YOUR STORY, MOVING FORWARD</span><span>PHASE 0{active + 1} / 0{steps.length}</span></div>
      <ol className="growth-milestones" ref={rail} tabIndex={0} aria-label="Explore the roadmap to meaningful growth" onKeyDown={event => {
        if (event.target !== event.currentTarget || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
        event.preventDefault(); navigate.current(event.key === "Home" ? 0 : event.key === "End" ? steps.length - 1 : active + (event.key === "ArrowRight" ? 1 : -1));
      }}>{steps.map((step,index)=><li className={`growth-milestone${active===index ? " milestone-active" : ""}${index<active ? " milestone-past" : ""}`} key={step.title} id={index===3 ? "business-outreach" : undefined}>
        <div className="milestone-route" aria-hidden="true"><span>0{index+1}</span><i /></div>
        <div className="milestone-scene"><div className="milestone-art"><GrowthDrawing index={index} /><span>0{index+1} / {chapters[index]}</span></div>
          <div className="milestone-story"><span className="milestone-kicker">{chapters[index]}</span><h3>{step.title}</h3><p>{step.text}</p>
            {index===steps.length-1 && <div className="milestone-goal"><span>THE GOAL</span><strong>The right people.<br />More room to grow.</strong><p>A living digital presence, with connected systems that give your work room to make an impact.</p></div>}
          </div>
        </div>
      </li>)}</ol>
      <div className="growth-roadmap-footer"><div className="growth-milestone-stations" role="group" aria-label="Choose a growth milestone">{steps.map((step,index)=><button type="button" aria-label={`Show ${step.title} milestone`} aria-current={active===index ? "step" : undefined} className={index<active ? "station-past" : undefined} key={step.title} onClick={()=>navigate.current(index)}><i /><span>0{index+1}<b>{step.title}</b></span></button>)}</div>
        <div className="growth-flow-controls"><span>{enabled ? "SCROLL TO MOVE THE STORY FORWARD" : "SWIPE TO MOVE THE STORY FORWARD"}</span><div><button type="button" aria-label="Previous growth milestone" disabled={active===0} onClick={()=>navigate.current(active-1)}><ArrowLeft size={16} /></button><button type="button" aria-label="Next growth milestone" disabled={active===steps.length-1} onClick={()=>navigate.current(active+1)}><ArrowRight size={16} /></button></div></div>
      </div>
    </div></div>
    <div className="growth-bottom"><p>Design brings the experience to life. Content helps people find it. Connected systems help you follow through.</p><a className="quiet-link" href="#discovery">How discovery works <ArrowDown size={16} /></a></div>
  </div></section>;
}
