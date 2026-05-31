import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import immigrationLogo from "@/assets/immigration-logo.png";
import topikLogo from "@/assets/topik-logo.png";
import seoulGlobalLogo from "@/assets/seoul-global-logo.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const credentials = [
  {
    title: { en: "E-7 Visa Holder", ko: "E-7 비자 보유자" },
    logo: immigrationLogo,
    alt: "Korea Immigration Service Logo",
  },
  {
    title: { en: "TOPIK Level 4 (Prep 5)", ko: "TOPIK 4급 (5급 준비)" },
    logo: topikLogo,
    alt: "TOPIK Logo",
  },
  {
    title: { en: "OASIS 4+ Trade Certificate", ko: "OASIS 4+ 무역 자격증" },
    logo: seoulGlobalLogo,
    alt: "Seoul Global Center Logo",
  },
];
export default function ResultsStrip() {
  const { t } = useLanguage();
  return (
    <section className="py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-white border-t border-b border-[#2c2c2c]/20">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {credentials.map((item, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              className="flex flex-col items-center justify-center gap-4 py-6"
            >
              <img src={item.logo} alt={item.alt} className="h-10 w-auto object-contain" />
              <p className="text-sm sm:text-base md:text-lg font-medium text-[#2c2c2c] leading-snug text-center">
                {t(item.title)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}