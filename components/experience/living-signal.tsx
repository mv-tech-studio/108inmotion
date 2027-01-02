"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { StudioLink } from "./studio-link";
import { useStudioMotion } from "./studio-interactive";

const CHANNELS = [
  {id: "story", label: "Story", title: "A story people feel.", text: "Make your work unmistakably yours, with a website built around the people behind it."},
  {id: "systems", label: "Systems", title: "Let the everyday flow.", text: "Connect enquiries, follow-ups and everyday tasks, so your business flows with less friction."},
  {id: "possibility", label: "Possibility", title: "Good work, reaching further.", text: "Bring the right people closer, with clearer journeys and thoughtful tools that grow with you."},
];
const NODES = [[210, 270], [790, 270], [135, 435], [865, 435], [300, 565], [700, 565]];

function filamentPath(index: number, seconds = 0) {
  const shift = (index - 11) * 9;
  const wave = (Math.sin(seconds * .48 + index * .13) - Math.sin(index * .13)) * 20;
  const tide = Math.sin(seconds * .31) * 14;
  return `M${45 + index * 10} ${440 + shift + tide * .3}C260 ${105 + shift + wave} 335 ${650 - shift - wave * .7} 500 390S750 ${90 + shift - wave} ${955 - index * 10} ${440 - shift - tide * .3}`;
}

