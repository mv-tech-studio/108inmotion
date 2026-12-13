"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, MotionConfig, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import { ArrowDown, ArrowUpRight, Check, Code2, Command, Layers3, Mail, Menu, MoveUpRight, Pause, Play, RotateCcw, Send, Sparkles, Workflow, X } from "lucide-react";
import { useIdentity } from "@/context/identity";
import { supabase, type EcosystemProject } from "@/lib/supabase";

const OWNER = process.env.NEXT_PUBLIC_OWNER_USERNAME ?? "mvsingh";
const EMAIL = "hello@mvsingh.in";
const EASE = [0.16, 1, 0.3, 1] as const;
const NAV = [{ label: "What we do", href: "#services" }, { label: "In motion", href: "#playground" }, { label: "The process", href: "#process" }];
const SERVICES = [
  { title: "Websites with a story.", text: "A digital experience with a beginning, a feeling, and a reason to keep exploring. Built to turn curiosity into connection.", tags: ["Strategy & design", "Web development", "Search & discovery"] },
  { title: "Less busywork. More flow.", text: "Connect the tools you already use. Let the repetitive work run quietly in the background, so your people can do what they do best.", tags: ["Workflow automation", "AI integration", "Connected tools"] },
  { title: "Ideas made useful.", text: "From the first prototype to a product people use every day. Thoughtful software that makes complex things feel simple.", tags: ["Custom software", "Business systems", "Digital products"] },
];
const CHAPTERS = [
  { label: "The spark", heading: "Find your wild.", description: "Some stories begin where the road ends." },
  { label: "The journey", heading: "Take the long way.", description: "Follow the light. Leave the ordinary behind." },
  { label: "The connection", heading: "Make it your story.", description: "Your next chapter is waiting out there." },
];
const FLOW = [
  { title: "A new enquiry arrives", detail: "Website form → your workflow", icon: Mail },
  { title: "The details find their place", detail: "Contact organised in your CRM", icon: Layers3 },
  { title: "The right person is notified", detail: "Project brief → your team", icon: Command },
  { title: "A thoughtful reply goes out", detail: "A warm welcome, without the wait", icon: Send },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.8, ease: EASE, delay }}>{children}</motion.div>;
}

function Wordmark() {
  return <span className="wordmark"><span className="wordmark-number">108<span className="wordmark-spark" aria-hidden="true">✳</span></span><span className="wordmark-name">in<br />motion</span></span>;
}

function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="site-header">
      <div className="header-inner">
        <a href="#top" className="brand-link" aria-label="108 in motion home" onClick={() => setOpen(false)}><Wordmark /></a>
        <nav className="desktop-nav" aria-label="Main navigation">{NAV.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}</nav>
        <a className="header-contact" href="#contact">Let’s make moves <ArrowUpRight size={16} /></a>
        <button className="menu-toggle" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>{open ? <X size={22} /> : <Menu size={22} />}</button>
      </div>
      <AnimatePresence>{open && <motion.nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
        {[...NAV, { label: "Start a project", href: "#contact" }].map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={18} /></a>)}
      </motion.nav>}</AnimatePresence>
    </header>
  );
}

function KineticMark() {
  return (
    <div className="kinetic-art" aria-hidden="true">
      <div className="art-coordinate coordinate-top">FIG. 108 — THE MOMENTUM LOOP</div>
      <div className="orbit-stage"><div className="orbit-assembly">
        <div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-ring ring-three" /><div className="orbit-ring ring-four" />
        <span className="orbit-satellite satellite-one" /><span className="orbit-satellite satellite-two" />
      </div><span className="orbit-center">108<span>always becoming</span></span></div>
      <div className="art-label label-idea"><span /> An idea.</div><div className="art-label label-life"><span /> Coming to life.</div>
      <div className="art-coordinate coordinate-bottom"><span className="crosshair">+</span> STRATEGY × DESIGN × TECHNOLOGY <span className="crosshair">+</span></div>
    </div>
  );
}

