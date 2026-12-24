"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { cssVars, isMoving } from "./motion";
import { Arrow } from "./ui";

type Spot = { x: number; y: number; t: string; l?: boolean };
type Step = {
  tab: string;
  title: string;
  desc: string;
  you: string;
  cleo: string;
  img: string;
  alt: string;
  spots: Spot[];
};

/* Label positions are in % of the screen image. */
const STEPS: Step[] = [
  {
    tab: "Idea",
    title: "Start with a rough idea",
    desc: "Say what the book is about in a sentence or two and choose the kind of book. Add old notes, documents or photos if you have them.",
    you: "Describe the book and pick one of seven kinds.",
    cleo: "Saves your idea and suggests a working title.",
    img: "/assets/step-idea.webp",
    alt: "The start screen: a box for your book idea and seven kinds of book to choose from",
    spots: [
      { x: 30, y: 44.5, t: "Your idea, in a sentence or two" },
      { x: 39.5, y: 58.5, t: "Seven kinds of book" },
      { x: 75.3, y: 94.4, l: true, t: "Start talking with Cleo" },
    ],
  },
  {
    tab: "Conversation",
    title: "Talk it through with Cleo",
    desc: "She asks one question at a time. Type or speak your answers. A panel beside the chat shows how much of your story she has.",
    you: "Answer in your own words, typed or spoken.",
    cleo: "Remembers every answer and tracks what the story still needs.",
    img: "/assets/step-talk.webp",
    alt: "A conversation with Cleo, with every part of the story marked complete at the side",
    spots: [
      { x: 35.3, y: 18, l: true, t: "Your answer" },
      { x: 24, y: 52, l: true, t: "Cleo follows up" },
      { x: 79.5, y: 86, t: "What she has so far" },
    ],
  },
  {
    tab: "Outline",
    title: "See the shape of the book",
    desc: "Your answers become a chapter-by-chapter outline. Rename, reorder, add or cut chapters before any writing starts.",
    you: "Rename, reorder, add or cut chapters.",
    cleo: "Builds the outline from what you told her.",
    img: "/assets/step-outline.webp",
    alt: "A generated outline with a chapter title, summary and story points",
    spots: [
      { x: 50, y: 21.3, t: "Your working title" },
      { x: 62.6, y: 64, t: "The story points for each chapter" },
      { x: 76, y: 94.4, l: true, t: "Ask Cleo to change it" },
    ],
  },
  {
    tab: "Chapter chat",
    title: "Talk through one chapter",
    desc: "Cleo asks about the scenes and details that belong on the page, and shows which points of the chapter are covered.",
    you: "Tell the scenes and details for this chapter.",
    cleo: "Ticks off each point of the chapter as you cover it.",
    img: "/assets/step-chapter-chat.webp",
    alt: "A chapter conversation with a list of covered points",
    spots: [
      { x: 35.3, y: 34, l: true, t: "Your memory of it" },
      { x: 24, y: 62, l: true, t: "Cleo asks for more" },
      { x: 78.2, y: 19, l: true, t: "Points covered" },
    ],
  },
  {
    tab: "Draft",
    title: "Read your chapter",
    desc: "The draft arrives as book pages. Edit any word by hand, or ask Cleo to rewrite, expand or tighten a passage.",
    you: "Read it, edit any word, ask for changes.",
    cleo: "Writes the chapter from your answers and makes the fixes you ask for.",
    img: "/assets/step-chapter.webp",
    alt: "A written chapter shown as a book page, with Cleo making two requested fixes",
    spots: [
      { x: 51.3, y: 48.4, t: "Your chapter, as a book page" },
      { x: 43.5, y: 23.8, t: "Edit by hand" },
      { x: 76.5, y: 63, t: "Cleo made both fixes" },
    ],
  },
  {
    tab: "Review",
    title: "Polish the whole book",
    desc: "Read the manuscript from start to finish and ask for book-wide changes to tone, consistency or wording.",
    you: "Read the manuscript and ask for book-wide changes.",
    cleo: "Proposes edits across chapters for you to accept or discard.",
    img: "/assets/step-review.webp",
    alt: "The whole-book review screen with all chapters listed",
    spots: [
      { x: 18.3, y: 16.3, l: true, t: "All your chapters" },
      { x: 53, y: 38, t: "Read it start to finish" },
      { x: 75.5, y: 45, t: "Ask for book-wide edits" },
    ],
  },
  {
    tab: "Finish",
    title: "Lay it out, add a cover, download",
    desc: "Preview your book laid out for print, choose a cover and download it as a PDF or Word file.",
    you: "Choose a cover and download your book.",
    cleo: "Lays the book out for print as a PDF or Word file.",
    img: "/assets/step-cover.webp",
    alt: "Three cover designs to choose from",
    spots: [
      { x: 37, y: 9.5, t: "Three covers to choose from" },
      { x: 36.5, y: 72.5, t: "Describe the look you want" },
    ],
  },
];

const two = (n: number) => `0${n}`.slice(-2);

/** Chapter three: a guided tour. It plays by itself while in view, pauses under the pointer,
    and hands over for good as soon as the visitor picks a step. */
