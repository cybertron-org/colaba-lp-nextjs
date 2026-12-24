import type { CSSProperties } from "react";

export const APP_URL = "https://write.colaba.ai/";

/** CSS custom properties for a `style` prop, e.g. cssVars({ "--d": 1 }). */
export const cssVars = (vars: Record<string, string | number>) =>
  vars as CSSProperties;
