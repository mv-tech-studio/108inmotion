"use client";

import type { CSSProperties } from "react";
import type { EventEffect } from "@/lib/site-control/core";
import "./event-effects.css";

function Motif({ effect }: { effect: EventEffect }) {
  if (effect === "diyas")
    return (
      <svg viewBox="0 0 80 80">
        <path
          className="festival-flame"
          d="M40 4C27 23 29 35 40 35S53 23 40 4Z"
          fill="#ffd485"
        />
        <path d="M34 25q6-15 12 0q0 12-12 0" fill="#fff3c0" />
        <path d="M8 43Q40 32 72 43Q63 72 40 72T8 43Z" fill="#a95e32" />
        <ellipse cx="40" cy="43" rx="32" ry="8" fill="#efb45e" />
        <path d="M38 43l3-9" stroke="#fff0bf" strokeWidth="3" />
      </svg>
    );
  if (effect === "harvest")
    return (
      <svg viewBox="0 0 50 130">
        <path d="M25 126V12" fill="none" stroke="#d9a84b" strokeWidth="2" />
        {[22, 38, 54, 70, 86].map((y) => (
          <g key={y}>
            <path
              d={`M25 ${y + 13}Q5 ${y + 7} 8 ${y - 7}Q26 ${y - 3} 25 ${y + 13}`}
              fill="#edc76e"
            />
            <path
              d={`M25 ${y + 13}Q45 ${y + 7} 42 ${y - 7}Q24 ${y - 3} 25 ${y + 13}`}
              fill="#f6d992"
            />
          </g>
        ))}
        <path d="M25 22Q14 8 25 0Q36 8 25 22" fill="#ffe3a0" />
      </svg>
    );
  if (effect === "kites")
    return (
      <svg viewBox="0 0 60 110">
        <path d="M30 2 55 30 30 63 5 30Z" fill="currentColor" />
        <path d="M30 3V63M5 30H55" stroke="#fff9e0" strokeWidth="1.5" />
        <path
          d="M30 63q-15 12 0 22t0 22"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  if (effect === "lanterns")
    return (
      <svg viewBox="0 0 50 80">
        <path
          d="M12 12Q25 2 38 12L42 49Q25 62 8 49Z"
          fill="#ffd582"
          fillOpacity=".55"
          stroke="#f4cb7a"
        />
        <path d="M25 12V54M12 12H38M9 49H41" stroke="#fff0b9" />
        <ellipse cx="25" cy="52" rx="8" ry="3" fill="#fff3bc" />
        <path d="M25 60V76" stroke="#cf9b4e" />
      </svg>
    );
  if (effect === "petals" || effect === "garlands")
    return (
      <svg viewBox="0 0 40 40">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <ellipse
            key={angle}
            cx="20"
            cy="12"
            rx="6"
            ry="10"
            fill="currentColor"
            transform={`rotate(${angle} 20 20)`}
          />
        ))}
        <circle cx="20" cy="20" r="5" fill="#ffd97a" />
      </svg>
    );
  if (effect === "ribbons" || effect === "tricolour")
    return (
      <svg viewBox="0 0 30 100">
        <path
          d="M8 0Q42 25 12 50T18 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="7"
        />
      </svg>
    );
  return null;
}

export function EventDecoration({
  effect,
  paused = false,
  sample = false,
}: {
  effect: EventEffect;
  paused?: boolean;
  sample?: boolean;
}) {
  if (effect === "none") return null;
  const count =
    effect === "colours"
      ? 6
      : effect === "diyas" || effect === "harvest"
        ? 7
        : 18;
  return (
    <div
      className={`site-event-decoration decoration-${effect}${sample ? " event-effect-sample" : ""}`}
      data-event-effect={effect}
      data-paused={paused}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => (
        <span
          className="festival-particle"
          key={i}
          style={
            {
              "--particle-x": `${(i * 37 + 9) % 100}%`,
              "--particle-y": `${(i * 23 + 7) % 90}%`,
              "--particle-delay": `${-i * 1.7}s`,
              "--particle-time": `${13 + (i % 7)}s`,
              "--particle-size": `${3 + (i % 4)}px`,
              "--particle-index": i,
              "--festival-tone": [
                "#f5ba60",
                "#f49bbf",
                "#8ed7c9",
                "#b69ee9",
                "#ffe0a0",
                "#8ebcad",
              ][i % 6],
            } as CSSProperties
          }
        >
          {effect === "colours" ? null : <Motif effect={effect} />}
        </span>
      ))}
      {effect === "garlands" && (
        <svg
          className="festival-garland"
          viewBox="0 0 1200 90"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0Q150 140 300 0Q450 140 600 0Q750 140 900 0Q1050 140 1200 0"
            fill="none"
            stroke="#e6a53a"
            strokeWidth="12"
            strokeDasharray="3 10"
            strokeLinecap="round"
          />
        </svg>
      )}
    </div>
  );
}
