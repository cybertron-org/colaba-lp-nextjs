"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { useScroll } from "./motion";

const SIGNUP_URL = "https://write.colaba.ai/signup";

// Section ids on the home page
const LINKS = [
  { id: "cleo", label: "Meet Cleo" },
  { id: "how", label: "How it works" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

/** The site header. On the home page its links scroll to sections; on other pages they lead back to them. */
export default function Nav() {
  const bar = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(-1);
  const [open, setOpen] = useState(false);
  const home = usePathname() === "/";
  const to = (id: string) => (home ? `#${id}` : `/#${id}`);

  useScroll(() => {
    // Progress bar under the nav
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const done = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0;
    if (bar.current) bar.current.style.width = `${done}%`;

    // Highlight the link of the section being read: the last one that has passed the upper part of the screen
    const line = window.innerHeight * 0.4;
    let active = -1;
    LINKS.forEach((link, i) => {
      const section = document.getElementById(link.id);
      if (section && section.getBoundingClientRect().top <= line) active = i;
    });
    setCurrent(active);
  });

  return (
    <header className="nav">
      <div className="wrap nav-in">
        {home ? (
          <a className="nav-logo" href="#top" aria-label="Colaba, back to top">
            <Image src="/assets/logo-white.svg" alt="Colaba" width={238} height={77} preload />
          </a>
        ) : (
          <Link className="nav-logo" href="/" aria-label="Colaba home">
            <Image src="/assets/logo-white.svg" alt="Colaba" width={238} height={77} preload />
          </Link>
        )}

        <nav id="nav-links" className={open ? "nav-links open" : "nav-links"} aria-label="Sections">
          {LINKS.map((link, i) => (
            <a
              key={link.id}
              href={to(link.id)}
              aria-current={i === current ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a className="login-m" href={SIGNUP_URL}>
            Sign Up
          </a>
        </nav>

        <div className="nav-cta">
          <a className="login" href={SIGNUP_URL}>
            Sign Up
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