export default function Tour() {
  const tourRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const handedOver = useRef(false);
  const [cur, setCur] = useState(0);
  const [swapped, setSwapped] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const step = STEPS[cur];

  const handOver = () => {
    handedOver.current = true;
    tourRef.current?.classList.remove("playing");
  };
  const show = (i: number, byVisitor = false) => {
    if (byVisitor) handOver();
    setSwapped(true);
    setCur((i + STEPS.length) % STEPS.length);
  };
  const openZoom = () => {
    handOver();
    setZoomed(true);
  };

  // Autoplay only while the panel is on screen.
  useEffect(() => {
    const tour = tourRef.current;
    const panel = panelRef.current;
    if (!tour || !panel || !isMoving()) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (!handedOver.current) tour.classList.toggle("playing", entries[0].isIntersecting);
      },
      { threshold: 0.55 },
    );
    io.observe(panel);
    return () => io.disconnect();
  }, []);

  // Keep the current tab in view on phones, without moving the page itself.
  useEffect(() => {
    const rail = railRef.current;
    const tab = tabRefs.current[cur];
    if (rail && tab && rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({ left: tab.offsetLeft - 18, behavior: isMoving() ? "smooth" : "auto" });
    }
  }, [cur]);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === "Escape") setZoomed(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [zoomed]);

  const onRailKey = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (cur + (e.key === "ArrowRight" ? 1 : -1) + STEPS.length) % STEPS.length;
    show(next, true);
    tabRefs.current[next]?.focus();
  };

  return (
    <section className="sec" id="how">
      <div className="wrap">
        <div className="how-head">
          <div>
            <div className="eyebrow" data-rv>
              Chapter three · How your book gets written
            </div>
            <h2 className="h2" data-rv style={cssVars({ "--d": 1 })}>
              From first idea to finished book.
            </h2>
          </div>
          <p className="lead" data-rv style={cssVars({ "--d": 2 })}>
            Seven steps, shown on real screens from Colaba. At every step you can see what you do
            and what Cleo does.
          </p>
        </div>
      </div>

      <div className="tour" ref={tourRef} data-rv>
        <div
          className="tour-rail"
          ref={railRef}
          role="tablist"
          aria-label="The seven steps"
          onKeyDown={onRailKey}
          onAnimationEnd={(e) => {
            if (e.animationName === "tabfill" && !handedOver.current) show(cur + 1);
          }}
        >
          {STEPS.map((s, n) => (
            <button
              key={s.tab}
              ref={(el) => {
                tabRefs.current[n] = el;
              }}
              className={`tab${n === cur ? " is-on" : ""}${n < cur ? " done" : ""}`}
              type="button"
              role="tab"
              aria-selected={n === cur}
              aria-controls="tour-panel"
              tabIndex={n === cur ? 0 : -1}
              onClick={() => show(n, true)}
            >
              <span className="tn">{two(n + 1)}</span>
              <span className="tl">{s.tab}</span>
              <i className="tp" />
            </button>
          ))}
        </div>

        <div className="tour-panel" id="tour-panel" role="tabpanel" ref={panelRef}>
          <div className={`tour-copy${swapped ? " swap" : ""}`} key={cur}>
            <div className="tour-num" aria-hidden="true">
              {two(cur + 1)}
            </div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
            <dl className="roles">
              <div>
                <dt>You</dt>
                <dd>{step.you}</dd>
              </div>
              <div>
                <dt>Cleo</dt>
                <dd>{step.cleo}</dd>
              </div>
            </dl>
            <div className="tour-nav">
              <button type="button" aria-label="Previous step" onClick={() => show(cur - 1, true)}>
                <Arrow back />
              </button>
              <button type="button" aria-label="Next step" onClick={() => show(cur + 1, true)}>
                <Arrow />
              </button>
              <span>{`Step ${cur + 1} of ${STEPS.length}`}</span>
            </div>
          </div>

          <div className="frame">
            <div className="frame-bar">
              <i />
              <i />
              <i />
              <span>write.colaba.ai</span>
              <button type="button" onClick={openZoom}>
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path
                    d="M8.5 1.5h4v4M5.5 12.5h-4v-4M12.5 1.5L8 6M1.5 12.5L6 8"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                Enlarge
              </button>
            </div>
            <div className="shots" onClick={openZoom}>
              {STEPS.map((s, n) => (
                <Image
                  key={s.img}
                  className={n === cur ? "is-on" : undefined}
                  src={s.img}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 1000px) 100vw, 900px"
                />
              ))}
              <div className="spots" aria-hidden="true" key={cur}>
                {step.spots.map((spot, k) => (
                  <span
                    key={spot.t}
                    className={`spot${spot.l ? " l" : ""}`}
                    style={cssVars({ left: `${spot.x}%`, top: `${spot.y}%`, "--k": k })}
                  >
                    <i />
                    <b>{spot.t}</b>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className={`zoom${zoomed ? " on" : ""}`}
        role="dialog"
        aria-label="Enlarged screen"
        aria-modal="true"
        onClick={() => setZoomed(false)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- shown at its natural size */}
        <img src={step.img} alt={zoomed ? step.alt : ""} />
        <p>Click anywhere or press Esc to close</p>
      </div>
    </section>
  );
}
