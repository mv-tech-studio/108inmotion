"use client";

import { StudioLink } from "./studio-link";
import { useId, useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, Check, Fingerprint, Heart, Lightbulb, MessageCircle, Search, Sparkles } from "lucide-react";
import { useSceneProgress } from "./use-scene-progress";

const prompts = [
  { icon: Fingerprint, title: "What makes your work yours?", text: "Your perspective, your approach, and the details that set you apart.", detail: "We begin with your point of view, so your website feels like a person worth knowing.", word: "PERSPECTIVE" },
  { icon: Heart, title: "What do people value in you?", text: "The care, knowledge, and experience you bring to every interaction.", detail: "We put that value into words your audience recognises and an experience they can feel.", word: "VALUE" },
  { icon: Lightbulb, title: "What can your work show?", text: "Real projects, real insight, and the proof behind your promises.", detail: "Your real examples give the story substance, beyond a list of services.", word: "SUBSTANCE" },
];

export function StoryListening() {
  const root = useSceneProgress<HTMLElement>();
  const [open, setOpen] = useState(0);
  const id = useId();
  return <section id="story" ref={root} className="listening-section section-wrap section-space" aria-label="01 / It begins with you">
    <div className="listening-copy">
      <span className="eyebrow">01 / IT BEGINS WITH YOU</span>
      <h2><span className="listening-title-line"><span>Before we build,</span></span><span className="listening-title-line"><span><em>we listen.</em></span></span></h2>
      <p>There’s a person behind the practice. A reason behind the business. A way of doing things that’s yours alone.</p>
      <p>We hear your story first: how you began, what you believe, and the value you bring beyond a list of services. Then we turn those real points into a website that sounds and feels like you.</p>
      <StudioLink className="quiet-link" href="#services">Explore what we build <ArrowUpRight size={16} /></StudioLink>
      <div className="listening-signature" aria-hidden="true"><span>A THREAD WORTH FOLLOWING</span><svg viewBox="0 0 300 80"><path className="scene-drawn-path" pathLength="1" d="M0 42C40 42 28 10 70 19S91 79 129 41S180 11 206 40S256 65 300 24" /></svg><span>YOUR STORY → GIVEN FORM</span></div>
    </div>
    <div className="listening-notes">
      <svg className="listening-thread" viewBox="0 0 60 700" preserveAspectRatio="none" aria-hidden="true"><path className="thread-ghost" d="M30 0C30 60 10 65 24 110S53 190 30 245S8 310 28 355S51 430 30 490S15 575 30 700" /><path data-motion-path className="scene-drawn-path" pathLength="1" d="M30 0C30 60 10 65 24 110S53 190 30 245S8 310 28 355S51 430 30 490S15 575 30 700" /><circle data-path-marker cx="30" cy="700" r="4" /></svg>
      {prompts.map(({ icon: Icon, title, text, detail, word }, index) => <article className={`listening-note${open === index ? " note-open" : ""}`} key={title} data-scene-item onPointerMove={event => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--note-x", `${event.clientX - rect.left}px`);
        event.currentTarget.style.setProperty("--note-y", `${event.clientY - rect.top}px`);
      }}>
        <div className="note-fold" aria-hidden="true" /><div className="note-topline"><span>0{index + 1} / {word}</span><Icon size={26} strokeWidth={1.1} aria-hidden="true" /></div>
        <h3><button type="button" aria-expanded={open === index} aria-controls={`${id}-note-${index}`} onClick={() => setOpen(current => current === index ? -1 : index)}>{title}<span aria-hidden="true">{open === index ? "−" : "+"}</span></button></h3>
        <p>{text}</p><div className="note-detail" id={`${id}-note-${index}`} hidden={open !== index}><p>{detail}</p></div>
      </article>)}
      <div className="listening-story-output"><svg viewBox="0 0 170 92" aria-hidden="true"><g fill="none"><path className="scene-drawn-path" pathLength="1" d="M5 10C26 10 16 36 40 36M5 45H40M5 80C26 80 16 54 40 54" /><rect className="scene-drawn-path" pathLength="1" x="40" y="7" width="124" height="78" rx="5" /><path className="scene-drawn-path" pathLength="1" d="M40 24H164M52 37H95M52 46H88M52 59H80M112 36H151V72H112Z" /></g></svg><div><span>THREE THREADS. ONE ORIGINAL STORY.</span><p>Your truth. Your audience’s questions.<br />The right words to bring them together.</p></div></div>
    </div>
  </section>;
}

