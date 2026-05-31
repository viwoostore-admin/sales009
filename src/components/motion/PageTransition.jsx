import React from "react";
import { motion, AnimatePresence } from "framer-motion";

/**
 * Wraps each route in a lightweight fade+slide transition.
 * Uses `mode="wait"` so only one page is mounted at a time → no layout cost.
 * Animates only opacity + translateY → 60fps on the compositor.
 */
export default function PageTransition({ pathname, children }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}