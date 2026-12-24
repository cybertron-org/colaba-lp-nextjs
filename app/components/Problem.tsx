"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { cssVars, isMoving, makeTimers, onSeen, useScroll } from "./motion";
import { Ico } from "./ui";

type Line = { text: string; struck: boolean };

const OPENERS = [
  "I’ve wanted to tell this story for years…",
  "My earliest memory is…",
  "It all started when…",
];
const RESTART = "Let me start again.";
const FIRST_DRAFT: Line[] = [
  { text: OPENERS[0], struck: true },
  { text: OPENERS[1], struck: true },
  { text: RESTART, struck: false },
];

const REASONS = [
  {
    title: "The blank page",
    text: "Telling your story is easy. Typing it is brutal. You sit down, write two paragraphs, hate them, and close the laptop for another six months.",
    icon: (
      <>
        <path d="M7 3h7l4 4v14H7z" />
        <path d="M14 3v4h4" />
        <path d="M10 13h5M10 17h3" />
      </>
    ),
  },
  {
    title: "The size of it",
    text: "A book feels like a mountain. Where do you start? What goes in, and in what order? Without a guide, the project collapses under its own weight.",
    icon: <path d="M3 19l6-10 4 6 2-3 6 7z" />,
  },
  {
    title: "The cost of help",
    text: "A human ghostwriter costs thousands and takes months. For most people with a story worth telling, that door closes before it opens.",
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M12 7.5v9M14.6 9.6c-.5-1-1.5-1.4-2.6-1.4-1.4 0-2.5.7-2.5 1.9 0 2.6 5 1.2 5 3.8 0 1.2-1.1 1.9-2.5 1.9-1.1 0-2.1-.4-2.6-1.4" />
      </>
    ),
  },
];

const TURN = [
  { text: "You don't have a writing problem.", hl: false },
  { text: "Nobody has been asking you the right questions.", hl: true },
].flatMap((part) => part.text.split(" ").map((word) => ({ word, hl: part.hl })));

/** Chapter one: the blank page. */
export default function Problem() {
  const docRef = useRef<HTMLDivElement>(null);
  const turnRef = useRef<HTMLParagraphElement>(null);
  const [lines, setLines] = useState<Line[]>(FIRST_DRAFT);
  const [caretAt, setCaretAt] = useState(-1);
  const [lit, setLit] = useState(0);

  // The abandoned draft keeps starting over.
  useEffect(() => {
    const doc = docRef.current;
    if (!doc || !isMoving()) return;
    const timers = makeTimers();

    const typeLine = (idx: number, text: string, speed: number, done: () => void) => {
      let i = 0;
      setCaretAt(idx);
      setLines((prev) => [...prev.slice(0, idx), { text: "", struck: false }]);
      const id = timers.every(() => {
        i += 1;
        setLines((prev) =>
          prev.map((line, n) => (n === idx ? { ...line, text: text.slice(0, i) } : line)),
        );
        if (i >= text.length) {
          timers.clear(id);
          timers.later(() => setCaretAt((c) => (c === idx ? -1 : c)), 900);
          done();
        }
      }, speed);
    };

    const draft = () => {
      setLines([]);
      let n = 0;
      const next = () => {
        if (n >= OPENERS.length) {
          typeLine(n, RESTART, 55, () => timers.later(draft, 3200));
          return;
        }
        const idx = n;
        typeLine(idx, OPENERS[idx], 42, () => {
          timers.later(() => {
            setLines((prev) =>
              prev.map((line, k) => (k === idx ? { ...line, struck: true } : line)),
            );
            n += 1;
            timers.later(next, 550);
          }, 800);
        });
      };
      next();
    };

    const stop = onSeen(doc, draft);
    return () => {
      stop();
      timers.clearAll();
    };
  }, []);

  // The big line fills in word by word as it is read.
  useScroll(() => {
    const p = turnRef.current;
    if (!p) return;
    const vh = window.innerHeight;
    const progress = Math.max(
      0,
      Math.min(1, (vh * 0.9 - p.getBoundingClientRect().top) / (vh * 0.55)),
    );
    setLit(Math.round(progress * TURN.length));
  });

  return (
    <section className="sec" id="problem">
      <div className="wrap">
        <div className="split-2">
          <div className="prose">
            <div className="eyebrow" data-rv>
              Chapter one · The blank page
            </div>
            <h2 className="h2" data-rv style={cssVars({ "--d": 1 })}>
              {"You've been writing your book for years. Here's why it still isn't done."}
            </h2>
            <p data-rv style={cssVars({ "--d": 2 })}>
              The story is all there. In your head. In old voice notes. In the things you tell
              people at dinner that make them say <em>you should write a book.</em>
            </p>
            <p data-rv style={cssVars({ "--d": 3 })}>
              {"You agree. You've agreed for years. And the book still doesn't exist."}
            </p>
            <p data-rv style={cssVars({ "--d": 4 })}>
              {
                "That isn't laziness, and it isn't a lack of talent. Every normal route to a finished book is built for someone who already writes for a living."
              }
            </p>
          </div>
          <div className="doc-wrap" data-rv="right">
            <div className="doc" aria-label="An abandoned draft" ref={docRef}>
              <div className="doc-bar">
                <i />
                my-book-FINAL-v7.docx
              </div>
              <div className="doc-body">
                <small>CHAPTER 1</small>
                <div className="doc-lines">
                  {lines.map((line, i) => (
                    <span key={i} className={line.struck ? "struck" : undefined}>
                      {line.text}
                      {caretAt === i && <span className="caret" />}
                    </span>
                  ))}
                </div>
              </div>
              <div className="doc-foot">
                <span>Page 1 of ???</span>
                <span>Last edited six months ago</span>
              </div>
            </div>
          </div>
        </div>

        <div className="reasons">
          <div className="row cards-row row-cols-1 row-cols-lg-3" data-stagger>
            {REASONS.map((reason, i) => (
              <div className="col" key={reason.title}>
                <div className="reason" data-rv>
                  <span className="num">{`0${i + 1}`}</span>
                  <Ico>{reason.icon}</Ico>
                  <h3>{reason.title}</h3>
                  <p>{reason.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="turn" data-rv="zoom">
          <p ref={turnRef}>
            {TURN.map((item, i) => (
              <Fragment key={i}>
                <span className={`tw${item.hl ? " hl" : ""}${i < lit ? " lit" : ""}`}>
                  {item.word}
                </span>{" "}
              </Fragment>
            ))}
          </p>
          <small>That is exactly what Cleo does.</small>
        </div>
      </div>
    </section>
  );
}