function StoryDemo({ paused }: { paused: boolean }) {
  const [chapter, setChapter] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const inView = useInView(panel, { amount: 0.3 });
  const reduce = useReducedMotion();
  useEffect(() => {
    if (paused || reduce || !inView) return;
    const timer = setTimeout(() => setChapter(current => (current + 1) % CHAPTERS.length), 6500);
    return () => clearTimeout(timer);
  }, [paused, reduce, inView, chapter]);
  return (
    <div className="story-demo" ref={panel}>
      <div className="demo-bar"><span className="window-dots" aria-hidden="true"><i /><i /><i /></span><span>A little story, brought to life</span><MoveUpRight size={13} aria-hidden="true" /></div>
      <div className="story-scene" data-chapter={chapter}>
        <div className="scene-grain" aria-hidden="true" /><div className="scene-sun" aria-hidden="true" /><div className="scene-mountain mountain-back" aria-hidden="true" /><div className="scene-mountain mountain-front" aria-hidden="true" />
        <span className="scene-brand">ELSEWHERE<span>GO A LITTLE FURTHER</span></span><span className="scene-edition">A CONCEPT BY 108</span>
        <AnimatePresence mode="wait"><motion.div key={chapter} className="scene-copy" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.45, ease: EASE }}>
          <span>0{chapter + 1} / A DIFFERENT KIND OF ESCAPE</span><h3>{CHAPTERS[chapter].heading}</h3><p>{CHAPTERS[chapter].description}</p>
          <span className="scene-discover">Discover the feeling <ArrowUpRight size={14} /></span>
        </motion.div></AnimatePresence>
        <span className="scene-axis" aria-hidden="true">↘ &nbsp; FOLLOW YOUR CURIOSITY</span>
      </div>
      <div className="chapter-controls" role="group" aria-label="Explore the storytelling demo">{CHAPTERS.map((item, index) => <button key={item.label} aria-label={`Chapter ${index + 1}: ${item.label}`} aria-pressed={chapter === index} onClick={() => setChapter(index)}><span>0{index + 1}</span>{item.label}<i className={chapter === index && !paused && !reduce && inView ? "chapter-timer" : ""} /></button>)}</div>
      <p className="demo-caption">Chapters switch automatically. Choose one to explore, or Pause motion to stop.</p>
    </div>
  );
}

function AutomationDemo({ paused }: { paused: boolean }) {
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const inView = useInView(panel, { amount: 0.3 });
  const reduce = useReducedMotion();
  const done = step === FLOW.length;
  useEffect(() => {
    if (paused || !inView || (!running && reduce)) return;
    const timer = setTimeout(() => {
      if (!running) { setStep(0); setRunning(true); }
      else if (step >= FLOW.length - 1) { setStep(FLOW.length); setRunning(false); }
      else setStep(step + 1);
    }, !running ? done ? 2600 : 600 : reduce ? 150 : 1100);
    return () => clearTimeout(timer);
  }, [running, paused, step, reduce, inView, done]);
  const start = () => { setStep(0); setRunning(true); };
  return (
    <div className="automation-demo" ref={panel}>
      <div className="workflow-top"><span><span className={`status-dot ${running && !paused ? "is-live" : ""}`} />{running ? paused ? "Workflow paused" : "Workflow in motion" : done ? "A little time, given back" : "Your next enquiry, on autopilot"}</span><Workflow size={18} /></div>
      <ol className="workflow-steps">{FLOW.map(({ title, detail, icon: Icon }, index) => {
        const complete = step > index;
        const active = step === index;
        return <li key={title} className={`${complete ? "is-complete" : ""} ${active ? "is-active" : ""}`}><span className="flow-line" aria-hidden="true" /><span className="flow-icon">{complete ? <Check size={18} /> : <Icon size={18} />}</span><div><h4>{title}</h4><p>{detail}</p></div><span className="flow-state">{complete ? "Done" : active ? paused ? "Paused" : "Running" : `0${index + 1}`}</span></li>;
      })}</ol>
      <div className="workflow-bottom"><span role="status">{done ? "One enquiry. Four connected steps." : "A sample flow. Real possibilities."}</span><button className="run-workflow" onClick={start} disabled={running || paused}>{done ? <RotateCcw size={14} /> : <Play size={13} fill="currentColor" />}{running ? "In progress" : done ? "Run again" : "Run the flow"}</button></div>
      <p className="demo-caption">Loops automatically. Pause motion to stop. No messages or data are sent.</p>
    </div>
  );
}

