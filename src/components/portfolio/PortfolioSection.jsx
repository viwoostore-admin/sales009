import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import ProjectCard from "./ProjectCard";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

export default function PortfolioSection({ id, label, title, items, bg, showPlay }) {
  const { t } = useLanguage();
  if (!items || items.length === 0) return null;

  return (
    <section
      id={id}
      className="py-20 md:py-32 px-4 sm:px-6 md:px-12 relative scroll-mt-24"
      style={bg ? { backgroundColor: bg } : {}}
    >
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="mb-12"
        >
          <p className="text-sm uppercase tracking-wider text-[#777] mb-4">{t(label)}</p>
          <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl md:text-5xl mb-6">{t(title)}</h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          {items.map((item) => (
            <ProjectCard key={item.id} project={item} showPlay={showPlay} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}