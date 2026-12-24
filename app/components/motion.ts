import { useCallback, useEffect, useRef, useState } from "react";

export { APP_URL, cssVars } from "./site";

/** False when the visitor prefers reduced motion (the layout script never added `anim`). */
export const isMoving = () =>
  document.documentElement.classList.contains("anim");

/** Runs `fn` once, the first time `el` scrolls into view. Returns a cancel function. */
export function onSeen(
  el: Element,
  fn: () => void,
  opts: IntersectionObserverInit = { threshold: 0.35 },
) {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) {
      io.disconnect();
      fn();
    }
  }, opts);
  io.observe(el);
  return () => io.disconnect();
}

/** A bag of timeouts and intervals that can all be cleared together on unmount. */
export function makeTimers() {
  const ids = new Set<number>();
  return {
    later(fn: () => void, ms: number) {
      const id = window.setTimeout(() => {
        ids.delete(id);
        fn();
      }, ms);
      ids.add(id);
      return id;
    },
    every(fn: () => void, ms: number) {
      const id = window.setInterval(fn, ms);
      ids.add(id);
      return id;
    },
    clear(id: number) {
      window.clearTimeout(id);
      window.clearInterval(id);
      ids.delete(id);
    },
    clearAll() {
      ids.forEach((id) => {
        window.clearTimeout(id);
        window.clearInterval(id);
      });
      ids.clear();
    },
  };
}

/** Calls `cb` on scroll and resize (once per frame), and once after mount. */
export function useScroll(cb: () => void) {
  const latest = useRef(cb);
  useEffect(() => {
    latest.current = cb;
  });
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      latest.current();
    };
    const request = () => {
      if (!raf) raf = requestAnimationFrame(run);
    };
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    request();
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(raf);
    };
  }, []);
}

/** Types text out letter by letter with a caret. Without motion the text appears at once. */
export function useTyper(initial: string) {
  const [shown, setShown] = useState(initial);
  const [caret, setCaret] = useState(false);
  const timers = useRef<{ tick?: number; caret?: number }>({});

  const type = useCallback(
    (text: string, speed: number, done?: () => void) => {
      const t = timers.current;
      window.clearInterval(t.tick);
      window.clearTimeout(t.caret);
      if (!isMoving()) {
        setShown(text);
        setCaret(false);
        done?.();
        return;
      }
      let i = 0;
      setShown("");
      setCaret(true);
      t.tick = window.setInterval(() => {
        i += 1;
        setShown(text.slice(0, i));
        if (i >= text.length) {
          window.clearInterval(t.tick);
          t.caret = window.setTimeout(() => setCaret(false), 900);
          done?.();
        }
      }, speed);
    },
    [],
  );

  useEffect(() => {
    const t = timers.current;
    return () => {
      window.clearInterval(t.tick);
      window.clearTimeout(t.caret);
    };
  }, []);

  return { shown, caret, type };
}
