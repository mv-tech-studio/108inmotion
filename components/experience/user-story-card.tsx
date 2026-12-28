"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowUpRight, RotateCcw } from "lucide-react";
import { StudioLink } from "./studio-link";
import { useStudioMotion } from "./studio-interactive";

type Story = {
  name: string;
  who: string;
  image: string;
  imageAlt: string;
  line: string;
  outcome: string;
  offers: { name: string; href: string; description: string }[];
};

export function UserStoryCard({ story, index }: { story: Story; index: number }) {
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [focusBack, setFocusBack] = useState(false);
  const frontButton = useRef<HTMLButtonElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const { paused, reduced } = useStudioMotion();
  const flipped = hovered || pinned || focusBack;
  const id = `audience-story-${index + 1}`;
  const open = () => {
    setPinned(true);
    requestAnimationFrame(() => backButton.current?.focus({ preventScroll: true }));
  };
  const close = () => {
    setPinned(false);
    setHovered(false);
    setFocusBack(false);
    requestAnimationFrame(() => frontButton.current?.focus({ preventScroll: true }));
  };

  return (
    <article
      className={`user-story-card${flipped ? " user-story-turned" : ""}${paused || reduced ? " user-story-still" : ""}`}
      aria-label={story.name}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse" && matchMedia("(hover: hover) and (pointer: fine)").matches)
          setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={(event) => setFocusBack(!!(event.target as HTMLElement).closest(".user-story-back"))}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node)) setFocusBack(false);
      }}
      onClick={(event) => {
        if (event.defaultPrevented || (event.target as HTMLElement).closest("a, button") ||
          !matchMedia("(hover: none), (pointer: coarse)").matches || window.getSelection()?.toString()) return;
        if (flipped) close();
        else open();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && flipped) {
          event.preventDefault();
          close();
        }
      }}
    >
      <div className="user-story-rotor">
        <div className="user-story-face user-story-front" aria-hidden={flipped} inert={flipped}>
          <Image
            src={`/assets/user-stories/${encodeURIComponent(story.image)}`}
            width={1122}
            height={1402}
            sizes="(max-width: 700px) 82vw, (max-width: 1200px) 280px, 340px"
            alt={story.imageAlt}
            draggable={false}
          />
          <div className="user-story-caption">
            <span>{String(index + 1).padStart(2, "0")} / WHO WE BUILD FOR</span>
            <h3>{story.name}</h3>
            <p className="user-story-message">{story.line}</p>
            <button ref={frontButton} type="button" className="user-story-turn"
              aria-label={`Explore your possibilities for ${story.name}`} aria-expanded={flipped}
              aria-controls={id} onClick={open}>
              Explore your possibilities <RotateCcw size={15} aria-hidden="true" />
            </button>
            <span className="user-story-hint" aria-hidden="true">Hover or tap to turn</span>
          </div>
        </div>
        <div className="user-story-face user-story-back" id={id} role="region"
          aria-label={`Services for ${story.name}`} aria-hidden={!flipped} inert={!flipped}>
          <span className="user-story-kicker">BUILT AROUND YOUR WORK</span>
          <h3>{story.name}</h3>
          <p className="user-story-audience">{story.who}</p>
          <ul className="user-story-offers">
            {story.offers.map((offer) => (
              <li key={offer.href}>
                <StudioLink href={offer.href}>{offer.name}<ArrowUpRight size={13} aria-hidden="true" /></StudioLink>
                <p>{offer.description}</p>
              </li>
            ))}
          </ul>
          <p className="user-story-result">{story.outcome}</p>
          <button ref={backButton} type="button" className="user-story-return"
            aria-label={`Back to the story: ${story.name}`} onClick={close}>
            <RotateCcw size={13} aria-hidden="true" /> Back to the story
          </button>
        </div>
      </div>
    </article>
  );
}
