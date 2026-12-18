import type { CSSProperties } from "react";
import { ArrowRight, Check, FileText, Sparkles } from "lucide-react";

// Small DOM-built scenes: the final composition remains visible after each entrance.
export function StorySculpture() {
  return (
    <div className="story-sculpture sculpture" aria-hidden="true">
      <div className="story-paper paper-back">
        <i />
        <i />
        <i />
      </div>
      <div className="story-paper paper-middle">
        <span>THE WAY YOU SEE THE WORLD</span>
        <i />
        <i />
      </div>
      <div className="story-paper paper-front">
        <span>YOUR NAME. YOUR POINT OF VIEW.</span>
        <strong>
          Something
          <br />
          <em>worth sharing.</em>
        </strong>
        <div className="story-paper-landscape">
          <i />
          <i />
          <b />
        </div>
        <small>
          Discover the story <ArrowRight size={10} />
        </small>
      </div>
      <span className="sculpture-coordinate">
        01 — FROM A POINT OF VIEW TO A PRESENCE
      </span>
    </div>
  );
}

export function RoomSculpture({ angle }: { angle: number }) {
  return (
    <div
      className="room-sculpture sculpture"
      role="img"
      aria-label="An isometric room with a large rectangular table, warm oak floor, and sunlight through a lit window"
    >
      <div
        className="room-model"
        style={{ "--room-angle": `${angle}deg` } as CSSProperties}
      >
        <div className="room-floor">
          <div className="room-sunlight" />
        </div>
        <div className="room-wall room-wall-back">
          <div className="room-window">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="room-wall room-wall-side">
          <div className="room-art">
            <i />
          </div>
        </div>
        <div className="room-table">
          <i />
          <b />
          <span />
        </div>
        <div className="room-table-leg leg-one" />
        <div className="room-table-leg leg-two" />
        <div className="room-table-leg leg-three" />
        <div className="room-table-leg leg-four" />
      </div>
      <span className="sculpture-coordinate">
        DRAG THE VIEWPOINT BELOW / LIGHT · MATERIAL · SPACE
      </span>
    </div>
  );
}

export function WorkflowSculpture({ sent }: { sent: boolean }) {
  return (
    <div
      className={`workflow-sculpture sculpture${sent ? " sculpture-sent" : ""}`}
      aria-hidden="true"
    >
      <div className="workflow-track" />
      <div className="workflow-envelope">
        <span />
        <i />
      </div>
      <div className="workflow-engine">
        <div className="engine-ring" />
        <div className="engine-ring ring-two" />
        <span>
          108<small>THE HANDOFF</small>
        </span>
      </div>
      <div className="workflow-output">
        <FileText size={18} />
        <i />
        <i />
        <span>
          <Check size={10} /> READY FOR YOUR TEAM
        </span>
      </div>
      <span className="workflow-particle" />
      <span className="sculpture-coordinate">
        A MOMENT OF INTEREST. A CLEAR NEXT STEP.
      </span>
    </div>
  );
}

export function KnowledgeSculpture({ question }: { question: number }) {
  return (
    <div
      className="knowledge-sculpture sculpture"
      aria-hidden="true"
      key={question}
    >
      <div className="knowledge-pages">
        {[0, 1, 2].map((i) => (
          <div
            className="knowledge-page"
            style={{ "--sheet": i } as CSSProperties}
            key={i}
          >
            <FileText size={15} />
            <i />
            <i />
            <i />
            <b />
          </div>
        ))}
      </div>
      <div className="knowledge-thread" />
      <div className="knowledge-lens">
        <Sparkles size={25} />
        <i />
      </div>
      <div className="knowledge-citation">
        <Check size={12} />
        <span>
          ANSWER
          <br />
          <small>SOURCE ATTACHED / §{question + 1}</small>
        </span>
      </div>
      <span className="sculpture-coordinate">
        YOUR KNOWLEDGE. CONNECTED TO THE QUESTION.
      </span>
    </div>
  );
}

export function MaterialSculpture({ finish }: { finish: string }) {
  return (
    <div className="material-sculpture" aria-hidden="true" key={finish}>
      <div className="material-slab">
        <i />
        <i />
        <i />
      </div>
      <div className="material-measure measure-top">1200</div>
      <div className="material-measure measure-side">600</div>
    </div>
  );
}

export function ReleaseSculpture({ stage }: { stage: number }) {
  return (
    <div
      className={`release-sculpture sculpture release-phase-${stage}`}
      aria-hidden="true"
    >
      {["THE IDEA", "THE PROTOTYPE", "THE FIRST RELEASE"].map((label, i) => (
        <div
          className={`release-plane${stage >= i ? " release-built" : ""}`}
          style={{ "--plane": i } as CSSProperties}
          key={label}
        >
          <span>0{i + 1}</span>
          <div>
            <i />
            <i />
            <b />
          </div>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}