function ContactSection() {
  const [sending, setSending] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const { identity } = useIdentity();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSending(true); setSubmissionMessage("");
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const { error } = await supabase.from("contact_submissions").insert({ name: data.get("name") as string, email: data.get("email") as string, project_role: (data.get("business_type") as string) || null, message: data.get("message") as string, source: "studio" });
      if (error) throw error;
      setSubmissionMessage("It’s in motion. Thanks for your note — we’ll be in touch soon."); form.reset();
    } catch { setSubmissionMessage(`Your message couldn’t be sent. Please email us at ${EMAIL}.`); }
    finally { setSending(false); }
  }
  return (
    <section id="contact" className="contact-section section-wrap">
      <Reveal className="contact-intro"><span className="eyebrow"><span className="status-dot" /> FROM A WHAT-IF TO WHAT’S NEXT</span><h2>Got a spark?<br />Let’s <em>move it.</em></h2><p>A website with a story. A workflow that just works. An idea that won’t leave you alone. We’d love to hear it.</p><a className="contact-email" href={`mailto:${EMAIL}`}>{EMAIL}<ArrowUpRight size={18} /></a><div className="contact-socials">{identity?.instagram_url && <a href={identity.instagram_url} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={12} /></a>}{identity?.linkedin_url && <a href={identity.linkedin_url} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={12} /></a>}<span>Punjab, India. Open to everywhere.</span></div></Reveal>
      <Reveal className="contact-form-wrap" delay={0.15}><form className="contact-form" onSubmit={submit}>
        <div className="form-heading"><span>LET’S START SOMETHING</span><Sparkles size={18} /></div>
        <div className="form-row"><label>Your name<input name="name" autoComplete="name" required placeholder="Nice to meet you" maxLength={120} /></label><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@yourcompany.com" maxLength={254} /></label></div>
        <label>What are you working on?<input name="business_type" placeholder="Your brand, business, or big idea" maxLength={200} /></label>
        <label>A little about your idea<textarea name="message" required rows={3} placeholder="The dream, the challenge, the thing you wish existed…" maxLength={5000} /></label>
        <button className="button button-primary" disabled={sending} type="submit">{sending ? "Sending your spark…" : "Put it in motion"}<ArrowUpRight size={18} /></button><p className="form-message" role="status">{submissionMessage || "Straight to our inbox. The beginning of a conversation."}</p>
      </form></Reveal>
    </section>
  );
}

