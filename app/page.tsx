import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Code2,
  Fingerprint,
  Heart,
  Lightbulb,
  MessageCircle,
  Search,
  Sparkles,
  Workflow,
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
import { HeroJourney } from "@/components/experience/hero-journey";
import { ServiceOrbit } from "@/components/experience/service-orbit";
import { ScrambleStatement } from "@/components/experience/scramble-statement";
import { SpatialJourney } from "@/components/experience/spatial-journey";
import { FAQS } from "@/lib/studio-content";

const SERVICES = [
  {
    icon: Heart,
    title: "Websites with a story.",
    text: "A home for your work, shaped around your story, your values, and the people you want to reach. Thoughtful design that turns curiosity into connection.",
    tags: ["Strategy & copy", "Design & development"],
  },
  {
    icon: Search,
    title: "Good work. Discovered.",
    text: "Useful content, SEO, and GEO that help people find and understand what you offer. Your expertise, expressed in the language your audience is searching for.",
    tags: ["Content & keywords", "SEO & AI discovery"],
  },
  {
    icon: Code2,
    title: "Software that fits you.",
    text: "A client portal. A booking tool. A clearer view of your business. Custom software built around a real need and your particular way of working.",
    tags: ["Custom applications", "Portals & dashboards"],
  },
  {
    icon: Workflow,
    title: "Less busywork. More flow.",
    text: "Connect your tools and let repeatable tasks run in the background. Give your attention to the decisions, ideas, and people that need you.",
    tags: ["Workflow automation", "Connected tools"],
  },
];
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
              <span className="status-dot" /> INDEPENDENT CREATIVE & TECHNOLOGY
              STUDIO
            </span>
            <span>PUNJAB, INDIA / OPEN TO EVERYWHERE</span>
          </div>
          <div className="hero-main hero-centred">
            <div className="hero-copy hero-side-story">
              <span className="hero-kicker">For work that means something.</span>
              <h1>
                <span className="hero-line"><span>Your story.</span></span>
                <span className="hero-line"><span><em>Brought to life.</em></span></span>
              </h1>
            </div>
            <div className="hero-art-wrap">
              <ServiceOrbit />
            </div>
            <div className="hero-side-invitation">
              <span className="eyebrow">EMOTION IN THE EXPERIENCE.<br />FLOW BEHIND THE SCENES.</span>
              <p>For professionals, businesses, and people bringing value to others and making a meaningful impact.</p>
              <a className="button button-primary" href="#contact">Tell us your story <ArrowUpRight size={18} /></a>
              <a className="quiet-link" href="#experiences">Feel the possibilities <ArrowDown size={15} /></a>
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

        <section
          id="story"
          className="story-section section-wrap section-space"
        >
          <div className="story-intro">
            <span className="eyebrow">01 / IT BEGINS WITH YOU</span>
            <h2>
              Before we build,
              <br />
              <em>we listen.</em>
            </h2>
            <p>
              There’s a person behind the practice. A reason behind the
              business. A way of doing things that’s yours alone.
            </p>
            <p>
              We hear your story first: how you began, what you believe, and the
              value you bring beyond a list of services. Then we turn those real
              points into a website that sounds and feels like you.
            </p>
            <a className="quiet-link" href="#process">
              See how we work <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="story-prompts">
            {[
              {
                icon: Fingerprint,
                title: "What makes your work yours?",
                text: "Your perspective, your approach, and the details that set you apart.",
              },
              {
                icon: Heart,
                title: "What do people value in you?",
                text: "The care, knowledge, and experience you bring to every interaction.",
              },
              {
                icon: Lightbulb,
                title: "What can your work show?",
                text: "Real projects, real insight, and the proof behind your promises.",
              },
            ].map(({ icon: Icon, title, text }, index) => (
              <div className="story-prompt" key={title}>
                <span className="prompt-icon">
                  <Icon size={22} strokeWidth={1.25} />
                </span>
                <div>
                  <span className="prompt-number">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
            <p className="story-footnote">
              Your truth. Your audience’s questions. The right words to bring
              them together.
            </p>
          </div>
        </section>

        <section id="growth" className="growth-section">
          <div className="section-wrap section-space">
            <SectionHeading
              eyebrow="02 / BEAUTIFUL WITH A PURPOSE"
              text="Your website is a home for your expertise, a place to earn trust, and a clear next step for the people who need you."
            >
              A presence that opens
              <br />
              <em>new possibilities.</em>
            </SectionHeading>
            <ol className="growth-journey">
              {GROWTH.map((step, index) => (
                <li key={step.title} id={index === 3 ? "business-outreach" : undefined}>
                  <span className="growth-node">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
            <div className="growth-bottom">
              <p>
                Design brings the experience to life. Content helps people find
                it. Connected systems help you follow through.
              </p>
              <a className="quiet-link" href="#discovery">
                How discovery works <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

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
            <div className="discovery-illustration">
              <div className="illustration-label">
                <span className="status-dot" /> AN EXAMPLE DISCOVERY JOURNEY
              </div>
              <div className="example-query">
                <Search size={19} />
                <p>“Who can help me bring my architectural practice online?”</p>
              </div>
              <div className="discovery-connector" aria-hidden="true" />
              <div className="answer-sources">
                <span>HELPFUL INFORMATION, CONNECTED</span>
                <div>
                  <BookOpen size={17} />
                  <p>A service page that answers the question</p>
                </div>
                <div>
                  <Fingerprint size={17} />
                  <p>A project story with an original point of view</p>
                </div>
                <div>
                  <MessageCircle size={17} />
                  <p>A clear invitation to start a conversation</p>
                </div>
              </div>
              <p className="illustration-note">
                Illustrative journey, rather than a live search result.
              </p>
            </div>
          </div>
        </section>

        <SpatialJourney />

        <section id="services" className="services-section section-wrap">
          <SectionHeading
            eyebrow="05 / WHAT WE BRING TOGETHER"
            text="Emotion and life in the experience. Software and automation behind the scenes. A digital presence with a purpose."
          >
            Made to move people.
            <br />
            <em>Built to move things forward.</em>
          </SectionHeading>
          <div className="service-grid">
            {SERVICES.map(({ icon: Icon, title, text, tags }, index) => (
              <article className="service-card" key={title} id={index === 2 ? "custom-software" : undefined}>
                <div className="service-top">
                  <span>0{index + 1}</span>
                  <Icon size={25} strokeWidth={1.25} />
                </div>
                <div className="service-symbol" aria-hidden="true">
                  {index === 0 ? (
                    <div className="mini-story">
                      <span />
                      <span />
                      <span />
                    </div>
                  ) : index === 1 ? (
                    <div className="search-art">
                      <span />
                      <span />
                      <span />
                      <Search size={38} strokeWidth={1} />
                    </div>
                  ) : index === 2 ? (
                    <div className="mini-system">
                      {Array.from({ length: 9 }, (_, i) => (
                        <i key={i} />
                      ))}
                    </div>
                  ) : (
                    <div className="mini-flow">
                      <i />
                      <span />
                      <i />
                      <span />
                      <i />
                    </div>
                  )}
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <div className="service-tags">
                  {tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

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

        <section className="manifesto-section">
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
