"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { sceneSvg } from "./architect-svg";
import { createArchitectScene } from "./scene-renderers";
import { useStudioMotion } from "./studio-interactive";

const buildingSvg = sceneSvg.replace("<svg ", '<svg width="680" height="520" ');

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const phase = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};
// A broad opening on the front face of the right wing; the projection matches
// scene-renderers.js: x = 340 + 1.24(x-y), y = 184 + .57(x+y) - z.
const window = { x: 348.68, y: 330.91, w: 48.36, h: 42, skew: 22.23 };
const opening = `${window.x},${window.y} ${window.x + window.w},${window.y + window.skew} ${window.x + window.w},${window.y + window.skew + window.h} ${window.x},${window.y + window.h}`;

function Interior({ height, standalone = false }: { height: number; standalone?: boolean }) {
  const horizon = height * .57;
  const floor = height - horizon;
  const artY = horizon - 100 - Math.min(90, height * .18);
  return (
    <g className={standalone ? "room-complete" : "room-design"}>
      <rect width="680" height={height} fill="#dfd4be" />
      <path d={`M0 0H680V${horizon}H0Z`} fill="url(#room-wall)" />
      <path d={`M0 ${horizon}H680V${height}H0Z`} fill="#a68b68" />
      <path d={`M0 0L125 ${height * .14}V${horizon - 18}L0 ${horizon + 70}Z`} fill="#b7aa91" />
      <path d={`M680 0L570 ${height * .14}V${horizon - 18}L680 ${horizon + 70}Z`} fill="#c5b89c" />
      <path d={`M125 ${height * .14}H570V${horizon - 18}H125Z`} fill="#e5dcc9" stroke="#b4a68b" />
      <g stroke="#725e43" strokeWidth="1" opacity=".2">
        {[0, 1, 2, 3, 4, 5, 6].map(i => <path key={i} d={`M${125 + i * 74} ${horizon - 18}L${-250 + i * 210} ${height}`} />)}
        {[.2, .45, .75].map((v, i) => <path key={i} d={`M0 ${horizon + floor * v}H680`} />)}
      </g>
      <path className="room-light" d={`M565 ${height * .17}L680 ${height * .28}V${horizon + floor * .88}L235 ${horizon + floor * .52}Z`} fill="url(#room-sun)" />
      <g className="room-outline" fill="none" stroke="#96723d" strokeWidth="1.3" pathLength="1">
        <path d={`M125 ${height * .14}H570V${horizon - 18}H125Z`} pathLength="1" />
        <path d={`M125 ${horizon - 18}L0 ${horizon + 70}M570 ${horizon - 18}L680 ${horizon + 70}`} pathLength="1" />
      </g>
      <g className="room-furnishing">
        <ellipse cx="334" cy={horizon + floor * .66} rx="218" ry={Math.min(80, floor * .3)} fill="#5a4e3d" opacity=".18" />
        <path d={`M115 ${horizon + 45}L494 ${horizon + 45}L560 ${horizon + floor * .7}H75Z`} fill="#d2c4a8" stroke="#b8a789" />
        <g fill="#34494a" stroke="#253c3e" strokeWidth="1.3">
          <rect x="163" y={horizon - 80} width="340" height="115" rx="17" />
          <rect x="152" y={horizon - 23} width="362" height="81" rx="14" fill="#4c6360" />
          <rect x="142" y={horizon - 46} width="36" height="96" rx="13" />
          <rect x="489" y={horizon - 46} width="36" height="96" rx="13" />
          <path d={`M182 ${horizon + 58}V${horizon + 74}M484 ${horizon + 58}V${horizon + 74}`} stroke="#514637" strokeWidth="7" />
        </g>
        <rect x="188" y={horizon - 68} width="66" height="56" rx="11" fill="#baa17a" transform={`rotate(-9 220 ${horizon - 40})`} />
        <rect x="407" y={horizon - 67} width="64" height="55" rx="11" fill="#d4c5aa" transform={`rotate(9 439 ${horizon - 40})`} />
        <g stroke="#574936" strokeWidth="6"><path d={`M254 ${horizon + floor * .46}V${horizon + floor * .64}M426 ${horizon + floor * .46}V${horizon + floor * .64}`} /></g>
        <ellipse cx="340" cy={horizon + floor * .43} rx="117" ry="31" fill="#70553b" />
        <ellipse cx="340" cy={horizon + floor * .43 - 5} rx="117" ry="30" fill="#aa8862" />
        <path d={`M319 ${horizon + floor * .43 - 7}H369L379 ${horizon + floor * .43 + 2}H328Z`} fill="#ded5c0" />
        <path d={`M294 ${horizon + floor * .43 - 7}Q284 ${horizon + floor * .43 - 42} 300 ${horizon + floor * .43 - 48}Q316 ${horizon + floor * .43 - 41} 305 ${horizon + floor * .43 - 7}Z`} fill="#d7c8a8" />
      </g>
      <g className="room-details">
        <rect x="267" y={artY} width="123" height={Math.min(90, height * .18)} fill="#8a6c4b" />
        <rect x="274" y={artY + 7} width="109" height={Math.min(76, height * .18 - 14)} fill="#cdbf9f" />
        <circle cx="329" cy={artY + Math.min(38, height * .07)} r="28" fill="#9c684c" />
        <path d={`M278 ${artY + Math.min(74, height * .14)}L318 ${artY + 45}L375 ${artY + Math.min(74, height * .14)}Z`} fill="#52645b" />
        <path d={`M548 ${horizon + 14}V${height * .27}`} stroke="#6f5a3c" strokeWidth="5" />
        <path d={`M509 ${height * .27}L528 ${height * .27 - 44}H569L589 ${height * .27}Z`} fill="#d3b779" />
        <ellipse cx="548" cy={horizon + 15} rx="30" ry="8" fill="#6f5a3c" />
        <path d={`M85 ${horizon + 45}L77 ${horizon - 7}H119L111 ${horizon + 45}Z`} fill="#9e7755" />
        <path d={`M98 ${horizon - 6}V${horizon - 98}`} stroke="#50614b" strokeWidth="4" />
        {[-1, 1].map(side => <g key={side} fill="#566b52"><ellipse cx={98 + side * 15} cy={horizon - 48} rx="12" ry="27" transform={`rotate(${side * 35} ${98 + side * 15} ${horizon - 48})`} /><ellipse cx={98 + side * 13} cy={horizon - 87} rx="11" ry="23" transform={`rotate(${side * 35} ${98 + side * 13} ${horizon - 87})`} /></g>)}
      </g>
    </g>
  );
}

