import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// Placeholder text logos — replace with real client names/logos when ready.
// Real companies & markets engaged across roles
const clients = [
  "Banseok Precision",
  "Inha University",
  "TEMELSU Int'l",
  "Limkokwing",
  "10 Global Markets",
  "B2B Distributors",
];

export default function LogoWall() {
  const { t } = useLanguage();
  return (
    <section className="py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-[#f0ece4]">
      <div className="max-w-screen-2xl mx-auto">
        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeIn}
          className="text-xs uppercase tracking-[0.25em] text-[#777] text-center mb-10"
        >
          {t({ en: "Experience Related", ko: "유관 산업" })}
        </motion.p>
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-x-6 gap-y-8 items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {clients.map((name, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              className="font-['Space_Grotesk'] text-lg md:text-xl text-[#2c2c2c]/60 hover:text-[#2c2c2c] transition-colors text-center tracking-wide"
            >
              {name}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}