/**
 * Motion tokens. Durations are seconds (GSAP); `css` variants are for CSS and
 * Motion (framer-motion). Use these instead of ad-hoc numbers.
 *
 * Grammar: things arriving settle (expo-out), things leaving accelerate away
 * (power3.in), things that change place or colour travel on "cinema" (in-out).
 */
export const EASE = {
  enter: "settle",
  exit: "power3.in",
  travel: "cinema",
  linear: "none",
} as const;

export const BEZIER = {
  enter: [0.16, 1, 0.3, 1] as [number, number, number, number],
  exit: [0.55, 0, 0.75, 0.2] as [number, number, number, number],
  travel: [0.77, 0, 0.18, 1] as [number, number, number, number],
};

export const DUR = {
  tap: 0.15,
  state: 0.3,
  panel: 0.55,
  focal: 0.9,
  intro: 1.1,
} as const;

/**
 * Hero entrance cues (seconds from the start of the intro), per the brief.
 * The returning-visitor intro compresses all of them by `RETURN_SCALE`.
 */
export const INTRO = {
  preloaderExit: 0,
  field: 0.15,
  wall: 0.3,
  garment: 0.45,
  chrome: 0.65,
  info: 0.85,
  ticker: 1.1,
} as const;

export const RETURN_SCALE = 0.45;

export const VISITED_KEY = "gi.visited.v1";
