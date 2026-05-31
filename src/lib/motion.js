// Centralized motion primitives for the portfolio.
// All animations use only `transform` + `opacity` (GPU-composited) for 60fps.
// Reduced-motion users get instant transitions automatically via prefers-reduced-motion.

const EASE = [0.22, 1, 0.36, 1]; // smooth easeOutExpo-ish

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

export const fadeUpSm = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: EASE } },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
};

export const fadeRight = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: EASE } },
};

export const stagger = (delay = 0.08) => ({
  hidden: { opacity: 1 },
  visible: { opacity: 1, transition: { staggerChildren: delay, delayChildren: 0.05 } },
});

// Hero text — split letter-reveal-lite (word level for performance)
export const wordContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } },
};

export const wordItem = {
  hidden: { opacity: 0, y: "100%" },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

// Shared viewport config — fires once, slightly before element enters
export const viewportOnce = { once: true, margin: "-80px" };

// Standard tap/hover feedback for interactive elements
export const hoverLift = {
  whileHover: { y: -4, transition: { duration: 0.25, ease: EASE } },
  whileTap: { scale: 0.98 },
};