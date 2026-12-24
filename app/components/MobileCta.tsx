"use client";

import { useState } from "react";
import { APP_URL, useScroll } from "./motion";

/** Phones only: a start button that follows the reader until the last page comes into view. */
export default function MobileCta() {
  const [on, setOn] = useState(false);

  useScroll(() => {
    const start = document.getElementById("start");
    if (!start) return;
    setOn(
      window.scrollY > 700 && start.getBoundingClientRect().top > window.innerHeight * 0.7,
    );
  });

  return (
    <div className={`mcta${on ? " on" : ""}`}>
      <a className="btn btn-primary" href={APP_URL}>
        Start your book free
      </a>
    </div>
  );
}
