"use client";

import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { EcosystemProject } from "@/lib/supabase";
import { GOLD, WHITE, SILVER, MUTED, FONT_B, EASE } from "@/components/studio/shared";

export function ProjectCard({ project, index }: { project: EcosystemProject; index: number }) {
  const tags = Array.isArray(project.stack_tags) ? project.stack_tags : [];

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE }}
      style={{
        background: "color-mix(in srgb, var(--gold-primary) 3%, var(--bg-primary))",
        border: "1px solid color-mix(in srgb, var(--gold-primary) 12%, transparent)",
        borderRadius: 16,
        padding: "clamp(18px, 4vw, 32px)",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
        <div>
          <p style={{ fontFamily: FONT_B, fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: SILVER, opacity: 0.6, margin: "0 0 8px" }}>
            Project {String(index + 1).padStart(2, "0")} · {project.status}
          </p>
          <h3 style={{ fontFamily: "var(--font-cinzel)", fontSize: "clamp(20px, 2.8vw, 26px)", fontWeight: 600, color: WHITE, margin: 0, lineHeight: 1.2 }}>
            {project.title}
          </h3>
          {project.tagline && (
            <p style={{ fontFamily: FONT_B, fontSize: "clamp(13px, 1.4vw, 15px)", color: SILVER, margin: "8px 0 0", lineHeight: 1.6 }}>
              {project.tagline}
            </p>
          )}
        </div>
        {(project.live_url || project.code_url) && (
          <div style={{ display: "flex", gap: 14, flexShrink: 0 }}>
            {project.live_url && (
              <a href={project.live_url} target="_blank" rel="noopener noreferrer" aria-label={`Visit ${project.title}`} style={{ color: GOLD }}>
                <ArrowUpRight size={20} />
              </a>
            )}
            {project.code_url && (
              <a href={project.code_url} target="_blank" rel="noopener noreferrer" aria-label={`View ${project.title} code`} style={{ color: GOLD }}>
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        )}
      </div>

      {project.description && (
        <p style={{ fontFamily: FONT_B, fontSize: 13, lineHeight: 1.7, color: SILVER, margin: "18px 0 0", whiteSpace: "pre-line" }}>
          {project.description}
        </p>
      )}

      {tags.length > 0 && (
        <div style={{ marginTop: 18, display: "flex", gap: 8, flexWrap: "wrap" }}>
          {tags.map(tag => (
            <span key={tag} style={{ fontFamily: FONT_B, fontSize: 10, padding: "4px 10px", borderRadius: 6, background: "color-mix(in srgb, var(--gold-primary) 8%, transparent)", border: "1px solid color-mix(in srgb, var(--gold-primary) 20%, transparent)", color: MUTED }}>
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.article>
  );
}
