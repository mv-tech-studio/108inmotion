"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type FormEvent,
  type ReactNode,
} from "react";
import { useInView } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Command,
  Layers3,
  Mail,
  Menu,
  Pause,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";
import { useIdentity } from "@/context/identity";
import { supabase, type EcosystemProject } from "@/lib/supabase";
import { NAV, PACKAGES, type PackageName } from "@/lib/studio-content";
import { sceneSvg as architectureSvg } from "./architect-svg";
import { sceneSvg as physicsSvg } from "./educator-svg";
import { createArchitectScene, createEducatorScene } from "./scene-renderers";

import { MotionDirector } from "./motion-director";

const EMAIL = "hello@mvsingh.in";
const MotionContext = createContext({
  paused: false,
  reduced: false,
  toggle: () => {},
});
const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribeToMotion(callback: () => void) {
  const media = matchMedia(motionQuery);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
const readMotionPreference = () => matchMedia(motionQuery).matches;
const serverMotionPreference = () => false;
export function useStudioMotion() {
  return useContext(MotionContext);
}

export function StudioShell({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState(false);
  const reduced = useSyncExternalStore(
    subscribeToMotion,
    readMotionPreference,
    serverMotionPreference,
  );
  return (
    <MotionContext.Provider
      value={{ paused, reduced, toggle: () => setPaused((value) => !value) }}
    >
      <div className={`studio-site${paused ? " motion-paused" : ""}`}>
        <MotionDirector paused={paused} reduced={reduced} />
        {children}
      </div>
    </MotionContext.Provider>
  );
}

export function MotionToggle() {
  const { paused, toggle } = useStudioMotion();
  return (
    <button className="motion-toggle" aria-pressed={paused} onClick={toggle}>
      {paused ? <Play size={14} /> : <Pause size={14} />}
      {paused ? "Resume motion" : "Pause motion"}
    </button>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark-number">
        108
        <span className="wordmark-spark" aria-hidden="true">
          ✳
        </span>
      </span>
      <span className="wordmark-name">
        in
        <br />
        motion
      </span>
    </span>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLDivElement>(null);
  const splashPlayed = useRef(false);
  const splashAnimations = useRef<Animation[]>([]);
  const { paused, reduced } = useStudioMotion();
  useEffect(() => {
    if (paused || reduced) {
      splashAnimations.current.forEach(animation => animation.finish());
      return;
    }
    if (splashPlayed.current || !header.current) return;
    splashPlayed.current = true;
    splashAnimations.current.push(header.current.animate([
      { clipPath: "ellipse(0% 100% at 50% 50%)" },
      { clipPath: "ellipse(76% 100% at 50% 50%)" },
    ], { duration: 1250, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
    const glow = header.current.querySelector(".header-splash");
    if (glow) splashAnimations.current.push(glow.animate([
      { opacity: 0, transform: "scaleX(.01)" },
      { opacity: .65, transform: "scaleX(.55)", offset: .3 },
      { opacity: 0, transform: "scaleX(1.7)" },
    ], { duration: 1450, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" }));
    header.current.querySelectorAll(".brand-link, .desktop-nav, .header-contact, .menu-toggle").forEach(element => {
      splashAnimations.current.push(element.animate([
        { opacity: 0, transform: "translateY(5px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 800, delay: 280, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" }));
    });
  }, [paused, reduced]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const breakpoint = matchMedia("(min-width: 1201px)");
    const resize = () => {
      if (breakpoint.matches) setOpen(false);
    };
    document.addEventListener("keydown", close);
    breakpoint.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", close);
      breakpoint.removeEventListener("change", resize);
    };
  }, [open]);
  return (
    <header className="site-header">
      <div className="header-inner" ref={header} onFocusCapture={() => splashAnimations.current.forEach(animation => animation.finish())}>
        <span className="header-splash" aria-hidden="true" />
        <a
          href="#top"
          className="brand-link"
          aria-label="108 in motion home"
          onClick={() => setOpen(false)}
        >
          <Wordmark />
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV.map((link) => (
            <a key={link.href} href={link.href} aria-label={link.label}>
              {link.shortLabel}
            </a>
          ))}
        </nav>
        <a
          className="header-contact"
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Tell us your story <ArrowUpRight size={16} />
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      <nav
        id="mobile-navigation"
        className="mobile-nav"
        aria-label="Mobile navigation"
        hidden={!open}
      >
        {[...NAV, { label: "Tell us your story", href: "#contact", number: "↗" }].map(
          (link) => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
              <span className="mobile-nav-label"><span className="nav-section-number" aria-hidden="true">{link.number}</span>{link.label}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          ),
        )}
      </nav>
    </header>
  );
}

export function KineticMark() {
  return (
    <div className="kinetic-art" aria-hidden="true">
      <div className="art-coordinate coordinate-top">
        FIG. 108 — THE MOMENTUM LOOP
      </div>
      <div className="orbit-stage">
        <div className="orbit-assembly">
          <div className="orbit-ring ring-one" />
          <div className="orbit-ring ring-two" />
          <div className="orbit-ring ring-three" />
          <div className="orbit-ring ring-four" />
          <span className="orbit-satellite satellite-one" />
          <span className="orbit-satellite satellite-two" />
        </div>
        <span className="orbit-center">
          108<span>always becoming</span>
        </span>
      </div>
      <div className="art-label label-idea">
        <span /> An idea.
      </div>
      <div className="art-label label-life">
        <span /> Coming to life.
      </div>
      <div className="art-coordinate coordinate-bottom">
        <span className="crosshair">+</span> STRATEGY × DESIGN × TECHNOLOGY{" "}
        <span className="crosshair">+</span>
      </div>
    </div>
  );
}

export function ProfessionalScene({
  kind,
}: {
  kind: "architect" | "educator";
}) {
  const panel = useRef<HTMLDivElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const [replay, setReplay] = useState(0);
  const { paused, reduced: reduce } = useStudioMotion();
  const inView = useInView(panel, { amount: 0.4 });
  const svg = kind === "architect" ? architectureSvg : physicsSvg;
  useEffect(() => {
    if (!art.current) return;
    art.current.innerHTML = svg;
    const render =
      kind === "architect"
        ? createArchitectScene(art.current)
        : createEducatorScene(art.current);
    const duration = kind === "architect" ? 10 : 6.29;
    if (reduce) {
      render(kind === "architect" ? 8 : 6.29);
      return;
    }
    render(elapsed.current);
    if (paused || !inView) return;
    let frame: number;
    let previous: number | undefined;
    const tick = (now: number) => {
      if (previous !== undefined)
        elapsed.current = Math.min(
          duration,
          elapsed.current + (now - previous) / 1000,
        );
      previous = now;
      render(elapsed.current);
      if (elapsed.current < duration) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [kind, svg, paused, reduce, inView, replay]);
  return (
    <div ref={panel} className={`professional-scene scene-${kind}`}>
      <div className="scene-topline">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>
          {kind === "architect"
            ? "THE ARCHITECT’S IDEA"
            : "THE EDUCATOR’S IDEA"}
        </span>
        <span className="concept-label">CONCEPT</span>
      </div>
      <div
        className="scene-art"
        ref={art}
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <div className="scene-bottomline">
        <span>
          {kind === "architect"
            ? "A point. A plan. A place to belong."
            : "An idea you can see. A lesson you can feel."}
        </span>
        <button
          disabled={paused || !!reduce}
          onClick={() => {
            elapsed.current = 0;
            setReplay((value) => value + 1);
          }}
          aria-label={`Replay ${kind} animation`}
        >
          <RotateCcw size={14} />
          Replay
        </button>
      </div>
    </div>
  );
}

const FLOW = [
  {
    title: "A new enquiry arrives",
    detail: "Website form → your query system",
    icon: Mail,
  },
  {
    title: "The details find their place",
    detail: "Contact organised for your team",
    icon: Layers3,
  },
  {
    title: "The right person is notified",
    detail: "Your team reviews what the customer needs",
    icon: Command,
  },
  {
    title: "A thoughtful reply goes out",
    detail: "An agreed welcome, without the wait",
    icon: Send,
  },
];

export function AutomationDemo() {
  const { paused, reduced: reduce } = useStudioMotion();
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const inView = useInView(panel, { amount: 0.3 });
  const done = step === FLOW.length;
  useEffect(() => {
    if (paused || !inView || (!running && reduce)) return;
    const timer = setTimeout(
      () => {
        if (!running) {
          setStep(0);
          setRunning(true);
        } else if (step >= FLOW.length - 1) {
          setStep(FLOW.length);
          setRunning(false);
        } else setStep(step + 1);
      },
      !running ? (done ? 2600 : 600) : reduce ? 150 : 1100,
    );
    return () => clearTimeout(timer);
  }, [running, paused, step, reduce, inView, done]);
  const start = () => {
    setStep(0);
    setRunning(true);
  };
  return (
    <div className="automation-demo" ref={panel}>
      <div className="workflow-top">
        <span>
          <span
            className={`status-dot ${running && !paused ? "is-live" : ""}`}
          />
          {running
            ? paused
              ? "Workflow paused"
              : "Workflow in motion"
            : done
              ? "A little time, given back"
              : "Your next enquiry, on autopilot"}
        </span>
        <Workflow size={18} />
      </div>
      <ol className="workflow-steps">
        {FLOW.map(({ title, detail, icon: Icon }, index) => {
          const complete = step > index;
          const active = step === index;
          return (
            <li
              key={title}
              className={`${complete ? "is-complete" : ""} ${active ? "is-active" : ""}`}
            >
              <span className="flow-line" aria-hidden="true" />
              <span className="flow-icon">
                {complete ? <Check size={18} /> : <Icon size={18} />}
              </span>
              <div>
                <h4>{title}</h4>
                <p>{detail}</p>
              </div>
              <span className="flow-state">
                {complete
                  ? "Done"
                  : active
                    ? paused
                      ? "Paused"
                      : "Running"
                    : `0${index + 1}`}
              </span>
            </li>
          );
        })}
      </ol>
      <div className="workflow-bottom">
        <span role="status">
          {done
            ? "One enquiry. Four connected steps."
            : "A sample flow. Real possibilities."}
        </span>
        <button
          className="run-workflow"
          onClick={start}
          disabled={running || paused}
        >
          {done ? (
            <RotateCcw size={14} />
          ) : (
            <Play size={13} fill="currentColor" />
          )}
          {running ? "In progress" : done ? "Run again" : "Run the flow"}
        </button>
      </div>
      <p className="demo-caption">
        {reduce
          ? "Run this sample when you’re ready. "
          : "Loops automatically. Pause motion to stop. "}
        No messages or data are sent.
      </p>
    </div>
  );
}

export function SelectedWork() {
  const [projects, setProjects] = useState<EcosystemProject[]>([]);
  useEffect(() => {
    let cancelled = false;
    supabase
      .from("ecosystem_projects")
      .select("*")
      .eq("username", process.env.NEXT_PUBLIC_OWNER_USERNAME ?? "mvsingh")
      .eq("is_public", true)
      .order("ord")
      .limit(4)
      .then(({ data }) => {
        if (!cancelled) setProjects((data as EcosystemProject[]) ?? []);
      });
    return () => {
      cancelled = true;
    };
  }, []);
  if (!projects.length) return null;
  return (
    <section id="work" className="work-section section-wrap">
      <div className="section-heading">
        <span className="eyebrow">OUT IN THE WORLD</span>
        <div className="heading-row">
          <h2>
            Ideas, <em>made real.</em>
          </h2>
          <p>Selected projects from our studio.</p>
        </div>
      </div>
      <div className="work-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <div className="project-top">
              <span className="eyebrow">{project.status}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description || project.tagline}</p>
            {(project.live_url || project.code_url) && (
              <a
                className="quiet-link"
                href={project.live_url || project.code_url!}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore project <ArrowUpRight size={17} />
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function PackageContact() {
  const [selected, setSelected] = useState<PackageName | "">("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const { identity } = useIdentity();
  const select = useRef<HTMLSelectElement>(null);
  function choose(name: PackageName) {
    setSelected(name);
    requestAnimationFrame(() => {
      select.current?.focus({ preventScroll: true });
    });
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website_url")) return;
    setSending(true);
    setMessage("");
    try {
      const { error } = await supabase
        .from("contact_submissions")
        .insert({
          name: String(data.get("name")).trim(),
          email: String(data.get("email")).trim(),
          project_role: String(data.get("business_type") || "").trim() || null,
          message: `${selected ? `Package interest: ${selected}\n\n` : ""}${String(data.get("message")).trim()}`,
          source: "studio",
        });
      if (error) throw error;
      setMessage(
        "Your story is in good hands. Thanks for reaching out—we’ll be in touch soon.",
      );
      form.reset();
      setSelected("");
    } catch {
      setMessage(`Your message couldn’t be sent. Please email us at ${EMAIL}.`);
    } finally {
      setSending(false);
    }
  }
  return (
    <>
      <section
        id="packages"
        className="packages-section section-wrap section-space"
      >
        <div className="section-heading">
          <span className="eyebrow">09 / ROOM TO GROW</span>
          <div className="heading-row">
            <h2>
              A beginning.
              <br />
              <em>And everything after.</em>
            </h2>
            <p>
              Start with what you need. Build towards what’s next. Every tier
              includes the one before it.
            </p>
          </div>
        </div>
        <div className="package-grid">
          {PACKAGES.map((pack, index) => (
            <article
              key={pack.name}
              className={`package-card package-${pack.name.toLowerCase()}`}
            >
              <div className="package-top">
                <span>0{index + 1}</span>
                <span className="package-gem" aria-hidden="true">
                  ◇
                </span>
              </div>
              <h3>{pack.name}</h3>
              <p className="package-label">{pack.label}</p>
              <p className="package-description">{pack.description}</p>
              <p className="package-scope">{pack.scope}</p>
              <ul>
                {pack.includes.map((item) => (
                  <li key={item}>
                    <Check size={14} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a
                className="package-action"
                href="#contact"
                onClick={() => choose(pack.name)}
                aria-label={`Discuss ${pack.name} package`}
              >
                Discuss {pack.name}
                <ArrowUpRight size={17} />
              </a>
            </article>
          ))}
        </div>
        <div className="package-note">
          <p>
            <strong>
              Advanced = SEO + GEO + customer communication/query system.
            </strong>{" "}
            Silver includes basic technical search foundations; Gold adds deeper
            content and discovery work.
          </p>
          <p>
            Every proposal defines the scope, timeline, and price. Ongoing
            content, search reviews, support, hosting, and third-party costs are
            agreed separately.
          </p>
        </div>
      </section>
      <section id="contact" className="contact-section section-wrap">
        <div className="contact-intro">
          <span className="eyebrow">
            <span className="status-dot" /> GOOD WORK DESERVES TO BE SEEN
          </span>
          <h2>
            Tell us
            <br />
            your <em>story.</em>
          </h2>
          <p>
            What makes your work yours? What do you want to put into the world?
            Let’s work out what you need to get there.
          </p>
          <a className="contact-email" href={`mailto:${EMAIL}`}>
            {EMAIL}
            <ArrowUpRight size={18} />
          </a>
          <div className="contact-socials">
            {identity?.instagram_url && (
              <a
                href={identity.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram <ArrowUpRight size={12} />
              </a>
            )}
            {identity?.linkedin_url && (
              <a
                href={identity.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={12} />
              </a>
            )}
            <span>Punjab, India. Open to everywhere.</span>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit} aria-busy={sending}>
          <div className="form-heading">
            <span>LET’S START WITH YOU</span>
            <Sparkles size={18} />
          </div>
          <div className="form-row">
            <label>
              Your name
              <input
                name="name"
                autoComplete="name"
                required
                placeholder="Nice to meet you"
                maxLength={120}
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="you@example.com"
                maxLength={254}
              />
            </label>
          </div>
          <label>
            Your work or business
            <input
              name="business_type"
              placeholder="Your practice, business, or independent project"
              maxLength={200}
            />
          </label>
          <label>
            A package in mind? <span className="optional-label">Optional</span>
            <select
              ref={select}
              name="package"
              value={selected}
              onChange={(event) =>
                setSelected(event.target.value as PackageName | "")
              }
            >
              <option value="">Let’s work it out together</option>
              {PACKAGES.map((pack) => (
                <option value={pack.name} key={pack.name}>
                  {pack.name} — {pack.scope}
                </option>
              ))}
            </select>
          </label>
          <label>
            Your story & what’s next
            <textarea
              name="message"
              required
              rows={4}
              placeholder="What makes your work different, and what would you like to achieve?"
              maxLength={5000}
            />
          </label>
          <label className="form-trap" aria-hidden="true">
            Leave this empty
            <input name="website_url" tabIndex={-1} autoComplete="off" />
          </label>
          <button
            className="button button-primary"
            disabled={sending}
            type="submit"
          >
            {sending ? "Sending your story…" : "Put it in motion"}
            <ArrowUpRight size={18} />
          </button>
          <p className="form-message" role="status">
            {message ||
              "The beginning of a conversation. No commitment needed."}
          </p>
        </form>
      </section>
    </>
  );
}
