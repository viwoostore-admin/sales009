import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Award, GraduationCap } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const certifications = [
  {
    title: { en: "TOPIK Level 4 (Korean Proficiency)", ko: "TOPIK 4급 (한국어능력시험)" },
    issuer: "NIIED",
    year: "—",
  },
  {
    title: { en: "Google Analytics 4 — Self-certified", ko: "Google Analytics 4 — 자체 학습 인증" },
    issuer: "Google",
    year: "—",
  },
];

const education = [
  {
    degree: { en: "BBA in International Business", ko: "국제통상학 학사 (BBA)" },
    school: { en: "Inha University, Incheon", ko: "인하대학교, 인천" },
    year: "2019 — 2023",
  },
  {
    degree: { en: "Pre-BA in Business Administration", ko: "경영학 예비 과정 (Pre-BA)" },
    school: { en: "Limkokwing University, Kuala Lumpur", ko: "Limkokwing University, 쿠알라룸푸르" },
    year: "2017 — 2018",
  },
];

export default function Certifications() {
  const { t } = useLanguage();
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="mb-12 md:mb-16"
        >
          <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
            {t({ en: "Credentials", ko: "자격 & 학력" })}
          </p>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight max-w-3xl">
            {t({ en: "Certified, credentialed, curious.", ko: "인증, 학력, 그리고 끊임없는 호기심." })}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
          {/* Certifications */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="flex items-center gap-3 mb-6">
              <Award size={20} />
              <h3 className="font-['Space_Grotesk'] text-2xl">
                {t({ en: "Certifications", ko: "자격증" })}
              </h3>
            </div>
            <ul className="space-y-4">
              {certifications.map((cert, i) => (
                <li
                  key={i}
                  className="flex items-start justify-between gap-4 pb-4 border-b border-[#2c2c2c]/10"
                >
                  <div>
                    <p className="font-medium text-[#2c2c2c]">{t(cert.title)}</p>
                    <p className="text-sm text-[#777] mt-1">{cert.issuer}</p>
                  </div>
                  <span className="text-sm text-[#777] whitespace-nowrap">{cert.year}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Education */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap size={20} />
              <h3 className="font-['Space_Grotesk'] text-2xl">
                {t({ en: "Education", ko: "학력" })}
              </h3>
            </div>
            <ul className="space-y-4">
              {education.map((edu, i) => (
                <li
                  key={i}
                  className="flex items-start justify-between gap-4 pb-4 border-b border-[#2c2c2c]/10"
                >
                  <div>
                    <p className="font-medium text-[#2c2c2c]">{t(edu.degree)}</p>
                    <p className="text-sm text-[#777] mt-1">{t(edu.school)}</p>
                  </div>
                  <span className="text-sm text-[#777] whitespace-nowrap">{edu.year}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}