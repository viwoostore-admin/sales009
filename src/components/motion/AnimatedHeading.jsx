import React from "react";
import { motion } from "framer-motion";
import { wordContainer, wordItem, viewportOnce } from "@/lib/motion";

/**
 * AnimatedHeading — word-by-word reveal for display headings.
 * Performance: only animates `transform` + `opacity`, words rendered as inline-blocks
 * inside an `overflow-hidden` mask so the GPU handles the slide.
 */
export default function AnimatedHeading({ text, className = "", as = "h1" }) {
  const Tag = motion[as] || motion.h1;
  const words = String(text || "").split(" ");

  return (
    <Tag
      className={className}
      variants={wordContainer}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden align-bottom pb-2 -mb-2"
          style={{ marginRight: "0.25em" }}
        >
          <motion.span variants={wordItem} className="inline-block">
            {w}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}