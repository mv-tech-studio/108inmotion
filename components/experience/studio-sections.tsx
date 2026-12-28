import { ArrowUpRight } from "lucide-react";
import {
  Children,
  cloneElement,
  isValidElement,
  type ReactNode,
  type CSSProperties,
} from "react";
import { Wordmark } from "./studio-interactive";
import { HeroJourney } from "./hero-journey";
import { ServiceOrbit } from "./service-orbit";
import { ScrambleStatement } from "./scramble-statement";
import { StoryListening, GrowthJourney } from "./growth-scenes";
import { FAQS } from "@/lib/studio-content";
import { StudioLink } from "./studio-link";

const GROWTH = [
  {
    title: "Get discovered",
    text: "Answer the questions your audience is searching for with useful content, SEO, and AI discovery foundations.",
  },
  {
    title: "Earn trust",
    text: "Let your story, expertise, and real examples show people why your work is worth their attention.",
  },
  {
    title: "Receive enquiries",
    text: "Give the right people a clear next step: a consultation, a trial lesson, or a conversation.",
  },
  {
    title: "Reach out & follow up",
    text: "Thoughtful business outreach and an organised enquiry system keep relevant conversations moving, with human review where it matters.",
  },
  {
    title: "Keep improving",
    text: "Learn from search activity and real enquiries. Refine the content and journeys that matter.",
  },
];
function EditorialWords({ children }: { children: ReactNode }) {
  let order = 0;
  const split = (nodes: ReactNode): ReactNode =>
    Children.map(nodes, (node) => {
      if (typeof node === "string")
        return node.split(/(\s+)/).map((word, index) => {
          if (!word.trim()) return word;
          return (
            <span className="heading-mask" key={index}>
              <span
                className="heading-word"
                style={{ "--word-order": order++ } as CSSProperties}
              >
                {word}
              </span>
            </span>
          );
        });
      if (isValidElement<{ children?: ReactNode }>(node) && node.props.children)
        return cloneElement(node, { children: split(node.props.children) });
      return node;
    });
  return split(children);
}

function SectionHeading({
  eyebrow,
  children,
  text,
}: {
  eyebrow: string;
  children: ReactNode;
  text: string;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <div className="heading-row">
        <h2 className="editorial-title">
          <EditorialWords>{children}</EditorialWords>
        </h2>
        <p>{text}</p>
      </div>
    </div>
  );
}

export function StudioHero() {
  return (
    <>
      <HeroJourney>
        <div className="hero-topline">
          <span>
            <span className="status-dot" /> FOR WORK THAT MEANS SOMETHING
          </span>
          <span>PUNJAB, INDIA / OPEN TO EVERYWHERE</span>
        </div>
        <div className="hero-main hero-centred">
          <div className="hero-copy hero-side-story">
            <span className="hero-kicker">
              Brand storytelling &amp; automation studio
            </span>
            <h1>
              <span className="hero-line">
                <span>Your story.</span>
              </span>
              <span className="hero-line">
                <span>
                  <em>Brought to life.</em>
                </span>
              </span>
            </h1>
            <div className="hero-actions hero-positioning-actions">
              <StudioLink className="button button-primary" href="#contact">
                Tell us your story <ArrowUpRight size={18} />
              </StudioLink>
              <StudioLink className="quiet-link" href="#services">
                Explore our services <ArrowUpRight size={15} />
              </StudioLink>
            </div>
          </div>
          <div className="hero-art-wrap">
            <ServiceOrbit />
          </div>
          <div className="hero-side-invitation">
            <span className="eyebrow">
              EMOTION IN THE EXPERIENCE.
              <br />
              FLOW BEHIND THE SCENES.
            </span>
            <p>
              We build storytelling websites, automate everyday workflows, and
              create custom products around how your business works.
            </p>
          </div>
        </div>
      </HeroJourney>
      <div
        className="marquee"
        role="region"
        aria-label="Stories that move. Good work discovered. Systems that flow."
      >
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              <span>STORIES THAT MOVE</span>
              <i>✳</i>
              <span>GOOD WORK DISCOVERED</span>
              <i>✳</i>
              <span>SYSTEMS THAT FLOW</span>
              <i>✳</i>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

export function OurStorySections() {
  return (
    <>
      <StoryListening />

      <GrowthJourney
        steps={GROWTH}
        heading={
          <SectionHeading
            eyebrow="02 / BEAUTIFUL WITH A PURPOSE"
            text="Your website is a home for your expertise, a place to earn trust, and a clear next step for the people who need you."
          >
            A presence that opens
            <br />
            <em>new possibilities.</em>
          </SectionHeading>
        }
      />
    </>
  );
}

export function OurReasonSection() {
  return (
    <>
      <section id="our-reason" data-studio-section="our-reason" className="manifesto-section">
        <div className="section-wrap">
          <h2 className="eyebrow">OUR REASON FOR MOVING</h2>
          <ScrambleStatement />
          <div className="manifesto-bottom">
            <span className="manifesto-star" aria-hidden="true">
              ✳
            </span>
            <span>
              HUMAN IN THE EXPERIENCE.
              <br />
              THOUGHTFUL IN THE SYSTEMS.
            </span>
            <span>THAT’S THE 108 WAY.</span>
          </div>
        </div>
      </section>
    </>
  );
}

export function QuestionsSection() {
  return (
    <>
      <section
        id="questions"
        className="faq-section section-wrap section-space"
      >
        <div>
          <span className="eyebrow">A FEW THINGS YOU MIGHT ASK</span>
          <h2>
            Good questions.
            <br />
            <em>Clear answers.</em>
          </h2>
          <StudioLink className="quiet-link" href="#contact">
            Have another question? <ArrowUpRight size={16} />
          </StudioLink>
        </div>
        <div className="faq-list">
          {FAQS.map((item) => (
            <details
              key={item.question}
              id={
                item.question === "What are SEO and GEO?"
                  ? "geo"
                  : item.question === "Why do content and keywords matter?"
                    ? "content-optimization"
                    : undefined
              }
            >
              <summary>
                {item.question}
                <span aria-hidden="true">+</span>
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export function StudioFooter() {
  return (
    <>
      <footer className="site-footer section-wrap">
        <div className="footer-top">
          <StudioLink href="/" aria-label="108 in motion home">
            <Wordmark />
          </StudioLink>
          <span>
            Meaningful work.
            <br />
            Made visible. Brought to life.
          </span>
          <StudioLink className="back-top" href="#main">
            Back to the beginning <ArrowUpRight size={16} />
          </StudioLink>
        </div>
        <div className="footer-signature" aria-hidden="true">
          <span>108</span>
          <em>in motion.</em>
          <span className="signature-spark">✳</span>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} 108 in motion</span>
          <span>STORY. DISCOVERY. SOFTWARE. AUTOMATION.</span>
          <span>
            Made with intention{" "}
            <span className="footer-star" aria-hidden="true">
              ✳
            </span>
          </span>
        </div>
      </footer>
    </>
  );
}
