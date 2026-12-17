import {
  ArrowUpRight,
  Search,
  Sparkles,
} from "lucide-react";
import { Children, cloneElement, isValidElement, type ReactNode, type CSSProperties } from "react";
import {
  AutomationDemo,
  Header,
  PackageContact,
  SelectedWork,
  StudioShell,
  Wordmark,
} from "@/components/experience/studio-interactive";
import { ServiceExperience } from "@/components/experience/service-experience";
import { HeroJourney } from "@/components/experience/hero-journey";
import { ServiceOrbit } from "@/components/experience/service-orbit";
import { ScrambleStatement } from "@/components/experience/scramble-statement";
import { StoryShowcase } from "@/components/experience/story-showcase";
import { StoryListening, GrowthJourney, DiscoveryLab } from "@/components/experience/growth-scenes";
import { FAQS } from "@/lib/studio-content";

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
const PROCESS = [
  {
    label: "LISTEN",
    title: "Your story comes first.",
    text: "We listen to your journey, your values, and what makes your work different. The starting point is you.",
    output: "A story & goals brief",
  },
  {
    label: "DISCOVER",
    title: "Find your people.",
    text: "We research customer questions and relevant search terms, then connect your strengths to what people need.",
    output: "An audience & content map",
  },
  {
    label: "SHAPE",
    title: "Give the story form.",
    text: "Your real examples become useful copy, expressive design, and a prototype you can explore.",
    output: "Copy, design & a prototype",
  },
  {
    label: "BUILD",
    title: "Make it work beautifully.",
    text: "We build the website and any agreed software or workflows, checking usability, accessibility, and performance.",
    output: "A working experience",
  },
  {
    label: "LAUNCH",
    title: "Put it into the world.",
    text: "We check the enquiry journey, search foundations, and mobile experience, then help you get comfortable using it.",
    output: "Launch & handover",
  },
  {
    label: "IMPROVE",
    title: "Keep the momentum.",
    text: "With an ongoing scope, we review discovery and enquiries, update useful content, and refine what comes next.",
    output: "A continuing growth plan",
  },
];

