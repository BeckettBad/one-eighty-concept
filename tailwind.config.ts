import type { Config } from "tailwindcss";

/* DESIGN TOKENS, single source of truth (see docs/DESIGN-AND-BUILD-ENGINE.md).
   Edit values here and in app/globals.css only. Never inline one-off values. */
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "var(--paper)",      /* gallery white */
        ink: "var(--ink)",          /* near-black text */
        wood: "var(--wood)",        /* warm wood accent */
        hairline: "var(--hairline)",/* rules and borders */
        faint: "var(--faint)",      /* secondary text */
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"],
      },
      spacing: {
        section: "clamp(6rem, 12vw, 10rem)", /* vertical rhythm between sections */
      },
      transitionTimingFunction: {
        gallery: "cubic-bezier(0.22, 1, 0.36, 1)", /* ease-out, the only curve */
      },
      transitionDuration: { reveal: "700ms" },
    },
  },
  plugins: [],
};
export default config;
