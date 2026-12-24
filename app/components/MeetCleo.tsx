"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cssVars, isMoving, makeTimers, onSeen } from "./motion";
import { Ico, Wave } from "./ui";

const SAY = [
  {
    kind: "cleo",
    className: "bubble",
    text: "You said your father never talked about the war. When did you first realize there was something he wasn't saying?",
  },
  {
    kind: "me",
    className: "bubble me",
    text: "I was maybe nine. I found a box of letters in the garage.",
  },
  {
    kind: "cleo",
    className: "bubble key",
    text: "Take me to that garage. What did the box look like, and what did you do when you opened it?",
  },
  {
    kind: "note",
    className: "aside",
    text: "You'd never have written about the garage on your own. Cleo found it in one follow-up.",
  },
];

const TRAITS = [
  {
    title: "She asks better questions",
    text: 'Never "tell me about your childhood". The specific question that unlocks the specific memory.',
    icon: (
      <>
        <path d="M4 5h16v11H9l-5 4z" />
        <path d="M10 9.4a2 2 0 1 1 2.8 1.8c-.5.3-.8.7-.8 1.2M12 14.4v.1" />
      </>
    ),
  },
  {
    title: "She listens and follows up",
    text: "Cleo responds to what you said. Give a vague answer and she gently asks for the scene, the feeling, the detail.",
    icon: (
      <>
        <path d="M5 13a7 7 0 0 1 14 0" />
        <path d="M5 13v3a2 2 0 0 0 2 2h1v-6H6a1 1 0 0 0-1 1zM19 13v3a2 2 0 0 1-2 2h-1v-6h2a1 1 0 0 1 1 1z" />
      </>
    ),
  },
  {
    title: "She sounds like you",
    text: "The book is written from your answers. Your phrases stay. Your humor stays.",
    icon: <path d="M6 7h4v4c0 2-1 3.5-3 4M14 7h4v4c0 2-1 3.5-3 4" />,
  },
  {
    title: "She never loses the thread",
    text: "Names, dates, moments. Every conversation builds on the last, so you never repeat yourself.",
    icon: <path d="M3 8c4-4 6 4 9 0s5 4 9 0M3 15c4-4 6 4 9 0s5 4 9 0" />,
  },
];

/** Chapter two: meet Cleo. Her conversation plays out when you reach it. */
export default function MeetCleo() {
  const talkRef = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLElement | null)[]>([]);
  const [shown, setShown] = useState<boolean[]>(() => SAY.map(() => false));
  const [dots, setDots] = useState<{ top: number; left: number } | null>(null);

  useEffect(() => {
    const talk = talkRef.current;
    if (!talk || !isMoving()) return;
    talk.classList.add("pre");
    const timers = makeTimers();

    const stop = onSeen(
      talk,
      () => {
        let at = 400;
        SAY.forEach((line, i) => {
          const show = () => setShown((prev) => prev.map((v, n) => (n === i ? true : v)));
          if (line.kind === "cleo") {
            // Cleo "types" for a moment before each of her lines.
            timers.later(() => {
              const el = items.current[i];
              if (el) setDots({ top: el.offsetTop, left: el.offsetLeft });
              timers.later(() => {
                setDots(null);
                show();
              }, 1100);
            }, at);
            at += 2300;
          } else {
            timers.later(show, at + (line.kind === "me" ? 300 : 200));
            at += line.kind === "me" ? 1500 : 900;
          }
        });
      },
      { threshold: 0.45 },
    );

    return () => {
      stop();
      timers.clearAll();
      talk.classList.remove("pre");
    };
  }, []);

  return (
    <section className="sec cleo" id="cleo">
      <div className="wrap">
        <div className="split-2">
          <div className="prose">
            <div className="eyebrow" data-rv>
              Chapter two · Meet Cleo
            </div>
            <h2 className="h2" data-rv style={cssVars({ "--d": 1 })}>
              The best interviewer your story ever had.
            </h2>
            <p data-rv style={cssVars({ "--d": 2 })}>
              {
                "Professional ghostwriters don't start by writing. They start by interviewing. They sit with you for hours, pull out the stories and shape them into chapters that sound like you."
              }
            </p>
            <p data-rv style={cssVars({ "--d": 3 })}>
              Cleo works the same way, on your schedule. She asks. You answer. She follows up on
              the part that matters and digs for the detail you forgot you remembered.
            </p>
            <p data-rv style={cssVars({ "--d": 4 })}>
              Then she writes the chapter, in your voice, in the order a reader wants to hear it.
            </p>
          </div>
          <div className="talk" ref={talkRef} data-rv="right">
            <div className="talk-head">
              <span className="orb">
                <Image src="/assets/icon.svg" alt="" width={53} height={53} />
              </span>
              <div>
                <div className="who">Cleo</div>
                <div className="role">Type or talk. She keeps up.</div>
              </div>
              <Wave />
            </div>
            {SAY.map((line, i) => {
              const Tag = line.kind === "note" ? "p" : "div";
              return (
                <Tag
                  key={i}
                  ref={(el: HTMLElement | null) => {
                    items.current[i] = el;
                  }}
                  className={`${line.className}${shown[i] ? " show" : ""}`}
                  data-say={line.kind}
                >
                  {line.text}
                </Tag>
              );
            })}
            {dots && (
              <span className="dots" style={dots}>
                <i />
                <i />
                <i />
              </span>
            )}
          </div>
        </div>
        <div className="traits">
          <div className="row cards-row row-cols-1 row-cols-md-2 row-cols-lg-4" data-stagger>
            {TRAITS.map((trait) => (
              <div className="col" key={trait.title}>
                <div className="trait" data-rv>
                  <Ico>{trait.icon}</Ico>
                  <h3>{trait.title}</h3>
                  <p>{trait.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
