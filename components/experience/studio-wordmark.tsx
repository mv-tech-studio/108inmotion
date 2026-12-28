"use client";

import {useId} from "react";
import {WORDMARK_PATHS as artwork} from "./wordmark-paths";

export function StudioSpark() {
  return <svg className="studio-spark-art" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7">{[0,45,90,135].map(angle => <path key={angle} d="M12 1.8Q10.1 7.6 12 12Q13.9 16.4 12 22.2" transform={`rotate(${angle} 12 12)`}/>)}</g><circle cx="12" cy="12" r="1.6" fill="currentColor"/></svg>;
}
export function StudioNumerals({metallic=false}: {metallic?:boolean}) {
  const id = `studio-mark-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return <svg className="studio-numerals" viewBox={`0 0 ${artwork.width} ${artwork.height}`} aria-hidden="true" focusable="false">
    {metallic && <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop stopColor="var(--text-primary)"/><stop offset=".45" stopColor="var(--accent-soft)"/><stop offset=".8" stopColor="var(--accent)"/><stop offset="1" stopColor="var(--text-primary)"/></linearGradient></defs>}
    <g fill={metallic?`url(#${id})`:"currentColor"} transform={`translate(${artwork.translateX} ${artwork.baseline}) scale(1 -1)`}>{artwork.parts.map((part,index)=><path key={index} d={part.path} transform={`translate(${part.x} 0)`}/>)}</g>
  </svg>;
}
