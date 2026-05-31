import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";

/**
 * Thin scroll-progress bar pinned to the very top of the viewport.
 * Uses a single transform on the bar (scaleX) — extremely cheap, runs on the compositor.
 */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.2,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#2c2c2c] z-[60] pointer-events-none"
      aria-hidden="true"
    />
  );
}