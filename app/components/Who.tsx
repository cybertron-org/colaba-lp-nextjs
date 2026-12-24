"use client";

import { useRef, useState } from "react";
import { Check, Ico } from "./ui";

const PEOPLE = [
  {
    title: "Memoir authors",
    text: "You've lived something worth reading. A hard childhood, a career nobody would believe, a family history that disappears if you don't write it down. Cleo helps you get it on the page before the details fade.",
    icon: (
      <path d="M12 6c-2-1.5-4.5-2-8-2v14c3.5 0 6 .5 8 2 2-1.5 4.5-2 8-2V4c-3.5 0-6 .5-8 2zM12 6v14" />
    ),
  },
  {
    title: "Self-help authors",
    text: "You have a method that works. You've taught it, coached it, lived it. Cleo pulls it out of your head, organizes it and turns it into a book that reaches people you'll never meet in person.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M15.5 8.5l-2 5-5 2 2-5z" />
      </>
    ),
  },
  {
    title: "Coaches, founders and experts",
    text: "A book opens doors a business card never will. Speaking, clients, credibility. Write yours without clearing six months off your calendar.",
    icon: <path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6" />,
  },
  {
    title: "First-timers who think they can't write",
    text: "You don't have to write. You have to talk. Cleo handles structure, flow and polish.",
    icon: (
      <path d="M12 15a3 3 0 0 0 3-3V7a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zM6 12a6 6 0 0 0 12 0M12 18v3" />
    ),
  },
];

const FITS = [
  "People keep telling you to write a book",
  "You've started more than once and stalled",
  "You know what to say but not how to structure it",
  "You'd rather talk for an hour than type for ten minutes",
];

/** Chapter seven: who it's for, with the "Is this you?" checklist. */
export default function Who() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [picked, setPicked] = useState<boolean[]>(() => FITS.map(() => false));
  const count = picked.filter(Boolean).length;

  const toggle = (i: number) => {
    const next = picked.map((v, n) => (n === i ? !v : v));
    setPicked(next);
    // A little cheer when all four are ticked; the class is restarted by hand.
    const box = boxRef.current;
    if (!box) return;
    box.classList.remove("all");
    if (next.every(Boolean)) {
      void box.offsetWidth;
      box.classList.add("all");
    }
  };

  return (
    <section className="sec" id="who">
      <div className="wrap">
        <div className="eyebrow" data-rv>
          {"Chapter seven · Who it's for"}
        </div>
        <h2 className="h2" style={{ maxWidth: "18ch" }} data-rv>
          Built for people with a story, with or without a writing degree.
        </h2>
        <div className="who-grid">
          <div className="row cards-row row-cols-1 row-cols-md-2" data-stagger>
            {PEOPLE.map((person) => (
              <div className="col" key={person.title}>
                <div className="who-card" data-rv>
                  <Ico>{person.icon}</Ico>
                  <div>
                    <h3>{person.title}</h3>
                    <p>{person.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="fit" ref={boxRef} data-rv>
          <div>
            <h3>Is this you?</h3>
            <p className="fit-result" aria-live="polite">
              {count === 0
                ? "Tap the ones that sound like you."
                : count === FITS.length
                  ? "All four. Cleo is ready when you are."
                  : `${count} of ${FITS.length}. Sounds like you have a book in you.`}
            </p>
          </div>
          <div className="fit-list">
            {FITS.map((text, i) => (
              <button
                key={text}
                className="fit-item"
                type="button"
                aria-pressed={picked[i]}
                onClick={() => toggle(i)}
              >
                <span className="box">
                  <Check size={12} stroke="#201a0e" width={2.4} />
                </span>
                {text}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
