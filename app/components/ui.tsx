import { Fragment, type ReactNode } from "react";
import { cssVars } from "./site";

export function Check({
  size = 14,
  stroke = "currentColor",
  width = 2,
}: {
  size?: number;
  stroke?: string;
  width?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M2.5 7.5l3 3 6-7"
        stroke={stroke}
        strokeWidth={width}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Arrow({ size = 18, back = false }: { size?: number; back?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d={back ? "M15 9H3M8 4L3 9l5 5" : "M3 9h12M10 4l5 5-5 5"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Amber rounded square holding a 24px line icon; pass the SVG shapes as children. */
export function Ico({ children }: { children: ReactNode }) {
  return (
    <span className="ico">
      <svg viewBox="0 0 24 24">{children}</svg>
    </span>
  );
}

/** Voice bars. Each bar gets its own rhythm. */
export function Wave() {
  return (
    <span className="wave" aria-hidden="true">
      {Array.from({ length: 14 }, (_, i) => (
        <i
          key={i}
          style={{
            animationDelay: `${(-(i * 0.13) % 1.1).toFixed(2)}s`,
            animationDuration: `${(0.8 + (i % 5) * 0.14).toFixed(2)}s`,
          }}
        />
      ))}
    </span>
  );
}

/** Words that rise into place: each word sits in a clipping `.w` wrapper. */
export function Words({ text, from = 0 }: { text: string; from?: number }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      <span className="w">
        <span style={cssVars({ "--i": from + i })}>{word}</span>
      </span>{" "}
    </Fragment>
  ));
}
