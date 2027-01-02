"use client";

import { StudioNumerals, StudioSpark } from "./studio-wordmark";
import { StudioLink } from "./studio-link";
import { jumpToStudioAnchor, useActiveStudioSection } from "./studio-navigation";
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
import type { EcosystemProject } from "@/lib/supabase";
import { NAV, PACKAGES, type PackageName } from "@/lib/studio-content";
import { sceneSvg as architectureSvg } from "./architect-svg";
import { sceneSvg as physicsSvg } from "./educator-svg";
import { createArchitectScene, createEducatorScene } from "./scene-renderers";

import { MotionDirector } from "./motion-director";
import { MetallicPackages } from "./metallic-packages";
import type { PackageCurrency } from "@/lib/package-pricing";
import { ENQUIRY_STARTERS, addEnquiryStarter } from "@/lib/contact-enquiries";
import { WebsiteContactLinks } from "@/components/site-control/contact-links";
import { CampaignLayer } from "@/components/site-control/campaign-layer";
import { useSiteControl } from "@/context/site-control";
import { PACKAGE_ESTIMATES } from "@/lib/studio-content";
import { contactForSite, effectivePublication, salePrice } from "@/lib/site-control/core";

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
      <div className={`studio-site${paused ? " motion-paused" : ""}`} data-appearance={paused || reduced ? "static" : "dynamic"}>
        <MotionDirector paused={paused} reduced={reduced} />
        <CampaignLayer paused={paused} reduced={reduced} />
        {children}
      </div>
    </MotionContext.Provider>
  );
}

export function MotionToggle() {
  const { paused, reduced, toggle } = useStudioMotion();
  if (reduced) return <span className="motion-toggle motion-still-label">Still version · reduced motion</span>;
  const changeVersion = () => {
    const journey = document.querySelector<HTMLElement>(".hero-journey");
    const signal = journey?.querySelector<HTMLElement>(".hero-next-scene");
    const wasSignal = paused ? !!signal && signal.getBoundingClientRect().top < innerHeight * .6 : journey?.dataset.scene === "signal";
    toggle();
    requestAnimationFrame(() => {
      if (!journey) return;
      const offset = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 90;
      const top = scrollY + journey.getBoundingClientRect().top;
      const stage = journey.querySelector<HTMLElement>(".hero-journey-sticky");
      const destination = paused
        ? top + (wasSignal ? Math.max(0, journey.offsetHeight - (stage?.offsetHeight ?? innerHeight)) * .98 : 0)
        : wasSignal && signal ? scrollY + signal.getBoundingClientRect().top - offset : top;
      scrollTo({top: destination, behavior: "instant"});
    });
  };
  return (
    <button className="motion-toggle" aria-pressed={paused} onClick={changeVersion}>
      {paused ? <Play size={14} /> : <Pause size={14} />}
      {paused ? "Play animated version" : "View still version"}
    </button>
  );
}

