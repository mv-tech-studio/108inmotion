"use client";

import { useRef } from "react";
import { useInView } from "motion/react";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import { NAV } from "@/lib/studio-content";
import { MomentumLoop } from "./momentum-loop";
import { StudioLink } from "./studio-link";
import { useStudioMotion, Wordmark } from "./studio-interactive";

export function StudioFooterContent({ year }: { year: number }) {
  const artwork = useRef<HTMLDivElement>(null);
  const visible = useInView(artwork, { amount: 0.1 });
  const { paused, reduced } = useStudioMotion();

  return (
    <footer id="footer" className="site-footer momentum-footer">
      <div className="section-wrap">
        <div className="footer-invitation">
          <div className="footer-invitation-copy">
            <span className="eyebrow">GOOD WORK DESERVES TO BE SEEN</span>
            <h2>
              Let’s make
              <br />
              <em>your next move.</em>
            </h2>
            <p>
              A story to tell. A system to simplify.
              <br />A new idea ready to find its way.
            </p>
            <StudioLink className="button button-primary" href="#contact">
              Tell us your story
              <ArrowUpRight size={18} aria-hidden="true" />
            </StudioLink>
          </div>
          <div className="footer-momentum" ref={artwork}>
            <MomentumLoop
              still={paused || reduced}
              running={visible && !paused && !reduced}
            />
          </div>
        </div>
        <div className="footer-directory">
          <div className="footer-studio-details">
            <StudioLink
              className="footer-brand"
              href="#top"
              aria-label="108 in motion home"
            >
              <Wordmark />
            </StudioLink>
            <p>
              Meaningful work.
              <br />
              Made visible. Brought to life.
            </p>
            <a className="footer-email" href="mailto:hello@mvsingh.in">
              hello@mvsingh.in
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            {NAV.map((link) => (
              <StudioLink key={link.id} href={link.href}>
                <span>{link.shortLabel}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </StudioLink>
            ))}
          </nav>
          <div className="footer-location">
            <span className="eyebrow">FROM PUNJAB, INDIA</span>
            <p>Open to everywhere.</p>
            <StudioLink className="back-top footer-back-top" href="#top">
              Back to the beginning
              <ArrowUp size={16} aria-hidden="true" />
            </StudioLink>
          </div>
        </div>
        <div className="footer-bottom footer-colophon">
          <span>© {year} 108 in motion</span>
          <span>STORY. DISCOVERY. SOFTWARE. AUTOMATION.</span>
          <span>
            Human in the experience.
            <br />
            Thoughtful in the systems.
          </span>
        </div>
      </div>
    </footer>
  );
}
