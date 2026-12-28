/**
 * What: shared framer-motion animation presets.
 * Data from: n/a (pure config, no external data).
 * Used by: every page component (Home, About, Experience, Projects, Contact,
 * Page404) — each spreads {...pageFade} onto its top-level wrapper so all
 * routes fade in identically on mount.
 */
export const pageFade = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0 },
  transition: { duration: 0.4, ease: [0.2, 0.7, 0.2, 1] },
};
