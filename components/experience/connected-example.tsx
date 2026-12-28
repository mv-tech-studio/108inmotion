"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight, Check, FileText, Layers3, MessageCircle, Workflow } from "lucide-react";

const steps = [
  { label: "The website", text: "A visitor connects with your architectural work and sends an enquiry about their home." },
  { label: "The workflow", text: "Their project details become a draft brief, ready for your team to review and follow up." },
  { label: "The custom portal", text: "Your client explores a finish in one shared place, with their choices kept beside the project." },
];

export function ConnectedExample() {
  const [step, setStep] = useState(0);
  const [finish, setFinish] = useState(0);
  return <div className="connected-example section-wrap">
    <div className="connected-example-heading"><span className="eyebrow">ONE CONNECTED EXPERIENCE / AN ILLUSTRATIVE EXAMPLE</span><h2>From the first hello.<br /><em>To the finer details.</em></h2><p>A storytelling website. An everyday workflow. A product built around your practice.</p></div>
    <div className="connected-example-cards">
      <article className={`connected-card connected-website${step === 0 ? " is-current" : ""}`}>
        <div className="connected-card-label"><span>01 / STORYTELLING WEBSITE</span><Layers3 size={15} /></div>
        <div className="connected-site"><div className="connected-site-nav">ATELIER / <span>SPACES WITH SOUL</span></div><div className="connected-house" aria-hidden="true"><div className="house-roof" /><div className="house-window" /><div className="house-door" /><div className="house-step" /></div><h3>A place to<br /><em>feel at home.</em></h3><div className="connected-enquiry"><MessageCircle size={13} /><span>A courtyard home, shaped around us.</span><Check size={12} /></div></div>
        <p>Your work earns attention.<br />The right person starts a conversation.</p>
      </article>
      <span className="connected-flow-arrow" aria-hidden="true"><ArrowRight size={19} /></span>
      <article className={`connected-card connected-workflow${step === 1 ? " is-current" : ""}`}>
        <div className="connected-card-label"><span>02 / WORKFLOW AUTOMATION</span><Workflow size={15} /></div>
        <div className="connected-brief"><span className="brief-tag"><FileText size={12} /> DRAFT PROJECT BRIEF</span><h3>The details.<br /><em>Already together.</em></h3><dl><div><dt>PROJECT</dt><dd>Courtyard home</dd></div><div><dt>INTEREST</dt><dd>Natural light &amp; warm materials</dd></div><div><dt>NEXT STEP</dt><dd>Team review &amp; consultation</dd></div></dl><div className="brief-ready"><Check size={13} /> Prepared for a human review</div></div>
        <p>Less copying between tools.<br />More attention for the conversation.</p>
      </article>
      <span className="connected-flow-arrow" aria-hidden="true"><ArrowRight size={19} /></span>
      <article className={`connected-card connected-portal${step === 2 ? " is-current" : ""}`}>
        <div className="connected-card-label"><span>03 / CUSTOM CLIENT PORTAL</span><Layers3 size={15} /></div>
        <div className={`connected-finish finish-${finish}`}><span className="brief-tag">COURTYARD HOME / MATERIAL STUDY</span><div className="finish-material" aria-hidden="true" /><h3>{finish ? "Quiet limestone." : "A little warmth."}</h3><div className="finish-options" role="group" aria-label="Preview a material finish"><button type="button" aria-pressed={finish === 0} onClick={() => { setFinish(0); setStep(2); }}><i />WARM OAK</button><button type="button" aria-pressed={finish === 1} onClick={() => { setFinish(1); setStep(2); }}><i />LIMESTONE</button></div></div>
        <p>Give clients a place to explore.<br />Keep every choice connected.</p>
      </article>
    </div>
    <div className="connected-example-bottom"><div className="connected-step-picker" role="group" aria-label="Follow the example enquiry">{steps.map((item, index) => <button type="button" key={item.label} aria-pressed={step === index} onClick={() => setStep(index)}>{String(index + 1).padStart(2, "0")}<span>{item.label}</span></button>)}</div><p aria-live="polite">{steps[step].text}</p><a className="quiet-link" href="#story">It begins with you <ArrowUpRight size={15} /></a></div>
  </div>;
}
