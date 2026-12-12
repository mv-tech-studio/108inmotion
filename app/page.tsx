"use client";

import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { motion, MotionConfig, useScroll, useSpring } from "motion/react";
import { ArrowDown, ArrowRight, ArrowUpRight, Mail, Menu, Monitor, Network, Sparkles, Workflow, X } from "lucide-react";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { useIdentity } from "@/context/identity";
import { supabase, type EcosystemProject, type EcosystemService } from "@/lib/supabase";

const OWNER = process.env.NEXT_PUBLIC_OWNER_USERNAME ?? "mvsingh";
const EMAIL = "hello@mvsingh.in";
const TOTAL = 10;
const REVEAL = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
};
const STAGGER = { hidden: {}, visible: { transition: { staggerChildren: 0.1, delayChildren: 0.06 } } };

const NAV = [
  { label: "What we do", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Approach", href: "#approach" },
  { label: "Plans", href: "#plans" },
  { label: "Contact", href: "#contact" },
];

const CHALLENGES = [
  { title: "Hard to find", text: "A weak online presence makes good businesses easy to miss." },
  { title: "Hard to manage", text: "Scattered tools and manual records slow down everyday work." },
  { title: "Hard to grow", text: "Repetitive tasks take time away from customers and new ideas." },
];

const DIGITAL_STEPS = ["Be found", "Build trust", "Organize work", "Automate wisely"];

const CAPABILITIES = [
  { title: "Websites & visibility", text: "A clear digital home that helps the right people find you." },
  { title: "Business systems", text: "Useful tools for customers, content, records, and operations." },
  { title: "Automation & AI", text: "Practical ways to reduce repeat work and support decisions." },
];

const APPROACH = [
  { title: "Understand", text: "We learn how your business works and where time is lost." },
  { title: "Design", text: "We agree on the smallest useful solution and make it easy to use." },
  { title: "Build & improve", text: "We launch, measure what works, and keep refining." },
];

const PLANS = [
  { title: "Foundation", text: "A focused website and a strong digital starting point." },
  { title: "Growth", text: "A more complete brand, content, and discovery experience." },
  { title: "Transformation", text: "Custom systems, automation, and ongoing collaboration." },
];

function Section({ n, id, eyebrow, title, intro, children }: {
  n: number; id?: string; eyebrow: string; title: string; intro?: string; children?: ReactNode;
}) {
  return (
    <motion.section id={id} className={`studio-section section-${n}`} variants={STAGGER} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }}>
      <motion.div className="section-heading" variants={REVEAL}>
        <div className="section-index"><span>{String(n).padStart(2, "0")} / {TOTAL}</span><span>{eyebrow}</span></div>
        <h2>{title}</h2>
        {intro && <p>{intro}</p>}
      </motion.div>
      {children}
    </motion.section>
  );
}

function StudioHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="studio-header">
      <div className="header-inner">
        <a className="studio-logo" href="#top" onClick={() => setOpen(false)}><span className="logo-mark">MV</span><span className="logo-wordmark">Studios<span className="logo-dot">.</span></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
          <ThemeToggle />
        </nav>
        <div className="mobile-actions">
          <ThemeToggle />
          <button className="menu-button" type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {NAV.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}
        </nav>
      )}
    </header>
  );
}

function ContactSection() {
  const [sending, setSending] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const { identity } = useIdentity();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setSubmissionMessage("");
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      const { error } = await supabase.from("contact_submissions").insert({
        name: data.get("name") as string,
        email: data.get("email") as string,
        project_role: (data.get("business_type") as string) || null,
        message: data.get("message") as string,
        source: "studio",
      });
      if (error) throw error;
      setSubmissionMessage("Message sent. We'll be in touch soon.");
      form.reset();
    } catch {
      setSubmissionMessage(`Could not send your message. Please email us at ${EMAIL}.`);
    } finally {
      setSending(false);
    }
  }

  return (
    <Section n={10} id="contact" eyebrow="Let's talk" title="Tell us what you want to improve."
      intro="A quick note is enough. We'll help you find the right starting point.">
      <div className="contact-grid">
        <div className="contact-details">
          <span className="small-label">Reach us directly</span>
          <a className="contact-email" href={`mailto:${EMAIL}`}><Mail size={22} />{EMAIL}<ArrowUpRight size={19} /></a>
          <p>Based in Punjab. Working with businesses and professionals across India and beyond.</p>
          <div className="social-links">
            {identity?.linkedin_url && <a href={identity.linkedin_url} target="_blank" rel="noopener noreferrer">LinkedIn <ArrowUpRight size={14} /></a>}
            {identity?.github_url && <a href={identity.github_url} target="_blank" rel="noopener noreferrer">GitHub <ArrowUpRight size={14} /></a>}
            {identity?.instagram_url && <a href={identity.instagram_url} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={14} /></a>}
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-row">
            <label>Name<input name="name" autoComplete="name" required placeholder="Your name" /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required placeholder="you@business.com" /></label>
          </div>
          <label>Business or project<input name="business_type" placeholder="What do you do?" /></label>
          <label>What can we help with?<textarea name="message" required rows={4} placeholder="Tell us a little about your challenge" /></label>
          <button className="button button-primary" disabled={sending} type="submit">{sending ? "Sending…" : "Send message"} <ArrowRight size={17} /></button>
          {submissionMessage && <p className="form-message" role="status">{submissionMessage}</p>}
        </form>
      </div>
    </Section>
  );
}

