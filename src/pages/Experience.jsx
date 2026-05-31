import React from "react";
import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/lib/LanguageContext";
import AnimatedHeading from "@/components/motion/AnimatedHeading";
import ExperienceCard from "@/components/experience/ExperienceCard";
import { fadeUp as fadeIn, stagger, viewportOnce } from "@/lib/motion";

import { experiencesData as experiences } from "@/data/experienceData";

export default function Experience() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#f8f7f4] min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={stagger(0.1)}>
            <motion.p variants={fadeIn} className="text-sm uppercase tracking-wider text-[#777] mb-4">
              {t({ en: "Experience", ko: "경력" })}
            </motion.p>
            <AnimatedHeading
              as="h1"
              text={t({
                en: "Where I've worked and what I delivered.",
                ko: "근무한 곳과 만들어낸 성과.",
              })}
              className="font-['Space_Grotesk'] text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 max-w-4xl"
            />
            <motion.p variants={fadeIn} className="font-light text-lg md:text-xl text-[#444] max-w-3xl">
              {t({
                en: "A career built around overseas markets — combining marketing, sales, and multilingual client work to help companies grow beyond their home market.",
                ko: "해외 시장을 중심으로 쌓아온 커리어 — 마케팅, 영업, 다국어 고객 응대를 결합해 기업의 글로벌 성장을 돕습니다.",
              })}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-12 md:py-16 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="flex items-center gap-3 mb-10"
          >
            <Briefcase size={22} className="text-[#2c2c2c]" />
            <h2 className="font-['Space_Grotesk'] text-2xl md:text-3xl">
              {t({ en: "Roles", ko: "직무" })}
            </h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={stagger(0.1)}
            className="border-b border-[#2c2c2c]/15"
          >
            {experiences.map((e, i) => (
              <ExperienceCard key={i} exp={e} index={i} total={experiences.length} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          >
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-wider text-[#777] mb-3">
                {t({ en: "See the work", ko: "실제 작업 보기" })}
              </p>
              <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl leading-tight">
                {t({
                  en: "Curious what these roles produced in practice?",
                  ko: "이러한 경력이 실제로 어떤 결과물을 만들었는지 궁금하신가요?",
                })}
              </h2>
            </div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="self-start md:self-auto">
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[#2c2c2c] text-[#f8f7f4] text-sm uppercase tracking-wider hover:bg-black transition-colors rounded-full whitespace-nowrap"
              >
                {t({ en: "View portfolio", ko: "포트폴리오 보기" })}
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}