export default function StudioPage() {
  const [paused, setPaused] = useState(false);
  const [projects, setProjects] = useState<EcosystemProject[]>([]);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  useEffect(() => {
    let cancelled = false;
    supabase.from("ecosystem_projects").select("*").eq("username", OWNER).eq("is_public", true).order("ord")
      .then(({ data }) => { if (!cancelled) setProjects((data as EcosystemProject[]) ?? []); });
    return () => { cancelled = true; };
  }, []);
  return (
    <MotionConfig reducedMotion={paused ? "always" : "user"}>
      <div className={`studio-site ${paused ? "motion-paused" : ""}`}>
        <a className="skip-link" href="#main">Skip to content</a>
        {!reduce && !paused && <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />}
        <Header />
        <main id="main">
          <section id="top" className="hero section-wrap">
            <div className="hero-topline"><span><span className="status-dot" /> INDEPENDENT CREATIVE & TECHNOLOGY STUDIO</span><span>BASED IN INDIA / BUILT FOR EVERYWHERE</span></div>
            <div className="hero-main"><div className="hero-copy"><Reveal><span className="hero-kicker">A little imagination. A lot of possibility.</span><h1>Good ideas<br />deserve<br /><span className="hero-last">a little <em>motion.</em><span className="title-asterisk" aria-hidden="true">✳</span></span></h1></Reveal><Reveal delay={0.15}><p>We build story-driven websites, connected systems, and thoughtful automation. Making your ideas feel alive. And your everyday work flow.</p><div className="hero-actions"><a className="button button-primary" href="#contact">Bring an idea <ArrowUpRight size={18} /></a><a className="quiet-link" href="#playground">See what moves us <ArrowDown size={15} /></a></div></Reveal></div><Reveal className="hero-art-wrap" delay={0.2}><KineticMark /></Reveal></div>
            <div className="hero-bottom"><span>108 in motion<span className="tiny-slash">/</span> From possibility to something real.</span><button className="motion-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? <Play size={12} /> : <Pause size={12} />}{paused ? "Resume motion" : "Pause motion"}</button></div>
          </section>
          <div className="marquee" role="region" aria-label="Storytelling websites, thoughtful automation, digital experiences, ideas brought to life"><div className="marquee-track" aria-hidden="true">{[0, 1].map(copy => <div className="marquee-group" key={copy}><span>STORIES THAT MOVE</span><i>✳</i><span>SYSTEMS THAT FLOW</span><i>✳</i><span>IDEAS THAT LIVE</span><i>✳</i></div>)}</div></div>
          <section id="services" className="services-section section-wrap">
            <Reveal className="section-heading"><span className="eyebrow">01 / WHAT WE PUT INTO THE WORLD</span><div className="heading-row"><h2>Beautiful on the surface.<br /><em>Brilliant underneath.</em></h2><p>We connect the dots between how your brand feels and how your business works.</p></div></Reveal>
            <div className="service-grid">{SERVICES.map((item, index) => <Reveal key={item.title} delay={index * 0.08} className={`service-card service-${index}`}><div className="service-top"><span>0{index + 1}</span>{index === 0 ? <MoveUpRight size={21} /> : index === 1 ? <Workflow size={21} /> : <Code2 size={21} />}</div><div className="service-mini-art" aria-hidden="true">{index === 0 ? <div className="mini-story"><span /><span /><span /></div> : index === 1 ? <div className="mini-flow"><i /><span /><i /><span /><i /></div> : <div className="mini-system">{Array.from({ length: 9 }, (_, i) => <i key={i} />)}</div>}</div><h3>{item.title}</h3><p>{item.text}</p><div className="service-tags">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></Reveal>)}</div>
          </section>
          <section id="playground" className="playground-section section-wrap">
            <Reveal className="section-heading"><span className="eyebrow">02 / LESS EXPLAINING. MORE EXPERIENCING.</span><div className="heading-row"><h2>This is what<br /><em>in motion feels like.</em></h2><p>A small playground for big possibilities.<br />Go on. Try a few things.</p></div></Reveal>
            <div className="playground-grid"><Reveal className="playground-column"><div className="playground-label"><span><span className="status-dot" /> THE EXPERIENCE</span><span>01 / STORYTELLING</span></div><StoryDemo paused={paused} /><h3>Don’t just show up.<br />Take someone somewhere.</h3><p>Scrolls become scenes. Details become discoveries. We create websites that invite people into your world.</p></Reveal><Reveal className="playground-column automation-column" delay={0.15}><div className="playground-label"><span><span className="status-dot" /> THE ENGINE</span><span>02 / AUTOMATION</span></div><AutomationDemo paused={paused} /><h3>While you’re doing your thing,<br />your systems do theirs.</h3><p>One small trigger. A whole chain of useful things. Less copying, chasing, and checking. More room to do meaningful work.</p></Reveal></div>
          </section>
          <section className="manifesto-section"><div className="section-wrap"><Reveal><span className="eyebrow">OUR REASON FOR MOVING</span><p>The best technology doesn’t get in the way.<br />It gives your ideas <em>somewhere to go.</em></p><div className="manifesto-bottom"><span className="manifesto-star" aria-hidden="true">✳</span><span>THOUGHTFUL BY DESIGN.<br />HUMAN AT THE HEART.</span><span>THAT’S THE 108 WAY.</span></div></Reveal></div></section>
          {projects.length > 0 && <section id="work" className="work-section section-wrap"><Reveal className="section-heading"><span className="eyebrow">OUT IN THE WORLD</span><div className="heading-row"><h2>Ideas, <em>made real.</em></h2><p>Selected projects from our studio.</p></div></Reveal><div className="work-grid">{projects.slice(0, 4).map((project, index) => <Reveal className="project-card" key={project.id} delay={index * 0.08}><div className="project-top"><span className="eyebrow">{project.status}</span><span>0{index + 1}</span></div><h3>{project.title}</h3><p>{project.tagline || project.description}</p>{Array.isArray(project.stack_tags) && <div className="service-tags">{project.stack_tags.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>}{(project.live_url || project.code_url) && <a className="quiet-link" href={project.live_url || project.code_url || "#work"} target="_blank" rel="noopener noreferrer">Explore project <ArrowUpRight size={17} /></a>}</Reveal>)}</div></section>}
          <section id="process" className="process-section section-wrap"><Reveal className="section-heading"><span className="eyebrow">03 / FROM THE FIRST HELLO TO THE NEXT BIG THING</span><div className="heading-row"><h2>A clear path.<br /><em>Room for the unexpected.</em></h2><p>Good things happen when curious people build together. Here’s how we get there.</p></div></Reveal><div className="process-list">{[{ title: "Find the spark.", text: "We ask questions, listen closely, and find what matters. Your people, your ambition, and the problem worth solving.", label: "DISCOVER" }, { title: "Give it shape.", text: "Ideas become sketches, stories, and working prototypes. You see the direction early. We work out the details together.", label: "DESIGN" }, { title: "Make it move.", text: "We build, test, and put it into the world. Then keep learning, refining, and finding the next useful step.", label: "BUILD & EVOLVE" }].map((step, index) => <Reveal className="process-row" key={step.title}><span className="process-number">0{index + 1}</span><div><span className="eyebrow">{step.label}</span><h3>{step.title}</h3></div><p>{step.text}</p><ArrowUpRight size={23} aria-hidden="true" /></Reveal>)}</div></section>
          <ContactSection />
        </main>
        <footer className="site-footer section-wrap"><div className="footer-top"><a href="#top" aria-label="108 in motion home"><Wordmark /></a><span>Good ideas don’t stand still.<br />Neither do we.</span><a className="back-top" href="#top">Back to the beginning <ArrowUpRight size={16} /></a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} 108 in motion</span><span>STRATEGY. STORY. SYSTEMS. A LITTLE SOUL.</span><span>Made with intention <span className="footer-star" aria-hidden="true">✳</span></span></div></footer>
      </div>
    </MotionConfig>
  );
}
