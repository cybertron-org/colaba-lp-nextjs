"use client";

import { useEffect, useRef } from "react";
import { isMoving, onSeen } from "./motion";

const STATS = [
  { to: 7, label: "kinds of book, from memoir to novel" },
  { to: 1, label: "conversation for each chapter draft" },
  { to: 2, label: "ways to answer: type it or say it" },
  { to: 0, prefix: "$", label: "to start, with no card" },
];

/** A number that counts up the first time it is seen. */
function CountUp({ to, prefix = "" }: { to: number; prefix?: string }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !isMoving() || to === 0) return;
    let raf = 0;
    el.textContent = prefix + "0";
    const stop = onSeen(
      el,
      () => {
        const t0 = performance.now();
        const step = (now: number) => {
          const p = Math.min(1, (now - t0) / 900);
          el.textContent = prefix + Math.round(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(step);
        };
        step(t0);
      },
      { threshold: 0.6 },
    );
    return () => {
      stop();
      cancelAnimationFrame(raf);
      el.textContent = prefix + to;
    };
  }, [to, prefix]);

  return <b ref={ref}>{`${prefix}${to}`}</b>;
}

export default function Stats() {
  return (
    <section className="stats on-ink">
      <div className="wrap">
        <div className="stats-grid" data-stagger>
          {STATS.map((stat) => (
            <div className="stat" data-rv key={stat.label}>
              <CountUp to={stat.to} prefix={stat.prefix} />
              <span>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
