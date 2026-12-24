"use client";

import { useState } from "react";
import { cssVars } from "./motion";
import { Check } from "./ui";

type State = "pending" | "accepted" | "discarded";

const SAYS: Record<State, string> = {
  pending: "Cleo suggested a stronger opening line.",
  accepted: "Accepted. The new line is in your chapter.",
  discarded: "Discarded. Your original line stays.",
};

const CHECKS = [
  "Every word stays editable by hand",
  "Chapters are written from what you told Cleo",
  "Your work saves itself as you go",
];

/** Chapter five: you stay the author. Accept or discard a suggested edit. */
export default function Control() {
  const [state, setState] = useState<State>("pending");

  return (
    <section className="sec on-ink" id="control">
      <div className="wrap">
        <div className="split-2">
          <div className="prose">
            <div className="eyebrow" data-rv>
              Chapter five · You stay the author
            </div>
            <h2 className="h2" data-rv style={cssVars({ "--d": 1 })}>
              Nothing changes in your book unless you say so.
            </h2>
            <p className="lead" data-rv style={cssVars({ "--d": 2 })}>
              When Cleo suggests an edit, you see the old words and the new words side by side.
              Keep it or throw it away. Try it yourself.
            </p>
            <ul className="checks" data-rv style={cssVars({ "--d": 3 })}>
              {CHECKS.map((item) => (
                <li key={item}>
                  <Check size={16} stroke="#febd43" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="diff" data-state={state} data-rv="right">
            <span className="tag">Proposed change · Chapter 1</span>
            <p className="diff-text">
              <del>The bakery was already busy when I woke.</del>{" "}
              <ins>Before the alarm, warmth was already rising through the floorboards.</ins>
            </p>
            <div className="diff-actions when-pending">
              <button className="btn btn-primary" type="button" onClick={() => setState("accepted")}>
                Accept change
              </button>
              <button className="btn btn-ghost" type="button" onClick={() => setState("discarded")}>
                Discard
              </button>
            </div>
            <div className="diff-actions when-done">
              <button className="btn btn-ghost" type="button" onClick={() => setState("pending")}>
                Show the suggestion again
              </button>
            </div>
            <p className="diff-status" aria-live="polite">
              {SAYS[state]}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
