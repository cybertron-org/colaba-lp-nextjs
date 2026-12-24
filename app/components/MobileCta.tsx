"use client";

import { useEffect, useState } from "react";
import { APP_URL, useScroll } from "./motion";

/**
 * Phones only: a start button that shows once the hero's own button has scrolled away,
 * and hides again when the last page comes into view. While it shows, the header's
 * "Start free" steps aside so there is only one start button on screen.
 */
export default function MobileCta() {
  const [on, setOn] = useState(false);

  useScroll(() => {
    const heroBtn = document.querySelector(".hero .btn-primary");
    const start = document.getElementById("start");
    if (!heroBtn || !start) return;
    setOn(
      heroBtn.getBoundingClientRect().bottom < 0 &&
        start.getBoundingClientRect().top > window.innerHeight * 0.7,
    );
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("mcta-on", on);
    return () => root.classList.remove("mcta-on");
  }, [on]);

  return (
    <div className={`mcta${on ? " on" : ""}`}>
      <a className="btn btn-primary" href={APP_URL}>
        Start your book free
      </a>
    </div>
  );
}