export function SpatialJourney() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const building = useRef<SVGGElement>(null);
  const camera = useRef<SVGGElement>(null);
  const progress = useRef(0);
  const constructionTime = useRef(0);
  const renderBuilding = useRef<((time: number) => void) | null>(null);
  const inView = useInView(stage, { amount: .2 });
  const [height, setHeight] = useState(520);
  const [enhanced, setEnhanced] = useState(false);
  const { paused, reduced } = useStudioMotion();

  useEffect(() => {
    if (!building.current) return;
    building.current.innerHTML = buildingSvg;
    renderBuilding.current = createArchitectScene(building.current);
    renderBuilding.current(constructionTime.current);
    section.current?.style.setProperty("--portal-reveal", "0");
    const svg = building.current.querySelector("svg");
    svg?.setAttribute("width", "680");
    svg?.setAttribute("height", "520");
    // The original beam uses an unprefixed gradient; keep the shared light gold.
    building.current.querySelector('[fill="url(#sunlight)"]')?.setAttribute("fill", "url(#arch-sunlight)");
  }, []);

  // Restore the original point → traced plan → rising wings → sunlight.
  // Time advances only while visible; the portal appears with the glazing.
  useEffect(() => {
    const render = renderBuilding.current;
    if (!render) return;
    const paint = () => {
      render(constructionTime.current);
      section.current?.style.setProperty("--portal-reveal", String(phase(constructionTime.current, 5.55, 7.4)));
    };
    if (reduced) {
      constructionTime.current = 8;
      paint();
      return;
    }
    paint();
    if (paused || !inView || constructionTime.current >= 8) return;
    let frame = 0;
    let previous: number | undefined;
    const tick = (now: number) => {
      if (previous !== undefined) constructionTime.current = Math.min(8, constructionTime.current + (now - previous) / 1000);
      previous = now;
      paint();
      if (constructionTime.current < 8) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, paused, reduced]);

  useEffect(() => {
    if (reduced) {
      section.current?.querySelectorAll("#spatial-room .room-furnishing, #spatial-room .room-details").forEach(node => {
        node.removeAttribute("opacity"); node.removeAttribute("transform");
      });
      return;
    }
    const resize = new ResizeObserver(([entry]) => {
      const { width, height: stageHeight } = entry.contentRect;
      if (width) {
        setHeight(Math.max(240, 680 * stageHeight / width));
        setEnhanced(true);
      }
    });
    if (stage.current) resize.observe(stage.current);
    return () => resize.disconnect();
  }, [reduced]);

  useEffect(() => {
    if (!enhanced || reduced) return;
    let frame = 0;
    const draw = () => {
      frame = 0;
      if (!section.current || !stage.current || !camera.current) return;
      if (!paused) {
        const box = section.current.querySelector(".spatial-scroll-space")!.getBoundingClientRect();
        const stickyTop = parseFloat(getComputedStyle(stage.current).top) || 0;
        progress.current = clamp((stickyTop - box.top) / Math.max(1, box.height - stage.current.offsetHeight));
      }
      const p = progress.current;
      // A fast scroll can enter the next chapter without waiting for a timer.
      if (p > .2 && constructionTime.current < 8) {
        constructionTime.current = 8;
        renderBuilding.current?.(8);
        section.current.style.setProperty("--portal-reveal", "1");
      }
      const t = phase(p, .2, .85);
      const straighten = phase(p, .52, .85);
      const initialScale = matchMedia("(min-width: 1024px)").matches ? .75 : 1;
      const a = initialScale + (680 / window.w * 1.08 - initialScale) * t;
      const d = initialScale + (height / window.h * 1.08 - initialScale) * t;
      const b = -d * window.skew / window.w * straighten;
      const cx = window.x + window.w / 2;
      const cy = window.y + window.skew / 2 + window.h / 2;
      const startX = 340 + (cx - 340) * initialScale;
      const startY = height / 2 + (cy - 260) * initialScale;
      const aimX = startX + (340 - startX) * t;
      const aimY = startY + (height / 2 - startY) * t;
      camera.current.setAttribute("transform", `matrix(${a} ${b} 0 ${d} ${aimX - a * cx} ${aimY - b * cx - d * cy})`);
      const root = section.current;
      root.style.setProperty("--window-warmth", String(.22 + phase(p, 0, .2) * .78));
      root.style.setProperty("--outside-copy", String(1 - phase(p, .16, .3)));
      root.style.setProperty("--inside-copy", String(phase(p, .88, .98)));
      // Mutate the symbol source attributes so SVG <use> instances update in
      // every browser, including engines with limited CSS-variable invalidation.
      const furniture = phase(p, .85, .96);
      const detail = phase(p, .91, 1);
      const furnishing = root.querySelector("#spatial-room .room-furnishing");
      furnishing?.setAttribute("opacity", String(.15 + furniture * .85));
      furnishing?.setAttribute("transform", `translate(0 ${(1 - furniture) * 20})`);
      root.querySelector("#spatial-room .room-details")?.setAttribute("opacity", String(.12 + detail * .88));
      root.querySelectorAll("#spatial-room .room-outline path").forEach(path => {
        path.setAttribute("stroke-dasharray", "1");
        path.setAttribute("stroke-dashoffset", String(1 - phase(p, .85, .97)));
      });
      root.style.setProperty("--spatial-progress", `${p * 100}%`);
      root.dataset.chapter = p < .85 ? "architecture" : "interior";
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(draw); };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule, { passive: true });
    draw();
    return () => { cancelAnimationFrame(frame); removeEventListener("scroll", schedule); removeEventListener("resize", schedule); };
  }, [enhanced, height, paused, reduced]);

  return (
    <section id="experiences" ref={section} className={`spatial-journey${enhanced && !reduced ? " spatial-enhanced" : ""}`} aria-label="04 / Feel the possibilities: architecture to interior design">
      <div className="spatial-scroll-space"><div className="spatial-stage" ref={stage}>
        <div className="spatial-topline"><span>04 / FEEL THE POSSIBILITIES</span><span>ONE STORY. DIFFERENT WORLDS.</span></div>
        <div className="spatial-copy spatial-outside">
          <span className="eyebrow">01 / ARCHITECTURE</span>
          <h2>A world within<br /><em>your work.</em></h2>
          <p>A building. A window. A new point of view.</p>
        </div>
        <svg className="spatial-art" viewBox={`0 0 680 ${enhanced && !reduced ? height : 520}`} role="img" aria-labelledby="spatial-title spatial-desc">
          <title id="spatial-title">Through the architect’s window</title>
          <desc id="spatial-desc">A point traces a floor plan and three wings rise into a courtyard building with a warm front window. Scrolling carries the camera through that opening into a room, where light, furniture, art, and plants complete an interior design.</desc>
          <defs>
            <linearGradient id="room-wall" x2="0" y2="1"><stop stopColor="#d5c7ad" /><stop offset="1" stopColor="#e7decb" /></linearGradient>
            <linearGradient id="room-sun"><stop stopColor="#f5d48a" stopOpacity=".03" /><stop offset="1" stopColor="#f9d784" stopOpacity=".6" /></linearGradient>
            <clipPath id="spatial-window-clip"><polygon points={opening} /></clipPath>
            <symbol id="spatial-room" viewBox={`0 0 680 ${height}`}><Interior height={height} /></symbol>
          </defs>
          <g ref={camera} className="spatial-camera">
            <g ref={building} dangerouslySetInnerHTML={{ __html: buildingSvg }} />
            <g className="spatial-portal">
            <polygon className="spatial-window-halo" points={opening} fill="#edc777" stroke="#e5bd72" strokeWidth="6" />
            <g clipPath="url(#spatial-window-clip)">
              <g transform={`matrix(${window.w / 680} ${window.skew / 680} 0 ${window.h / height} ${window.x} ${window.y})`}>
                <use href="#spatial-room" width="680" height={height} />
              </g>
            </g>
            <polygon className="spatial-window-frame" points={opening} fill="none" stroke="#b99b62" strokeWidth="1.2" />
            </g>
          </g>
        </svg>
        <div className="spatial-copy spatial-inside" aria-hidden={!enhanced || reduced}>
          <span className="eyebrow">02 / INTERIOR DESIGN</span>
          <h2>Make room<br /><em>for a feeling.</em></h2>
          <p>Light finds an edge. A room finds its character.</p>
        </div>
        <div className="spatial-bottom"><span>SCROLL TO STEP INSIDE <ArrowDown size={13} /></span><span className="spatial-track"><i /></span><span>ARCHITECTURE → INTERIORS</span></div>
      </div>
      </div>
      <div className="spatial-static-room">
        <div className="section-wrap"><span className="eyebrow">02 / INTERIOR DESIGN</span><h3>Make room for a feeling.</h3></div>
        <svg viewBox="0 0 680 520" role="img" aria-label="A finished interior with a green sofa, warm sunlight, artwork, and a plant"><Interior height={520} standalone /></svg>
      </div>
      <div className="spatial-caption section-wrap">
        <p>For architects and interior designers: let people experience your perspective. Original project stories and clear service pages turn that curiosity into a conversation.</p>
        <a className="quiet-link" href="#contact">Bring your world to life <ArrowUpRight size={16} /></a>
        <span>Concept experience by 108 in motion. Created entirely with code.</span>
      </div>
    </section>
  );
}
