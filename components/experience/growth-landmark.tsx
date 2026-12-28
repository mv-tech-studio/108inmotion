import { ArrowUpRight, Check, Mail, Search, UserRound } from "lucide-react";

const outcomes = [
  "FOUND BY THE RIGHT PEOPLE",
  "YOUR EXPERTISE, UNDERSTOOD",
  "A REAL CONVERSATION BEGINS",
  "NO CONNECTION LEFT BEHIND",
  "MORE ROOM FOR YOUR WORK",
];

export function GrowthLandmark({ index }: { index: number }) {
  return (
    <div className={`growth-landmark landmark-${index}`} aria-hidden="true">
      <div className="landmark-halo" />
      <div className="landmark-plinth">
        <i />
        <i />
        <i />
      </div>
      <div className="landmark-object">
        {index === 0 && (
          <div className="landmark-radar landmark-float">
            <div className="radar-disc">
              <i />
              <i />
              <i />
              <b />
            </div>
            <div className="radar-beacon">
              <span />
              <i />
            </div>
            <div className="landmark-search">
              <Search size={12} />
              <span>Your expertise. Their search.</span>
              <i />
            </div>
          </div>
        )}
        {index === 1 && (
          <div className="landmark-browser landmark-float">
            <div className="landmark-browser-sheet sheet-back" />
            <div className="landmark-browser-sheet sheet-middle" />
            <div className="landmark-browser-sheet sheet-front">
              <header>
                <i />
                <i />
                <i />
              </header>
              <span>YOUR WAY OF WORKING</span>
              <strong>
                A reason
                <br />
                <em>to believe.</em>
              </strong>
              <div className="landmark-browser-lines">
                <i />
                <i />
              </div>
            </div>
            <div className="landmark-trust-seal">
              <Check size={23} />
              <span>TRUST, EARNED</span>
            </div>
          </div>
        )}
        {index === 2 && (
          <div className="landmark-envelope landmark-float">
            <div className="landmark-letter">
              <span>A NEW POSSIBILITY</span>
              <i />
              <i />
              <strong>Let’s talk.</strong>
              <Mail size={18} />
            </div>
            <div className="landmark-envelope-back" />
            <div className="landmark-envelope-front" />
            <div className="landmark-envelope-stamp">
              <ArrowUpRight size={17} />
            </div>
            <div className="landmark-notification">
              <i /> ONE GOOD CONVERSATION
            </div>
          </div>
        )}
        {index === 3 && (
          <div className="landmark-network landmark-float">
            <div className="landmark-network-orbit" />
            <div className="landmark-network-link link-a" />
            <div className="landmark-network-link link-b" />
            <div className="landmark-network-node network-start">
              <Mail size={18} />
              <span>ENQUIRY</span>
            </div>
            <div className="landmark-network-node network-center">
              <span>108</span>
              <small>THE HANDOFF</small>
            </div>
            <div className="landmark-network-node network-end">
              <UserRound size={18} />
              <span>YOUR TEAM</span>
            </div>
            <div className="landmark-network-receipt">
              <Check size={12} /> FOLLOW-UP, CONNECTED
            </div>
          </div>
        )}
        {index === 4 && (
          <div className="landmark-growth landmark-float">
            {[0, 1, 2].map((i) => (
              <div className={`landmark-column column-${i}`} key={i}>
                <i />
                <i />
                <i />
              </div>
            ))}
            <div className="landmark-growth-flag">
              <i />
              <span>
                ROOM TO GROW
                <ArrowUpRight size={12} />
              </span>
            </div>
            <div className="landmark-growth-orbit" />
          </div>
        )}
      </div>
      <span className="landmark-outcome">{outcomes[index]}</span>
    </div>
  );
}
