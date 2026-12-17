"use client";

import { useEffect, useRef } from "react";
import { useStudioMotion } from "./studio-interactive";

const lines = [
  "We bring emotion to the digital landscape",
  "and automation to your business,",
  "so you can live your life a little more.",
];
const message = lines.join(" ");
const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/✳+";

export function ScrambleStatement() {
  const paragraph = useRef<HTMLParagraphElement>(null);
  const played = useRef(false);
  const { paused, reduced } = useStudioMotion();

  useEffect(() => {
    const root = paragraph.current;
    if (!root) return;
    const words = Array.from(root.querySelectorAll<HTMLElement>(".manifesto-word"));
    const originals = words.map(word => word.dataset.text!);
    let frame = 0;
    const restore = () => words.forEach((word, index) => { word.textContent = originals[index]; });
    if (paused || reduced || played.current) {
      restore();
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      played.current = true;
      let start: number | undefined;
      let lastStep = -1;
      const tick = (now: number) => {
        start ??= now;
        const elapsed = now - start;
        const step = Math.floor(elapsed / 55);
        if (step !== lastStep) {
          lastStep = step;
          words.forEach((word, index) => {
            const text = originals[index];
            const local = elapsed - index * 28;
            if (local < 0 || local > 650) { word.textContent = text; return; }
            const resolved = Math.floor(local / 650 * text.length);
            word.textContent = Array.from(text).map((character, i) =>
              i < resolved || /[\s,.]/.test(character) ? character : glyphs[Math.floor(Math.random() * glyphs.length)],
            ).join("");
          });
        }
        if (elapsed < 650 + words.length * 28) frame = requestAnimationFrame(tick);
        else restore();
      };
      frame = requestAnimationFrame(tick);
    }, { threshold: .25 });
    observer.observe(root);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); restore(); };
  }, [paused, reduced]);

  return (
    <p ref={paragraph} className="scramble-statement">
      <span className="manifesto-quote-mark" aria-hidden="true">“</span>
      <span className="sr-only">{message}</span>
      <span aria-hidden="true">
        {lines.map((line, lineIndex) => {
          const words = line.split(" ").map((word, index) => (
            <span className="scramble-slot" key={index}>
              <span className="scramble-measure">{word}{" "}</span>
              <span className="manifesto-word" data-text={`${word} `}>{word}{" "}</span>
            </span>
          ));
          return lineIndex === 2 ? <em key={line}>{words}</em> : <span key={line}>{words}{" "}</span>;
        })}
      </span>
    </p>
  );
}
