"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { APP_URL, useScroll } from "./motion";

const LINKS = [
  { href: "#cleo", label: "Meet Cleo" },
  { href: "#how", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Nav() {
  const bar = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(-1);
  const [open, setOpen] = useState(false);

  useScroll(() => {
    // Progress bar under the nav
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const done = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    if (bar.current) bar.current.style.width = `${done}%`;

    // Highlight the link of the section being read: the last one that has passed the upper part of the screen
    const line = window.innerHeight * 0.4;
    let active = -1;
    LINKS.forEach((link, i) => {
      const section = document.querySelector(link.href);
      if (section && section.getBoundingClientRect().top <= line) active = i;
    });
    setCurrent(active);
  });

  return (
    <header className="nav">
      <div className="wrap nav-in">
        <a className="nav-logo" href="#top" aria-label="Colaba, back to top">
          <Image src="/assets/logo-white.svg" alt="Colaba" width={238} height={77} priority />
        </a>

        <nav id="nav-links" className={open ? "nav-links open" : "nav-links"} aria-label="Sections">
          {LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={i === current ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a className="login-m" href={APP_URL}>
            Log in
          </a>
        </nav>

        <div className="nav-cta">
          <a className="login" href={APP_URL}>
            Log in
          </a>
          <Link className="btn btn-primary" href="/contact">
            Contact Us
          </Link>
        </div>

        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d={open ? "M5 5l10 10M15 5L5 15" : "M3 6h14M3 10h14M3 14h14"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div className="progress" aria-hidden="true">
        <i ref={bar} />
      </div>
    </header>
  );
}
