"use client";

import { useEffect, useRef } from "react";
import { isMoving } from "./motion";

type Mote = { x: number; y: number; r: number; s: number; a: number; d: number };

/** Drifting embers on the ink covers. */
export default function Motes() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // React is running, so the "turn motion off if the page never starts" timer from the layout is not needed.
    clearTimeout(window.__failsafe);
    const c = ref.current;
    const ctx = c?.getContext("2d");
    if (!c || !ctx || !isMoving()) return;

    let w = 0;
    let h = 0;
    let on = false;
    let raf = 0;
    const size = () => {
      w = c.width = c.offsetWidth;
      h = c.height = c.offsetHeight;
    };
    size();
    const motes: Mote[] = Array.from({ length: 54 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 2.2,
      s: 0.1 + Math.random() * 0.32,
      a: 0.1 + Math.random() * 0.4,
      d: Math.random() * 6.28,
    }));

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
    window.addEventListener("resize", size);

    return () => {
      on = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
    };
  }, []);

  return <canvas ref={ref} className="motes" aria-hidden="true" />;
}
