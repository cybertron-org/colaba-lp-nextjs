"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Motes from "./Motes";
import { APP_URL, cssVars, isMoving, makeTimers, onSeen, useTyper } from "./motion";
import { Arrow, Words } from "./ui";

const QUESTION = "What's the story you keep telling people at dinner?";

const FOOT_LINKS = [
  { href: "#cleo", label: "Meet Cleo" },
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
  { href: APP_URL, label: "Log in" },
];

/** The last page: the closing headline, Cleo's first question and the footer. */
export default function Closing() {
  const headRef = useRef<HTMLHeadingElement>(null);
  const askRef = useRef<HTMLQuoteElement>(null);
  const [go, setGo] = useState(false);
  const [started, setStarted] = useState(false);
  const { shown, caret, type } = useTyper(QUESTION);

  useEffect(() => {
    const head = headRef.current;
    const ask = askRef.current;
    if (!head || !ask) return;
    const timers = makeTimers();
    const stopHead = onSeen(head, () => setGo(true), { threshold: 0.6 });
    // Cleo's first question writes itself.
    const stopAsk = isMoving()
      ? onSeen(
          ask,
          () =>
            timers.later(() => {
              setStarted(true);
              type(QUESTION, 38);
            }, 500),
          { threshold: 0.8 },
        )
      : () => {};
    return () => {
      stopHead();
      stopAsk();
      timers.clearAll();
    };
  }, [type]);

  return (
    <footer className="last on-ink" id="start">
      <Motes />
      <div className="glow" aria-hidden="true" />
      <div className="wrap">
        <div className="last-grid">
          <div>
            <div className="eyebrow" data-rv>
              The last page
            </div>
            <h2
              ref={headRef}
              className={`split${go ? " go" : ""}`}
              aria-label="Your story has waited long enough."
            >
              <Words text="Your story has waited long enough." />
            </h2>
            <p className="lead" data-rv style={cssVars({ "--d": 2 })}>
              {
                "A year from now you'll have a book, or another year of meaning to write one. The difference is one conversation. Cleo asks the first question. You answer it. By the end, you have a chapter."
              }
            </p>
            <p className="fine" data-rv style={cssVars({ "--d": 3 })}>
              No credit card. No blank page. No writing experience needed.
            </p>
          </div>
          <div className="ask" data-rv="right">
            <div className="cleo-row">
              <span className="orb">
                <Image src="/assets/icon.svg" alt="" width={53} height={53} />
              </span>
              <div>
                <div className="who">Cleo</div>
                <div className="role">Your first question</div>
              </div>
            </div>
            <blockquote ref={askRef} className={started ? undefined : "wait"}>
              {shown}
              {caret && <span className="caret" />}
            </blockquote>
            <a className="btn btn-primary" href={APP_URL}>
              Answer Cleo
              <Arrow />
            </a>
          </div>
        </div>
        <div className="foot">
          <Image src="/assets/logo-white.svg" alt="Colaba" width={238} height={77} />
          <nav aria-label="Footer">
            {FOOT_LINKS.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <small>© 2026 Colaba.ai · AI ghostwriting for memoir and self-help authors</small>
        </div>
      </div>
    </footer>
  );
}
