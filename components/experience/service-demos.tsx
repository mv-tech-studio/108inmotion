"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { useInView } from "motion/react";
import { ArrowRight, Check, FileText, Send } from "lucide-react";
import { useStudioMotion } from "./studio-interactive";

function DemoFrame({ children, name }: { children: ReactNode; name: string }) {
  const root = useRef<HTMLDivElement>(null);
  const visible = useInView(root, { once: true, amount: 0.2 });
  const { paused, reduced } = useStudioMotion();
  return (
    <div
      className={`service-demo${visible ? " demo-ready" : ""}${paused ? " demo-paused" : ""}${reduced ? " demo-reduced" : ""}`}
      ref={root}
    >
      <div className="service-demo-label">
        <span>{name}</span>
        <span>ILLUSTRATIVE DEMO</span>
      </div>
      <div className="demo-intro">{children}</div>
    </div>
  );
}
function StoryDemo() {
  return (
    <div className="demo-browser">
      <div className="demo-browser-bar">
        <i />
        <i />
        <i />
        <span>YOUR STORY / A CLEAR PATH</span>
      </div>
      <div className="demo-web-chapters">
        {[
          {
            label: "WHAT YOU DO",
            title: "Work that means something.",
            text: "Your expertise, in words people recognise.",
          },
          {
            label: "HOW YOU WORK",
            title: "A point of view. A way of working.",
            text: "Real values and examples that give someone a reason to choose you.",
          },
          {
            label: "TAKE THE NEXT STEP",
            title: "Let’s start a conversation.",
            text: "One clear invitation, when someone is ready.",
          },
        ].map((item, i) => (
          <div
            className="demo-reveal demo-web-chapter"
            style={{ "--demo-order": i } as CSSProperties}
            key={item.label}
          >
            <span>
              0{i + 1} / {item.label}
            </span>
            <strong>{item.title}</strong>
            <p>{item.text}</p>
            {i === 2 && (
              <span className="demo-small-cta">
                Tell us your story <ArrowRight size={12} />
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
function PendulumDemo() {
  const arm = useRef<HTMLDivElement>(null);
  const animation = useRef<Animation | null>(null);
  const pointer = useRef<{ id: number; x: number; angle: number } | null>(null);
  const { paused, reduced } = useStudioMotion();
  const [status, setStatus] = useState(
    "Pull the brass weight sideways, then release.",
  );
  useEffect(() => {
    const a = animation.current;
    if (!a) return;
    if (reduced) a.finish();
    else if (paused) a.pause();
    else a.play();
  }, [paused, reduced]);
  useEffect(() => () => animation.current?.cancel(), []);
  const swing = (angle = 48) => {
    if (!arm.current) return;
    arm.current.getAnimations().forEach((effect) => effect.cancel());
    arm.current.style.transform = "rotate(0deg)";
    if (!paused && !reduced) {
      animation.current = arm.current.animate(
        [
          angle,
          -angle * 0.7,
          angle * 0.48,
          -angle * 0.3,
          angle * 0.17,
          -angle * 0.07,
          0,
        ].map((value) => ({ transform: `rotate(${value}deg)` })),
        { duration: 3000, easing: "ease-in-out", fill: "forwards" },
      );
      animation.current.onfinish = () =>
        setStatus("The swing settles. Try another angle.");
      setStatus("One release. A little motion. A clear idea.");
    } else setStatus("A released pendulum returns to its resting position.");
  };
  return (
    <>
      <div
        className="demo-pendulum"
        onPointerDown={(event) => {
          if (event.button !== 0) return;
          arm.current?.getAnimations().forEach((effect) => effect.cancel());
          pointer.current = { id: event.pointerId, x: event.clientX, angle: 0 };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerMove={(event) => {
          const drag = pointer.current;
          if (!drag || !arm.current) return;
          drag.angle = Math.max(
            -52,
            Math.min(52, (drag.x - event.clientX) * 0.45),
          );
          arm.current.style.transform = `rotate(${drag.angle}deg)`;
        }}
        onPointerUp={(event) => {
          const drag = pointer.current;
          if (!drag) return;
          pointer.current = null;
          swing(drag.angle || 48);
          if (event.currentTarget.hasPointerCapture(event.pointerId))
            event.currentTarget.releasePointerCapture(event.pointerId);
        }}
        onPointerCancel={() => {
          pointer.current = null;
          swing(0);
        }}
        aria-hidden="true"
      >
        <span className="pendulum-axis" />
        <div className="demo-pendulum-arm" ref={arm}>
          <span />
          <i />
        </div>
        <div className="pendulum-trace" />
      </div>
      <div className="demo-action-row">
        <button type="button" onClick={() => swing()}>
          Start swing <ArrowRight size={13} />
        </button>
        <p aria-live="polite">{status}</p>
      </div>
    </>
  );
}
function RoomDemo() {
  const [angle, setAngle] = useState(0);
  return (
    <>
      <div className="demo-room-view">
        <svg
          viewBox="0 0 500 270"
          className="demo-cutaway"
          style={{ transform: `perspective(850px) rotateY(${angle}deg)` }}
          role="img"
          aria-label="A warm cutaway room with a large rectangular table and a lit window"
        >
          <path
            d="M70 178L242 252L436 164L262 91Z"
            fill="#9e8356"
            stroke="#dec28c"
          />
          <path d="M70 178V36L262 115V251" fill="#252b23" stroke="#b49a6c" />
          <path
            d="M262 115L436 30V164L262 251Z"
            fill="#35382a"
            stroke="#b49a6c"
          />
          <path
            d="M302 111V70L387 45V117L302 155Z"
            fill="#dfbf81"
            stroke="#f8dfab"
            strokeWidth="3"
          />
          <path
            d="M343 59V136M302 110L387 80"
            stroke="#675735"
            strokeWidth="3"
          />
          <path
            d="M302 155L387 117L283 217L188 187Z"
            fill="#e0be78"
            opacity=".19"
          />
          <path
            d="M122 136L243 84L351 128L231 184Z"
            fill="#bb9665"
            stroke="#f1d29b"
          />
          <path
            d="M122 136V147L231 195V184M231 195L351 139V128"
            fill="#6d5536"
            stroke="#c5a371"
          />
          <path
            d="M137 151V187M333 148V184M232 195V229"
            stroke="#947144"
            strokeWidth="7"
          />
          <path d="M217 116L251 103L274 112L241 127Z" fill="#e6d7b4" />
          <path d="M160 76V45L190 57V88Z" fill="#caa779" stroke="#e1c38f" />
          <path
            d="M399 172V139M387 143Q381 109 396 118Q413 105 411 132Z"
            fill="#727b4b"
            stroke="#b8ad74"
          />
          <path d="M70 178L242 252L436 164" fill="none" stroke="#ecd2a0" />
        </svg>
      </div>
      <label className="demo-range-label" htmlFor="service-room-view">
        Change your viewpoint <span>{angle}°</span>
      </label>
      <input
        id="service-room-view"
        type="range"
        min="-28"
        max="28"
        value={angle}
        onChange={(event) => setAngle(Number(event.target.value))}
      />
      <p className="demo-footnote">
        Move around the same room. Notice the light, materials, and depth.
      </p>
    </>
  );
}
function AutomationDemo() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <div className="demo-sample-enquiry">
        <span>BRIDAL TRIAL / SAMPLE ENQUIRY</span>
        <strong>“Can we book a trial for next month?”</strong>
        <p>Interest: bridal makeup · Next step: team review</p>
        <button type="button" onClick={() => setSent(true)} disabled={sent}>
          <Send size={13} />
          {sent ? "Sample enquiry sent" : "Send sample enquiry"}
        </button>
      </div>
      <ol
        className={`demo-handoffs${sent ? " handoffs-sent" : ""}`}
        aria-label="Sample enquiry workflow"
      >
        {[
          "Enquiry received",
          "Project brief prepared",
          "Assigned to the studio",
          "Confirmation sent",
        ].map((item, i) => (
          <li key={item} style={{ "--demo-order": i } as CSSProperties}>
            <span>{sent ? <Check size={12} /> : i + 1}</span>
            {item}
          </li>
        ))}
      </ol>
      <p className="demo-footnote" role="status">
        {sent
          ? "Sample complete. The team keeps the brief for a human review. No message was sent."
          : "Try the handoff. This sample stays in your browser."}
      </p>
    </>
  );
}
const questions = [
  {
    question: "Can I book a consultation?",
    quote:
      "Consultations can be requested through our enquiry form. The team confirms availability before a booking is final.",
    answer:
      "Yes. Send a consultation request through the enquiry form; the team will confirm availability.",
  },
  {
    question: "What happens after an enquiry?",
    quote:
      "New enquiries are reviewed by the studio team. We follow up to understand the project before preparing a proposal.",
    answer:
      "The studio reviews your enquiry, then follows up about the project before preparing a proposal.",
  },
  {
    question: "Where can I see your work?",
    quote:
      "Our project collection includes selected examples of completed work, with notes about the approach and materials.",
    answer:
      "Browse the project collection for examples of completed work and notes on the approach and materials.",
  },
];
function AssistantDemo() {
  const [q, setQ] = useState(0);
  return (
    <>
      <div
        className="demo-question-options"
        role="group"
        aria-label="Choose a sample question"
      >
        {questions.map((item, i) => (
          <button
            type="button"
            aria-pressed={q === i}
            key={item.question}
            onClick={() => setQ(i)}
          >
            {item.question}
          </button>
        ))}
      </div>
      <div className="demo-answer-columns">
        <div className="demo-source">
          <span>
            <FileText size={12} /> SOURCE / STUDIO GUIDE §{q + 1}
          </span>
          <p>
            <mark>{questions[q].quote}</mark>
          </p>
        </div>
        <div className="demo-answer" key={q}>
          <span>AN ANSWER WITH A SOURCE</span>
          <p aria-live="polite">{questions[q].answer}</p>
          <a
            href="#service-demo-source"
            onClick={(event) => {
              event.preventDefault();
              document.getElementById("service-demo-source")?.focus();
            }}
          >
            Studio guide · §{q + 1} <ArrowRight size={12} />
          </a>
        </div>
      </div>
      <p id="service-demo-source" tabIndex={-1} className="demo-footnote">
        Illustrative studio guide, highlighted above. These are prepared sample
        answers, not a live AI assistant. For care practices, this example
        covers service information, not clinical advice.
      </p>
    </>
  );
}
function ProductDemo() {
  const [finish, setFinish] = useState("Oak");
  const [approved, setApproved] = useState<string | null>(null);
  return (
    <>
      <div className="demo-workspace-top">
        <span>CLIENT WORKSPACE</span>
        <span>PROJECT / COURTYARD HOME</span>
      </div>
      <div className="demo-finish-layout">
        <div className={`demo-material material-${finish.toLowerCase()}`}>
          <span>
            {finish}
            <small>MATERIAL PREVIEW</small>
          </span>
        </div>
        <div className="demo-finish-controls">
          <span>CHOOSE YOUR FINISH</span>
          <div role="group" aria-label="Choose a finish">
            {["Oak", "Slate"].map((item) => (
              <button
                type="button"
                key={item}
                aria-pressed={finish === item}
                onClick={() => setFinish(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setApproved(finish)}>
            <Check size={13} />
            Approve {finish}
          </button>
        </div>
      </div>
      <div className="demo-project-record" role="status">
        <span>PROJECT RECORD</span>
        <strong>
          {approved
            ? `${approved} finish approved`
            : "Awaiting finish approval"}
        </strong>
        <p>
          {approved
            ? "The selected material is attached to this sample project."
            : "Choose a material, then record the decision in one place."}
        </p>
      </div>
      <p className="demo-footnote">
        A local sample workspace. No approval is saved outside this page.
      </p>
    </>
  );
}
function MvpDemo() {
  const [stage, setStage] = useState(0);
  return (
    <>
      <div className="demo-mvp-stage">
        <Image
          src="/assets/cards/Booking%20App%20From%20Blueprint%20to%20Gold.png"
          width={1122}
          height={1402}
          alt=""
          className="demo-mvp-art"
          sizes="300px"
        />
        <div className={`demo-booking booking-stage-${stage}`}>
          <span>
            {
              [
                "SKETCH / THE CORE TASK",
                "PROTOTYPE / TRY THE FLOW",
                "FIRST RELEASE / READY TO TEST",
              ][stage]
            }
          </span>
          <strong>Book a consultation.</strong>
          <div className="demo-booking-fields">
            <span>
              Choose a day <b>Thursday, 18</b>
            </span>
            <span>
              Choose a time <b>10:30 AM</b>
            </span>
          </div>
          <span className="demo-booking-action">
            Request your time <ArrowRight size={13} />
          </span>
          <p>
            {
              [
                "One useful action, before the details.",
                "A clear path through a testable experience.",
                "A focused first release, ready for real feedback.",
              ][stage]
            }
          </p>
        </div>
      </div>
      <label className="demo-range-label" htmlFor="service-mvp-stage">
        Explore the first release{" "}
        <span>{["Sketch", "Prototype", "First release"][stage]}</span>
      </label>
      <input
        id="service-mvp-stage"
        type="range"
        min="0"
        max="2"
        step="1"
        value={stage}
        aria-valuetext={["Sketch", "Prototype", "First release"][stage]}
        onChange={(e) => setStage(Number(e.target.value))}
      />
      <div className="demo-stage-labels" aria-hidden="true">
        <span>Sketch</span>
        <span>Prototype</span>
        <span>First release</span>
      </div>
    </>
  );
}
export function ServiceDemo({ index }: { index: number }) {
  return (
    <DemoFrame
      name={
        [
          "A STORY, IN THREE CHAPTERS",
          "AN IDEA YOU CAN FEEL",
          "A DIFFERENT POINT OF VIEW",
          "FROM ENQUIRY TO FOLLOW-THROUGH",
          "KNOWLEDGE WITH A REFERENCE",
          "ONE DECISION, KEPT TOGETHER",
          "ONE CORE TASK, THREE STAGES",
        ][index]
      }
    >
      {index === 0 ? (
        <StoryDemo />
      ) : index === 1 ? (
        <PendulumDemo />
      ) : index === 2 ? (
        <RoomDemo />
      ) : index === 3 ? (
        <AutomationDemo />
      ) : index === 4 ? (
        <AssistantDemo />
      ) : index === 5 ? (
        <ProductDemo />
      ) : (
        <MvpDemo />
      )}
    </DemoFrame>
  );
}
