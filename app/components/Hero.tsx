"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Motes from "./Motes";
import { APP_URL, cssVars, isMoving, useTyper } from "./motion";
import { Arrow, Check, Words } from "./ui";

/* The open book: an answer becomes a written page. */
const PAGES = {
  smell: {
    chip: "The smell came up through the floorboards.",
    follow: "The smell came first. That goes on page one.",
    text: "Before the alarm, there was the smell. It came up through the floorboards the way heat does, slow and certain, filling the room before I was awake enough to name it. Yeast and warm flour, something almost sweet but not quite.",
  },
  bell: {
    chip: "I heard the shop bell first.",
    follow: "A bell before an alarm. That is your opening line.",
    text: "The bell woke me before the alarm ever could. One bright note from the shop door below, then my father’s voice saying good morning to someone I couldn’t see. By the time I found my slippers, the day had started without me.",
  },
  steps: {
    chip: "My father's footsteps on the stairs.",
    follow: "You counted his footsteps. Readers will hear them too.",
    text: "I knew my father by his footsteps before I knew the time. Down the stairs at a quarter to five, slow on the third step where the wood complained. I lay still and counted them, the way other children counted sheep.",
  },
};
type Key = keyof typeof PAGES;
const ORDER: Key[] = ["smell", "bell", "steps"];

const HEADLINE = "The book you keep promising yourself. Finally written,";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const [go, setGo] = useState(false);
  const [picked, setPicked] = useState<Key>("smell");
  const { shown, caret, type } = useTyper(PAGES.smell.text);

  // The demo plays by itself until the visitor picks an answer.
  const auto = useRef(true);
  const wait = useRef(0);

  const write = (key: Key, done?: () => void) => {
    setPicked(key);
    type(PAGES[key].text, 16, done);
  };

  useEffect(() => {
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => setGo(true));
    });
    const hero = heroRef.current;
    const book = bookRef.current;
    if (!hero || !book || !isMoving()) return () => cancelAnimationFrame(raf);

    let seen = true;
    let turn = 0;
    const play = () => {
      if (!auto.current || !seen) return;
      const key = ORDER[turn % ORDER.length];
      setPicked(key);
      type(PAGES[key].text, 16, () => {
        wait.current = window.setTimeout(() => {
          turn += 1;
          play();
        }, 4200);
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        const was = seen;
        seen = entries[0].isIntersecting;
        if (seen && !was && auto.current) {
          window.clearTimeout(wait.current);
          wait.current = window.setTimeout(() => {
            turn += 1;
            play();
          }, 800);
        }
        if (!seen) window.clearTimeout(wait.current);
      },
      { threshold: 0.2 },
    );
    io.observe(book);
    const start = window.setTimeout(play, 1700);

    // The book leans toward the pointer.
    const lean = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = book.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
      const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      book.style.setProperty("--ry", Math.max(-1, Math.min(1, dx)) * 5 + "deg");
      book.style.setProperty("--rx", Math.max(-1, Math.min(1, dy)) * -4 + "deg");
    };
    const settle = () => {
      book.style.setProperty("--ry", "0deg");
      book.style.setProperty("--rx", "0deg");
    };
    hero.addEventListener("pointermove", lean);
    hero.addEventListener("pointerleave", settle);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.clearTimeout(start);
      window.clearTimeout(wait.current);
      hero.removeEventListener("pointermove", lean);
      hero.removeEventListener("pointerleave", settle);
    };
  }, [type]);

  const pick = (key: Key) => {
    auto.current = false;
    window.clearTimeout(wait.current);
    write(key);
  };

  return (
    <section className="hero on-ink" id="hero" ref={heroRef}>
      <Motes />
      <div className="wrap">
        <div className="hero-top">
          <div>
            <div className="eyebrow" data-in>
              AI ghostwriting for people with a story
            </div>
            <h1
              className={`split${go ? " go" : ""}`}
              aria-label="The book you keep promising yourself. Finally written, in your own voice."
            >
              <Words text={HEADLINE} />
              <span className="w">
                <span className="voice" style={cssVars({ "--i": HEADLINE.split(" ").length })}>
                  in your own voice.
                  <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                    <path
                      d="M3 13 C 60 3, 110 18, 160 9 S 250 4, 297 11"
                      fill="none"
                      stroke="#f87846"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </h1>
          </div>
          <div className="hero-side">
            <p className="lead" data-in style={cssVars({ "--t": 650 })}>
              Colaba pairs you with <strong>Cleo</strong>, an AI interviewer who asks the right
              questions, remembers every answer and turns what you say into polished chapters. You
              talk. Your book gets written, one conversation at a time.
            </p>
            <div className="hero-cta" data-in style={cssVars({ "--t": 800 })}>
              <a className="btn btn-primary" href={APP_URL}>
                Start your book free
                <Arrow />
              </a>
              <a className="btn btn-ghost" href="#how">
                See how it works
              </a>
            </div>
            <p className="fine" data-in style={cssVars({ "--t": 950 })}>
              Free to start. No credit card.
            </p>
          </div>
        </div>
      </div>

      <div className="book-zone">
        <div className="glow" aria-hidden="true" />
        <div className="wrap">
          <div className="book-labels" aria-hidden="true" data-in style={cssVars({ "--t": 900 })}>
            <span>
              <b>You talk</b> to Cleo
            </span>
            <span>
              Cleo <b>writes the page</b>
            </span>
          </div>
          <div className="tilt">
            <div className="book" ref={bookRef}>
              <div className="page page-l">
                <div className="run-head">
                  <span>The conversation</span>
                  <span>What the Oven Kept</span>
                </div>
                <div className="cleo-row">
                  <Image className="cleo-face" src="/assets/icon.svg" alt="" width={53} height={53} />
                  <div>
                    <div className="who">Cleo</div>
                    <div className="role">Your interviewer</div>
                  </div>
                  <span className="live">Listening</span>
                </div>
                <div className="bubble">
                  {
                    "You grew up above your family's bakery. What did you notice in the morning, before you were fully awake?"
                  }
                </div>
                <div className="pick" id="pick-label">
                  Pick an answer
                </div>
                <div className="chips" role="group" aria-labelledby="pick-label">
                  {ORDER.map((key) => (
                    <button
                      key={key}
                      className="chip"
                      type="button"
                      aria-pressed={picked === key}
                      onClick={() => pick(key)}
                    >
                      {PAGES[key].chip}
                    </button>
                  ))}
                </div>
                <div className="bubble note" aria-live="polite">
                  {PAGES[picked].follow}
                </div>
              </div>
              <div className="page page-r">
                <div className="run-head">
                  <span>The page</span>
                  <span>Chapter one</span>
                </div>
                <div className="ch-label">CHAPTER 1</div>
                <div className="ch-title">{"Five O'Clock and the Floor Above"}</div>
                <p className="manuscript">
                  {shown}
                  {caret && <span className="caret" />}
                </p>
                <div className="stamp">
                  <Check />
                  Written from your answer
                </div>
                <div className="page-no">1</div>
              </div>
            </div>
          </div>
          <p className="book-cap">
            An example book, made up to show how Cleo works. Tap another answer and watch the page
            change.
          </p>
        </div>
      </div>
    </section>
  );
}
