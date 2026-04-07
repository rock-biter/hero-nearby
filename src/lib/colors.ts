/**
 * Metro Line color tokens for use in inline styles.
 *
 * These mirror the CSS custom properties defined in index.css so that
 * components using inline `style={}` stay in sync with the design system.
 * For Tailwind classes, use the standard utilities (e.g. `bg-primary`).
 */

/** Resolve a CSS custom property into an `hsl(…)` string usable in inline styles. */
function hsl(token: string) {
  return `hsl(var(--${token}))` as const;
}

export const colors = {
  /** Metro Red Line — primary actions, about-us accent */
  primary: hsl("primary"),
  /** Metro Blue Line — secondary/info, contact accent */
  secondary: hsl("secondary"),
  /** Metro Yellow Line — accent/warning, workshops accent */
  accent: hsl("accent"),
  /** Metro Green Line — success, follow-us accent */
  green: hsl("green"),
  /** Metro Orange Line — alternative */
  orange: hsl("orange"),
  /** Metro Purple Line — creative, videos accent */
  purple: hsl("purple"),

  background: hsl("background"),
  foreground: hsl("foreground"),
  muted: hsl("muted"),
  border: hsl("border"),
} as const;

export type ColorToken = keyof typeof colors;

/**
 * Hero section background — the light blue used behind the video.
 * Not part of the metro line system; kept as a one-off constant.
 */
export const HERO_BG = "#cfebfb";
