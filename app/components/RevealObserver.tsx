"use client";

import { useEffect } from "react";
import { isMoving } from "./motion";

declare global {
  interface Window {
    __failsafe?: number;
  }
}

/** Things that arrive as you reach them: every [data-rv] element gets `.in` once it is in view. */
export default function RevealObserver() {
  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-rv]"));

    document.querySelectorAll("[data-stagger]").forEach((group) => {
      group.querySelectorAll<HTMLElement>("[data-rv]").forEach((el, i) => {
        el.style.setProperty("--d", String(i));
      });
    });

    let io: IntersectionObserver | undefined;
    if (isMoving()) {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
      );
      items.forEach((el) => io?.observe(el));
    } else {
      items.forEach((el) => el.classList.add("in"));
    }

    // Two frames later the hero is allowed to make its entrance.
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => root.classList.add("loaded"));
    });

    // Everything is wired up; entrances are safe to keep.
    window.clearTimeout(window.__failsafe);

    return () => {
      io?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