export { GrowthJourney } from "./growth-milestone-flow";

const professions = [
  { name: "Teacher", question: "Who can make physics feel understandable?", keyword: "physics", service: "Subjects, levels, and a teaching approach explained clearly.", story: "An original lesson that shows a difficult idea becoming clear.", contact: "Trial lesson details and a simple way to ask a question.", answer: "Connect the subject and level with an educator’s approach, an example lesson, and a clear next step." },
  { name: "Interior designer", question: "Who can help create a warm, thoughtful home?", keyword: "home", service: "Design services, location, and the way a project comes together.", story: "A real space, the choices behind it, and the life it was made for.", contact: "A consultation enquiry with room to share a project brief.", answer: "Connect the desired space with a designer’s perspective, relevant project stories, and consultation details." },
  { name: "Jeweller", question: "Where can I find jewellery with a personal story?", keyword: "jewellery", service: "Materials, craft, collection details, and bespoke options.", story: "The making of a piece and the meaning behind its details.", contact: "An appointment or a conversation about a personal commission.", answer: "Connect the kind of piece with the maker’s craft, accurate collection information, and a way to enquire." },
  { name: "Makeup studio", question: "Who can create a bridal look that feels like me?", keyword: "bridal", service: "Services, availability enquiries, and what a trial involves.", story: "Original looks showing the artist’s approach to different people.", contact: "A booking enquiry that gathers the date and preferences.", answer: "Connect the occasion with an artist’s style, relevant examples, and a clear route to discuss availability." },
];

export function DiscoveryLab() {
  const root = useSceneProgress<HTMLDivElement>();
  const [selected,setSelected] = useState(0);
  const example = professions[selected];
  const parts = example.question.split(example.keyword);
  const sources = [{ icon: BookOpen, label: "01 / SERVICE PAGE", title: "What you offer", text: example.service }, { icon: Fingerprint, label: "02 / ORIGINAL PROJECT STORY", title: "What makes it yours", text: example.story }, { icon: MessageCircle, label: "03 / CONTACT ROUTE", title: "Where the conversation begins", text: example.contact }];
  return <div ref={root} className="discovery-lab">
    <div className="discovery-lab-top"><span><Sparkles size={12} /> A QUESTION FINDS ITS CONTEXT</span><span>ILLUSTRATIVE DEMO</span></div>
    <div className="discovery-professions" role="group" aria-label="Choose a profession for the discovery example">{professions.map((profession,index)=><button type="button" key={profession.name} aria-pressed={selected===index} onClick={()=>setSelected(index)}>{profession.name}</button>)}</div>
    <div className="discovery-query-scene" key={example.name}><div className="discovery-query-frame"><Search size={18} /><p>{parts[0]}<mark>{example.keyword}</mark>{parts[1]}</p><span className="query-corner" aria-hidden="true" /></div>
      <div className="discovery-source-stack"><svg className="discovery-source-lines" viewBox="0 0 400 440" preserveAspectRatio="none" aria-hidden="true"><path className="scene-drawn-path" pathLength="1" d="M200 0V25Q200 45 175 45H20V367Q20 390 45 390H200V440M20 100H48M20 225H48M20 350H48" /></svg>
        {sources.map(({icon:Icon,label,title,text},index)=><article className={`discovery-source-paper source-paper-${index}`} key={label} data-scene-item><div className="source-paper-icon"><Icon size={20} strokeWidth={1.2} /></div><div><span>{label}</span><h3>{title}</h3><p>{text}</p></div><Check size={12} aria-hidden="true" /></article>)}
      </div>
      <div className="discovery-answer-window"><span>ILLUSTRATIVE ANSWER STRUCTURE</span><p aria-live="polite">{example.answer}</p><div><span>EXPERTISE</span><ArrowRight size={12} /><span>CONTEXT</span><ArrowRight size={12} /><span>CONNECTION</span></div></div>
    </div>
    <div className="discovery-lab-bottom"><p>A demonstration of useful information coming together. This is not a live search result or an AI recommendation.</p><StudioLink className="quiet-link" href="#experiences">See stories take shape <ArrowDown size={14} /></StudioLink></div>
  </div>;
}