export default function StudioPage() {
  const [services, setServices] = useState<EcosystemService[]>([]);
  const [projects, setProjects] = useState<EcosystemProject[]>([]);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  useEffect(() => {
    Promise.all([
      supabase.from("ecosystem_services").select("*").eq("username", OWNER).eq("is_public", true).order("ord"),
      supabase.from("ecosystem_projects").select("*").eq("username", OWNER).eq("is_public", true).order("ord"),
    ]).then(([serviceResult, projectResult]) => {
      setServices((serviceResult.data as EcosystemService[]) ?? []);
      setProjects((projectResult.data as EcosystemProject[]) ?? []);
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
    <div className="studio-site">
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <StudioHeader />
      <main>
        <section id="top" className="studio-hero">
          <div className="hero-image-layer" aria-hidden="true" />
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <motion.div variants={STAGGER} initial="hidden" animate="visible">
            <motion.span className="hero-eyebrow" variants={REVEAL}><span className="live-dot" /> Independent digital studio · Punjab, India</motion.span>
            <motion.h1 variants={REVEAL}>Ideas into <em>working</em> systems.</motion.h1>
            <motion.p variants={REVEAL}>MV Studios designs websites, custom software, and automation that help ambitious businesses move forward.</motion.p>
            <motion.div className="hero-actions" variants={REVEAL}>
              <a className="button button-primary" href="#contact">Start a conversation <ArrowRight size={18} /></a>
              <a className="button button-secondary" href="#work">See our work <ArrowUpRight size={18} /></a>
            </motion.div>
            </motion.div>
          </div>
          <div className="hero-bottom"><span>Thoughtful design. Useful technology.</span><a href="#story" aria-label="Scroll to our story">Scroll to explore <ArrowDown size={15} /></a></div>
        </section>

        <div className="studio-content" id="story">
          <Section n={1} eyebrow="Our perspective" title="Built around the people behind the business."
            intro="Local knowledge, trust, and relationships are strengths. Your digital presence should make them easier to see, not replace them.">
            <motion.div className="heritage-layout" variants={REVEAL}>
              <div className="heritage-image"><span>From local roots<br />to broader reach.</span></div>
              <div className="heritage-note"><span className="oversized-quote" aria-hidden="true">“</span><blockquote>Good technology should feel like a natural extension of the way you work.</blockquote><div className="fine-rule" /><p>We bring that belief into every website, workflow, and product we build.</p><span className="handwritten">People first. Always.</span></div>
            </motion.div>
          </Section>

          <Section n={2} eyebrow="The challenge" title="Great work deserves better systems."
            intro="A business can have loyal customers and a strong reputation while its tools quietly hold it back.">
            <div className="challenge-list">{CHALLENGES.map((item, i) => <motion.article className="challenge-row" key={item.title} variants={REVEAL}><span className="challenge-number">0{i + 1}</span><h3>{item.title}</h3><p>{item.text}</p><ArrowUpRight size={20} aria-hidden="true" /></motion.article>)}</div>
          </Section>

          <Section n={3} eyebrow="The shift" title="The customer journey is changing."
            intro="People discover, compare, contact, and buy across digital channels. Each step should lead naturally to the next.">
            <motion.div className="journey" variants={REVEAL}><div className="journey-line" aria-hidden="true" />{DIGITAL_STEPS.map((step, i) => <div className="journey-step" key={step}><span className="journey-dot">0{i + 1}</span><strong>{step}</strong></div>)}</motion.div>
          </Section>

          <Section n={4} eyebrow="The transformation" title="One connected foundation."
            intro="A website, clear information, organized workflows, and thoughtful automation work best when designed together.">
            <motion.div className="system-canvas" variants={REVEAL}><div className="system-orbit orbit-one" /><div className="system-orbit orbit-two" /><div className="system-core"><span>MV</span><strong>Your business</strong></div><div className="system-node node-web"><Monitor size={20} /><span>Digital presence</span></div><div className="system-node node-work"><Workflow size={20} /><span>Better workflows</span></div><div className="system-node node-ai"><Sparkles size={20} /><span>Useful automation</span></div><div className="system-node node-data"><Network size={20} /><span>Connected data</span></div></motion.div>
          </Section>

          <Section n={5} eyebrow="The future" title="Ready for what comes next."
            intro="AI and new tools are useful when they solve a real problem. We build the digital foundation first, then add what genuinely helps.">
            <motion.div className="future-panel" variants={REVEAL}><span className="future-star" aria-hidden="true">✳</span><span className="small-label">Our point of view</span><p>Progress should make your business <em>more capable,</em> not more complicated.</p><a href="#services">Explore what we build <ArrowUpRight size={17} /></a></motion.div>
          </Section>

          <Section n={6} id="services" eyebrow="What we do" title="The right tools for the job."
            intro="Start with what your business needs now. Build on it as you grow.">
            <div className="card-grid three service-grid">{(services.length ? services.slice(0, 3).map(s => ({ title: s.title, text: s.summary })) : CAPABILITIES).map((item, i) => (
              <motion.article className="studio-card service-card" key={item.title} variants={REVEAL} whileHover={{ y: -8 }}><span className="service-card-top"><span className="service-icon">{i === 0 ? <Monitor size={23} /> : i === 1 ? <Network size={23} /> : <Sparkles size={23} />}</span><span className="card-number">0{i + 1} / 03</span></span><h3>{item.title}</h3><p>{item.text}</p><span className="service-arrow"><ArrowUpRight size={18} /></span></motion.article>
            ))}</div>
          </Section>

          <Section n={7} id="work" eyebrow="Selected work" title="Made to be used."
            intro="A few of the projects and products we have built.">
            {projects.length ? <div className="card-grid work-grid">{projects.slice(0, 4).map((project, i) => (
              <motion.article className="studio-card project-card" key={project.id} variants={REVEAL} whileHover={{ y: -6 }}>
                <div className="project-top"><span className="small-label">{project.status}</span><span className="project-index">0{i + 1}</span></div>
                <h3>{project.title}</h3>
                <p>{project.tagline || project.description}</p>
                {Array.isArray(project.stack_tags) && project.stack_tags.length > 0 && <div className="tag-list">{project.stack_tags.slice(0, 4).map(tag => <span key={tag}>{tag}</span>)}</div>}
                {(project.live_url || project.code_url) && <a className="text-link" href={project.live_url || project.code_url || "#work"} target="_blank" rel="noopener noreferrer">Explore project <ArrowUpRight size={16} /></a>}
              </motion.article>
            ))}</div> : <motion.div className="feature-panel" variants={REVEAL}><strong>New work is on its way.</strong><span>Have a project in mind? Let’s talk about it.</span></motion.div>}
          </Section>

          <Section n={8} id="approach" eyebrow="Our approach" title="Understand. Build. Improve."
            intro="A clear process keeps the work focused on outcomes, not on a long list of features.">
            <div className="approach-list">{APPROACH.map((item, i) => <motion.article className="approach-step" key={item.title} variants={REVEAL}><span className="approach-index">0{i + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className="approach-line" aria-hidden="true" /></motion.article>)}</div>
          </Section>

          {/* Original section 09, StudioExperience, is intentionally commented out. */}
          {/* Original section 10, StudioCultureTech, is intentionally commented out. */}

          <Section n={9} id="plans" eyebrow="Ways to work together" title="Choose a starting point."
            intro="Each project is scoped around the result you need. These options make the first conversation easier.">
            <div className="card-grid three plan-grid">{PLANS.map((plan, i) => <motion.article className={`studio-card plan-card ${i === 1 ? "plan-featured" : ""}`} key={plan.title} variants={REVEAL} whileHover={{ y: -7 }}><span className="card-number">0{i + 1} / 03</span>{i === 1 && <span className="plan-badge">Most popular</span>}<h3>{plan.title}</h3><p>{plan.text}</p><a className="text-link" href="#contact">Discuss this option <ArrowUpRight size={16} /></a></motion.article>)}</div>
          </Section>

          {/* Original section 12, StudioProducts, is intentionally commented out. */}
          <ContactSection />
        </div>
      </main>
      <footer className="studio-footer"><span className="footer-brand">MV Studios<span>.</span></span><span>© {new Date().getFullYear()} MV Studios</span><a href="#top">Back to top ↑</a></footer>
    </div>
    </MotionConfig>
  );
}
