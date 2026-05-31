import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function SkillsCTA() {
  const { t } = useLanguage();
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12 bg-[#2c2c2c] text-white">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          className="flex flex-col items-center text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
        >
          <p className="text-sm uppercase tracking-wider text-[#aaa] mb-4">
            {t({ en: "See it in action", ko: "실제 작업 보기" })}
          </p>
          <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl mb-8 max-w-2xl">
            {t({
              en: "Skills are best understood through the work.",
              ko: "역량은 결과물을 통해 가장 잘 이해됩니다.",
            })}
          </h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-[#2c2c2c] text-sm uppercase tracking-wider hover:bg-white/90 transition-colors rounded-full"
            >
              {t({ en: "View Portfolio", ko: "포트폴리오 보기" })}
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-white text-white text-sm uppercase tracking-wider hover:bg-white hover:text-[#2c2c2c] transition-colors rounded-full"
            >
              {t({ en: "Get in touch", ko: "연락하기" })}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}