"use client";

/** The original KineticMark, isolated so its four-ring motif can be reused safely. */
export function MomentumLoop({
  compact = false,
  still = false,
  running = true,
}: {
  compact?: boolean;
  still?: boolean;
  running?: boolean;
}) {
  return (
    <div
      className={`momentum-loop${compact ? " momentum-loop-compact" : ""}`}
      data-still={still}
      data-running={running}
      aria-hidden="true"
    >
      {!compact && (
        <div className="momentum-coordinate momentum-coordinate-top">
          FIG. 108 — THE MOMENTUM LOOP
        </div>
      )}
      <div className="momentum-stage">
        <div className="momentum-assembly">
          {[1, 2, 3, 4].map((index) => (
            <div
              key={index}
              className={`momentum-ring momentum-ring-${index}`}
            />
          ))}
          <span className="momentum-satellite momentum-satellite-one" />
          <span className="momentum-satellite momentum-satellite-two" />
        </div>
        <span className="momentum-center">
          108<span>{compact ? "in motion" : "always becoming"}</span>
        </span>
      </div>
      {!compact && (
        <>
          <div className="momentum-label momentum-label-idea">
            <span />
            An idea.
          </div>
          <div className="momentum-label momentum-label-life">
            <span />
            Coming to life.
          </div>
          <div className="momentum-coordinate momentum-coordinate-bottom">
            + &nbsp; STRATEGY × DESIGN × TECHNOLOGY &nbsp; +
          </div>
        </>
      )}
    </div>
  );
}
