"use client";

import { useEffect, useRef } from "react";

type Mote = { x: number; y: number; r: number; s: number; a: number; d: number };

/** Drifting embers on the ink covers. */
export default function Motes() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // React is running, so the "turn motion off if the page never starts" timer from the layout is not needed.
    clearTimeout(window.__failsafe);
    const c = ref.current;
    const ctx = c?.getContext("2d");
    // The embers hide nothing, so they only respect the reader's reduced-motion setting, not the
    // `anim` class (which the failsafe removes when a page is slow to start, e.g. a first dev compile).
    if (!c || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let w = 0;
    let h = 0;
    let on = false;
    let raf = 0;
    const motes: Mote[] = Array.from({ length: 54 }, () => ({
      x: 0,
      y: 0,
      r: 0.6 + Math.random() * 2.2,
      s: 0.1 + Math.random() * 0.32,
      a: 0.1 + Math.random() * 0.4,
      d: Math.random() * 6.28,
    }));
    const size = () => {
      const empty = !w || !h;
      w = c.width = c.offsetWidth;
      h = c.height = c.offsetHeight;
      // First real size (the canvas can measure 0 while its page is still hidden): scatter the embers
      if (empty)
        for (const p of motes) {
          p.x = Math.random() * w;
          p.y = Math.random() * h;
        }
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);

    const tick = () => {
      if (!on) return;
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "#febd43";
      for (const p of motes) {
        p.y -= p.s;
        p.d += 0.008;
        p.x += Math.sin(p.d) * 0.2;
        if (p.y < -6) {
          p.y = h + 6;
          p.x = Math.random() * w;
        }
        ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(p.d * 3));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver((entries) => {
      const was = on;
      on = entries[0].isIntersecting;
      if (on && !was) tick();
    });
    io.observe(c);

    return () => {
      on = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} className="motes" aria-hidden="true" />;
}