export function LivingSignal() {
  const svg = useRef<SVGSVGElement>(null);
  const elapsed = useRef(0);
  const [channel, setChannel] = useState(0);
  const selected = CHANNELS[channel];
  const { paused, reduced } = useStudioMotion();

  useEffect(() => {
    const art = svg.current;
    const scene = art?.closest<HTMLElement>(".hero-next-scene");
    if (!art || !scene) return;
    const filaments = [...art.querySelectorAll<SVGPathElement>(".signal-filaments path")];
    const packets = [...art.querySelectorAll<SVGGElement>(".signal-packet")];
    const ripples = [...art.querySelectorAll<SVGCircleElement>(".signal-node-ripple")];
    const rings = [...art.querySelectorAll<SVGEllipseElement>(".signal-core-orbit")];
    const aura = art.querySelector<SVGEllipseElement>(".signal-core-aura");
    const light = art.querySelector<SVGRadialGradientElement>("#signal-pearl");

    if (reduced || paused) {
      elapsed.current = 0;
      art.classList.remove("signal-energised");
      art.dataset.signalState = reduced ? "reduced" : "still";
      packets.forEach(packet => packet.setAttribute("opacity", "0"));
      filaments.forEach((path, index) => path.setAttribute("d", filamentPath(index)));
      ripples.forEach(ripple => { ripple.setAttribute("r", "10"); ripple.setAttribute("stroke-opacity", ".25"); });
      rings.forEach((ring, index) => ring.setAttribute("transform", `rotate(${index ? 24 : -24} 500 390)`));
      aura?.removeAttribute("opacity");
      light?.setAttribute("cx", ".35");
      light?.setAttribute("cy", ".25");
      return;
    }

    let frame = 0;
    let previous: number | undefined;
    let painted = -Infinity;
    let inView = false;
    const draw = (seconds: number) => {
      filaments.forEach((path, index) => path.setAttribute("d", filamentPath(index, seconds)));
      rings[0]?.setAttribute("transform", `rotate(${-24 + seconds * 2.2} 500 390)`);
      rings[1]?.setAttribute("transform", `rotate(${24 - seconds * 1.7} 500 390)`);
      aura?.setAttribute("opacity", String(.84 + Math.sin(seconds * .45) * .12));
      light?.setAttribute("cx", String(.35 + Math.sin(seconds * .35) * .07));
      light?.setAttribute("cy", String(.25 + (Math.cos(seconds * .35) - 1) * .04));
      NODES.forEach(([x, y], index) => {
        const cycle = ((seconds / 7 - index / NODES.length) % 1 + 1) % 1;
        const travel = Math.min(1, cycle / .68);
        const remaining = 1 - travel;
        const cx = x < 500 ? 340 : 660;
        const cy = y < 390 ? 230 : 540;
        const px = remaining * remaining * 500 + 2 * remaining * travel * cx + travel * travel * x;
        const py = remaining * remaining * 390 + 2 * remaining * travel * cy + travel * travel * y;
        packets[index]?.setAttribute("transform", `translate(${px} ${py})`);
        packets[index]?.setAttribute("opacity", String(cycle < .68 ? Math.sin(Math.PI * travel) * .9 : 0));
        const arrival = Math.max(0, (cycle - .68) / .32);
        ripples[index]?.setAttribute("r", String(10 + arrival * 18));
        ripples[index]?.setAttribute("stroke-opacity", String(cycle >= .68 ? (1 - arrival) * .5 : 0));
      });
    };
    const tick = (now: number) => {
      if (previous !== undefined) elapsed.current += Math.min(64, now - previous);
      previous = now;
      // Calm SVG movement needs at most 30 paints per second, including on phones.
      if (now - painted >= 1000 / 30) { draw(elapsed.current / 1000); painted = now; }
      frame = requestAnimationFrame(tick);
    };
    const sync = () => {
      const running = inView && !scene.inert && !document.hidden;
      if (running && !frame) {
        previous = undefined;
        painted = -Infinity;
        art.classList.add("signal-energised");
        art.dataset.signalState = "running";
        frame = requestAnimationFrame(tick);
      } else if (!running) {
        cancelAnimationFrame(frame);
        frame = 0;
        previous = undefined;
        art.dataset.signalState = "idle";
      }
    };
    const visible = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= .05;
      sync();
    }, { threshold: [0, .05] });
    visible.observe(scene);
    // The scroll reveal makes the incoming scene inert until it can be read.
    const reveal = new MutationObserver(sync);
    reveal.observe(scene, { attributes: true, attributeFilter: ["inert"] });
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      visible.disconnect();
      reveal.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, reduced]);
  return (
    <>
      <div className="signal-atmosphere" aria-hidden="true" />
      <div className="signal-atlas-top"><span>108 / THE LIVING ATLAS</span><span>{paused || reduced ? "A MOMENT, HELD" : "AN IDEA, FINDING ITS WAY"}</span></div>
      <div className="signal-copy">
        <span className="eyebrow">HUMAN AT THE CENTRE. POSSIBILITY ALL AROUND.</span>
        <h2>Good work. <em>Set in motion.</em></h2>
      </div>
      <div className="signal-stage">
      <div className="signal-floor" aria-hidden="true" />
      <svg ref={svg} data-channel={channel} className="living-signal" viewBox="0 120 1000 500" aria-hidden="true">
        <defs>
          <radialGradient id="signal-aura"><stop stopColor="var(--accent)" stopOpacity=".28" /><stop offset="1" stopColor="var(--accent)" stopOpacity="0" /></radialGradient>
          <radialGradient id="signal-pearl" cx=".35" cy=".25"><stop stopColor="var(--text-primary)" /><stop offset=".32" stopColor="var(--accent-soft)" /><stop offset=".7" stopColor="var(--sc-paint-6c5535, #6c5535)" /><stop offset="1" stopColor="var(--bg-primary)" /></radialGradient>
          <linearGradient id="signal-thread"><stop stopColor="var(--accent)" stopOpacity=".1" /><stop offset=".5" stopColor="var(--accent-soft)" stopOpacity=".9" /><stop offset="1" stopColor="var(--accent)" stopOpacity=".1" /></linearGradient>
        </defs>
        <ellipse className="signal-core-aura" cx="500" cy="390" rx="310" ry="250" fill="url(#signal-aura)" />
        <g className="signal-instrument" fill="none" stroke="var(--accent)">
          <circle cx="500" cy="390" r="202" strokeOpacity=".15" />
          <circle cx="500" cy="390" r="217" strokeOpacity=".1" strokeDasharray="1 12" />
          {Array.from({length: 36}, (_, i) => {const angle = i * Math.PI / 18;return <line key={i} x1={(500 + Math.cos(angle) * 203).toFixed(3)} y1={(390 + Math.sin(angle) * 203).toFixed(3)} x2={(500 + Math.cos(angle) * (i % 3 === 0 ? 214 : 208)).toFixed(3)} y2={(390 + Math.sin(angle) * (i % 3 === 0 ? 214 : 208)).toFixed(3)} strokeOpacity={i % 3 === 0 ? ".35" : ".15"} />;})}
        </g>
        <g className="signal-filaments" fill="none" stroke="url(#signal-thread)" strokeWidth=".8">
          {Array.from({ length: 23 }, (_, index) => <path key={index} pathLength="1" d={filamentPath(index)} />)}
        </g>
        <g className="signal-connections" stroke="var(--accent)" strokeOpacity=".5" fill="none">
          {NODES.map(([x, y], index) => <path data-channel={index % 3} key={index} pathLength="1" d={`M500 390Q${x < 500 ? 340 : 660} ${y < 390 ? 230 : 540} ${x} ${y}`} />)}
        </g>
        <g className="signal-nodes">
          {NODES.map(([x, y], index) => <g data-channel={index % 3} key={index} transform={`translate(${x} ${y})`}><circle r="19" fill="var(--accent-soft)" fillOpacity=".05" stroke="var(--accent)" strokeOpacity=".3" /><circle r="5" fill={index % 2 ? "var(--accent)" : "var(--text-primary)"} /><circle className="signal-node-ripple" r="10" fill="none" stroke="var(--accent-soft)" strokeOpacity=".25" /></g>)}
        </g>
        <g className="signal-packets" fill="var(--accent-soft)">
          {NODES.map((_, index) => <g className="signal-packet" key={index} opacity="0"><circle r="7" opacity=".12" /><circle r="2.5" /></g>)}
        </g>
        <ellipse className="signal-core-orbit" cx="500" cy="390" rx="129" ry="48" fill="none" stroke="var(--accent-soft)" strokeOpacity=".4" transform="rotate(-24 500 390)" />
        <circle cx="500" cy="390" r="61" fill="url(#signal-pearl)" stroke="var(--accent)" strokeOpacity=".6" />
        <ellipse className="signal-core-orbit" cx="500" cy="390" rx="129" ry="48" fill="none" stroke="var(--accent)" strokeOpacity=".5" transform="rotate(24 500 390)" />
        <path d="M500 365V415M475 390H525" stroke="var(--text-primary)" strokeOpacity=".65" strokeWidth=".8" />
      </svg>
      <span className="signal-stage-note" aria-hidden="true"><i /> ONE IDEA. A WORLD OF CONNECTIONS.</span>
      </div>
      <div className="signal-channel-controls" role="group" aria-label="Explore the living atlas">
        {CHANNELS.map((item, index) => <button key={item.id} aria-pressed={channel === index} onClick={() => setChannel(index)}>
          <span className="signal-card-index"><span>0{index + 1}</span>{item.label}<ArrowUpRight size={15} aria-hidden="true" /></span>
          <span className="signal-card-title">{item.title}</span>
          <span className="signal-card-description">{item.text}</span>
        </button>)}
      </div>
      <p className="signal-mobile-detail" aria-live="polite">{selected.text}</p>
      <div className="signal-bottom-copy"><span className="signal-annotation">A STORY TO FEEL. A SYSTEM TO FLOW. ROOM TO GROW.</span><StudioLink className="quiet-link" href="#story">It begins with you <ArrowUpRight size={16} /></StudioLink></div>
    </>
  );
}