export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark-number">
        <span className="sr-only">108</span><StudioNumerals />
        <span className="wordmark-spark" aria-hidden="true"><StudioSpark /></span>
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
  const activeSection = useActiveStudioSection();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const navigation = useRef<HTMLDialogElement>(null);
  const navigationDestination = useRef<string | null>(null);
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
    const dialog = navigation.current;
    if (!dialog) return;
    if (!open) { if (dialog.open) dialog.close(); return; }
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const breakpoint = matchMedia("(min-width: 1201px)");
    const resize = () => { if (breakpoint.matches) setOpen(false); };
    breakpoint.addEventListener("change", resize);
    return () => {
      document.body.style.overflow = previousOverflow;
      breakpoint.removeEventListener("change", resize);
      dialog.close();
    };
  }, [open]);
  return (
    <header className="site-header">
      <div className="header-inner" ref={header} onFocusCapture={() => splashAnimations.current.forEach(animation => animation.finish())}>
        <span className="header-splash" aria-hidden="true" />
        <StudioLink
          href="#top"
          className="brand-link"
          aria-label="108 in motion home"
          onClick={() => setOpen(false)}
        >
          <Wordmark />
        </StudioLink>
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV.map((link) => (
            <StudioLink key={link.href} href={link.href} aria-label={link.label} aria-current={activeSection === link.id ? "location" : undefined}>
              {link.shortLabel}
            </StudioLink>
          ))}
        </nav>
        <StudioLink
          className="header-contact"
          aria-current={activeSection === "contact" ? "location" : undefined}
          href="#contact"
          onClick={() => setOpen(false)}
        >
          Tell us your story <ArrowUpRight size={16} />
        </StudioLink>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          <span className="menu-button-label">Menu</span><Menu size={20} aria-hidden="true" />
        </button>
      </div>
      <dialog ref={navigation} className="studio-navigation-dialog" aria-label="Explore the studio" onKeyDown={event => {
        if(event.key !== "Tab") return;
        const links = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),[tabindex="0"]')).filter(element => element.getClientRects().length);
        if (!links.length) return;
        const current = links.indexOf(event.currentTarget.ownerDocument.activeElement as HTMLElement);
        event.preventDefault();
        links[(current + (event.shiftKey ? -1 : 1) + links.length) % links.length]?.focus();
      }} onCancel={() => setOpen(false)} onClose={() => {setOpen(false); const destination = navigationDestination.current; navigationDestination.current = null; if(destination) jumpToStudioAnchor(destination, true, true); else toggle.current?.focus({preventScroll: true});}}>
        <div className="navigation-screen-top">
          <StudioLink href="#top" aria-label="108 in motion home" onClick={event => {event.preventDefault();navigationDestination.current="#top";setOpen(false);}}><Wordmark /></StudioLink>
          <button className="navigation-screen-close" onClick={() => setOpen(false)} aria-label="Close navigation"><span>Close</span><X size={20} aria-hidden="true" /></button>
        </div>
        <div className="navigation-screen-body">
          <div className="navigation-screen-note"><span className="eyebrow">A WORLD IN MOTION</span><p>Find your<br /><em>next beginning.</em></p><span className="navigation-watermark" aria-hidden="true">108✳</span></div>
          <nav id="mobile-navigation" className="mobile-nav navigation-screen-links" aria-label="Mobile navigation">
            {NAV.map(link => <StudioLink key={link.href} href={link.href} aria-current={activeSection === link.id ? "location" : undefined} onClick={event => {event.preventDefault();navigationDestination.current=link.href;setOpen(false);}}>
              <span className="mobile-nav-label"><span className="nav-section-number" aria-hidden="true">{link.number}</span><span>{link.label}</span></span><ArrowUpRight size={24} aria-hidden="true" />
            </StudioLink>)}
          </nav>
        </div>
        <div className="navigation-screen-footer"><WebsiteContactLinks variant="menu" /><span>PUNJAB, INDIA<br />OPEN TO EVERYWHERE</span></div>
      </dialog>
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
    import("@/lib/supabase").then(({ supabase }) => supabase
      .from("ecosystem_projects")
      .select("*")
      .eq("username", process.env.NEXT_PUBLIC_OWNER_USERNAME ?? "mvsingh")
      .eq("is_public", true)
      .order("ord")
      .limit(4))
      .then(({ data }) => {
        if (!cancelled) setProjects((data as EcosystemProject[]) ?? []);
      }).catch(() => { /* This optional gallery must not block the page. */ });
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
              <StudioLink
                className="quiet-link"
                href={project.live_url || project.code_url!}
                target="_blank"
                rel="noopener noreferrer"
              >
                Explore project <ArrowUpRight size={17} />
              </StudioLink>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function PackageContact({ children }: { children?: ReactNode }) {
  const { publication, preview } = useSiteControl();
  const { paused, reduced } = useStudioMotion();
  const [currency, setCurrency] = useState<PackageCurrency>("INR");
  const [selected, setSelected] = useState<PackageName | "">("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState("");
  const [starter, setStarter] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "success" | "error">("idle");
  const submitting = useRef(false);
  const { identity } = useIdentity();
  const select = useRef<HTMLSelectElement>(null);
  function applyStarter(example: (typeof ENQUIRY_STARTERS)[number]) {
    const next = addEnquiryStarter(draft, example.message);
    if (next.length > 5000) {
      setFormStatus("error");
      setMessage("Your message is nearly full. Shorten it before adding another example.");
      return;
    }
    setDraft(next);
    setStarter(example.id);
    setMessage("Example added below. Make it yours before sending.");
    setFormStatus("idle");
  }
  function choose(name: PackageName) {
    setSelected(name);
    requestAnimationFrame(() => {
      select.current?.focus({ preventScroll: true });
    });
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (preview) {
      setFormStatus("idle");
      setMessage("This is a private preview. No enquiry will be sent.");
      return;
    }
    if (submitting.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get("website_url")) return;
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const enquiryText = String(data.get("message") || "").trim();
    if (!name || !email || !enquiryText) {
      setFormStatus("error");
      setMessage("Please add your name, email, and a little about what you need.");
      return;
    }
    submitting.current = true;
    setSending(true);
    setMessage("");
    setFormStatus("idle");
    try {
      const { supabase } = await import("@/lib/supabase");
      const activeCampaign = effectivePublication(publication).campaign;
      const percent = selected ? activeCampaign?.discounts[selected] ?? 0 : 0;
      const price = selected ? salePrice(publication.prices[selected] ?? PACKAGE_ESTIMATES[selected], percent) : null;
      const offer = selected && percent && activeCampaign && price
        ? `Event: ${activeCampaign.title} (${activeCampaign.id})\nDiscount: ${percent}%\nBase INR estimate after discount: ${price.min}–${price.max}\n` : "";
      const { error } = await supabase
        .from("contact_submissions")
        .insert({
          name,
          email,
          project_role: String(data.get("business_type") || "").trim() || null,
          message: `${selected ? `Package interest: ${selected}\nPricing currency: ${currency} (${currency === "INR" ? "India" : "International"} estimates)\n${offer}\n` : ""}${enquiryText}`,
          source: "studio",
        });
      if (error) throw error;
      setFormStatus("success");
      setMessage(
        "Your story is in good hands. Thanks for reaching out—we’ll be in touch soon.",
      );
      form.reset();
      setSelected("");
      setDraft("");
      setStarter("");
    } catch {
      setFormStatus("error");
      const email = contactForSite(publication).emails[0]?.value;
      setMessage(email ? `Your message couldn’t be sent. Please email us at ${email}.` : "Your message couldn’t be sent. Please try again.");
    } finally {
      submitting.current = false;
      setSending(false);
    }
  }
  return (
    <>
      <div id="pricing" data-studio-section="pricing">
      <section
        id="packages"
        className="packages-section section-wrap section-space"
      >
        <div className="section-heading">
          <span className="eyebrow">07 / ROOM TO GROW</span>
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
        <MetallicPackages onChoose={choose} motionOff={paused || reduced} currency={currency} onCurrencyChange={setCurrency} />
        <div className="package-note">
          <p>
            <strong>
              Advanced includes SEO, GEO, and enquiry management.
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
      </div>
      <div id="contact" data-studio-section="contact">
      <section id="contact-form" className="contact-section contact-guided section-wrap" aria-labelledby="contact-title">
        <div className="contact-intro">
          <span className="eyebrow">
            <span className="status-dot" /> GOOD WORK DESERVES TO BE SEEN
          </span>
          <h2 id="contact-title">
            Tell us
            <br />
            your <em>story.</em>
          </h2>
          <p>
            A first website. A better way to work. An idea you’re still figuring
            out. Tell us where you are, and we’ll find a starting point together.
          </p>
          <div className="enquiry-starters" aria-labelledby="enquiry-starters-title">
            <span className="eyebrow">A LITTLE HELP GETTING STARTED</span>
            <h3 id="enquiry-starters-title">What’s on your mind?</h3>
            <p>Choose an example to add it to your message. You can edit every word.</p>
            <div className="enquiry-starter-grid">
              {ENQUIRY_STARTERS.map(example => (
                <button key={example.id} type="button" disabled={sending} aria-pressed={starter === example.id} aria-controls="enquiry-message" onClick={() => applyStarter(example)}>
                  <span>{example.label}<ArrowUpRight size={14} aria-hidden="true" /></span>
                  <small>{example.question}</small>
                </button>
              ))}
            </div>
            <p className="enquiry-starter-feedback" role="status">
              {starter && <>Example added. <a href="#enquiry-message">Edit your message below <ArrowUpRight size={12} aria-hidden="true" /></a></>}
            </p>
          </div>
          <WebsiteContactLinks />
          <div className="contact-socials">
            {identity?.instagram_url && (
              <StudioLink
                href={identity.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram <ArrowUpRight size={12} />
              </StudioLink>
            )}
            {identity?.linkedin_url && (
              <StudioLink
                href={identity.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={12} />
              </StudioLink>
            )}
            <span>Punjab, India. Open to everywhere.</span>
          </div>
        </div>
        <form className="contact-form enquiry-form" onSubmit={submit} aria-busy={sending} aria-labelledby="enquiry-form-title">
          <input type="hidden" name="pricing_currency" value={currency} />
          <div className="form-heading">
            <div><span>THE NEXT CHAPTER</span><h3 id="enquiry-form-title">A little about you.<br /><em>A little about what’s next.</em></h3></div>
            <Sparkles size={18} />
          </div>
          <p className="enquiry-form-intro">No perfect brief needed. Your name, an email, and an idea are enough to begin.</p>
          <fieldset disabled={sending} className="enquiry-fields">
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
            <span>Your work or business <span className="optional-label">Optional</span></span>
            <input
              name="business_type"
              placeholder="Your practice, business, or independent project"
              maxLength={200}
            />
          </label>
          <label>
            <span>A package in mind? <span className="optional-label">Optional</span></span>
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
            <span>Your story & what’s next</span>
            <textarea
              id="enquiry-message"
              name="message"
              required
              rows={7}
              value={draft}
              onChange={event => { setDraft(event.target.value); setStarter(""); }}
              aria-describedby="enquiry-message-help"
              placeholder="Tell us about your work, what you’d like to change, or the idea you want to explore…"
              maxLength={5000}
            />
            <span id="enquiry-message-help" className="enquiry-field-help">If you know them, add your current website, goals, or ideal timing. It’s fine if you don’t.</span>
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
            {sending ? "Sending your enquiry…" : "Let’s start a conversation"}
            <ArrowUpRight size={18} />
          </button>
          </fieldset>
          <p className="enquiry-privacy">We’ll use your details to respond to this enquiry.</p>
          <p className={`form-message enquiry-status enquiry-status-${formStatus}`} role={formStatus === "error" ? "alert" : "status"}>
            {message ||
              "The beginning of a conversation. No commitment needed."}
          </p>
        </form>
      </section>
      {children}
      </div>
    </>
  );
}