function EditorialWords({ children }: { children: ReactNode }) {
  let order = 0;
  const split = (nodes: ReactNode): ReactNode => Children.map(nodes, (node) => {
    if (typeof node === "string") return node.split(/(\s+)/).map((word, index) => {
      if (!word.trim()) return word;
      return <span className="heading-mask" key={index}><span className="heading-word" style={{ "--word-order": order++ } as CSSProperties}>{word}</span></span>;
    });
    if (isValidElement<{ children?: ReactNode }>(node) && node.props.children) return cloneElement(node, { children: split(node.props.children) });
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
        <h2 className="editorial-title"><EditorialWords>{children}</EditorialWords></h2>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default function StudioPage() {
  return (
    <StudioShell>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <HeroJourney>
          <div className="hero-topline">
            <span>
              <span className="status-dot" /> FOR WORK THAT MEANS SOMETHING
            </span>
            <span>PUNJAB, INDIA / OPEN TO EVERYWHERE</span>
          </div>
          <div className="hero-main hero-centred">
            <div className="hero-copy hero-side-story">
              <span className="hero-kicker">Brand storytelling &amp; automation studio</span>
              <h1>
                <span className="hero-line"><span>Your story.</span></span>
                <span className="hero-line"><span><em>Brought to life.</em></span></span>
              </h1>
              <div className="hero-actions hero-positioning-actions">
                <a className="button button-primary" href="#contact">Tell us your story <ArrowUpRight size={18} /></a>
                <a className="quiet-link" href="#services">Explore our services <ArrowUpRight size={15} /></a>
              </div>
            </div>
            <div className="hero-art-wrap">
              <ServiceOrbit />
            </div>
            <div className="hero-side-invitation">
              <span className="eyebrow">EMOTION IN THE EXPERIENCE.<br />FLOW BEHIND THE SCENES.</span>
              <p>We build storytelling websites, automate everyday workflows, and create custom products around how your business works.</p>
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

        <StoryListening />

        <GrowthJourney steps={GROWTH} heading={
          <SectionHeading eyebrow="02 / BEAUTIFUL WITH A PURPOSE" text="Your website is a home for your expertise, a place to earn trust, and a clear next step for the people who need you.">
            A presence that opens<br /><em>new possibilities.</em>
          </SectionHeading>
        } />

        <section
          id="discovery"
          className="discovery-section section-wrap section-space"
        >
          <SectionHeading
            eyebrow="03 / BE THERE WHEN THEY ASK"
            text="We turn your experience into clear, useful information that helps the right people discover what you do."
          >
            Good at what you do?
            <br />
            <em>Let’s help people find you.</em>
          </SectionHeading>
          <div className="discovery-grid">
            <div>
              <div className="discovery-method" id="content-optimization">
                <span className="method-icon">
                  <Search size={21} />
                </span>
                <div>
                  <h3>
                    Search engine optimization <span>SEO</span>
                  </h3>
                  <p>
                    We research customer questions and relevant keywords, write
                    from your expertise, and structure useful pages so search
                    engines can discover and understand your work.
                  </p>
                </div>
              </div>
              <div className="discovery-method" id="geo">
                <span className="method-icon">
                  <Sparkles size={21} />
                </span>
                <div>
                  <h3>
                    Generative engine optimization <span>GEO</span>
                  </h3>
                  <p>
                    We make your services, experience, and business details
                    clear and credible for AI search experiences, including
                    ChatGPT search. Original examples and accurate information
                    give your expertise substance.
                  </p>
                </div>
              </div>
              <p className="discovery-expectation">
                Built on useful content and sound search foundations. Rankings
                and AI recommendations vary; no one can guarantee a mention.
              </p>
            </div>
            <DiscoveryLab />
          </div>
        </section>

        <StoryShowcase />

        <ServiceExperience />

        <section
          id="automation"
          className="automation-section section-wrap section-space"
        >
          <div className="automation-copy">
            <span className="eyebrow">06 / THE WORK BEHIND THE EXPERIENCE</span>
            <h2>
              Let your systems
              <br />
              handle <em>the routine.</em>
            </h2>
            <p>
              Your people have better things to do than copy details between
              tools. We connect the steps behind your website so information
              reaches the right place and conversations keep moving.
            </p>
            <div className="automation-distinction">
              <div>
                <h3>A place for conversations.</h3>
                <p>
                  A communication system helps your team receive, organise, and
                  respond to customer queries.
                </p>
              </div>
              <div>
                <h3>A flow between your tools.</h3>
                <p>
                  Automation connects agreed steps. Your team stays involved
                  when a decision needs a human.
                </p>
              </div>
            </div>
            <p className="human-benefit">
              More room to think. To create. To be there for people.
            </p>
          </div>
          <AutomationDemo />
        </section>

        <section id="our-reason" className="manifesto-section">
          <div className="section-wrap">
            <span className="eyebrow">OUR REASON FOR MOVING</span>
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
        <SelectedWork />
        <section id="process" className="process-section section-wrap">
          <SectionHeading
            eyebrow="07 / A CLEAR PATH, TOGETHER"
            text="You bring the experience. We bring the questions, craft, and technology to help it find its place."
          >
            From your first story
            <br />
            <em>to what comes next.</em>
          </SectionHeading>
          <div className="process-list">
            {PROCESS.map((step, index) => (
              <div className="process-row" key={step.label}>
                <span className="process-number">0{index + 1}</span>
                <div>
                  <span className="eyebrow">{step.label}</span>
                  <h3>{step.title}</h3>
                </div>
                <div className="process-detail">
                  <p>{step.text}</p>
                  <span>{step.output}</span>
                </div>
                <ArrowUpRight size={23} aria-hidden="true" />
              </div>
            ))}
          </div>
        </section>
        <section
          id="questions"
          className="faq-section section-wrap section-space"
        >
          <div>
            <span className="eyebrow">08 / A FEW THINGS YOU MIGHT ASK</span>
            <h2>
              Good questions.
              <br />
              <em>Clear answers.</em>
            </h2>
            <a className="quiet-link" href="#contact">
              Have another question? <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="faq-list">
            {FAQS.map((item) => (
              <details key={item.question}>
                <summary>
                  {item.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <PackageContact />
      </main>
      <footer className="site-footer section-wrap">
        <div className="footer-top">
          <a href="#top" aria-label="108 in motion home">
            <Wordmark />
          </a>
          <span>
            Meaningful work.
            <br />
            Made visible. Brought to life.
          </span>
          <a className="back-top" href="#top">
            Back to the beginning <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="footer-signature" aria-hidden="true"><span>108</span><em>in motion.</em><span className="signature-spark">✳</span></div>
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
    </StudioShell>
  );
}
