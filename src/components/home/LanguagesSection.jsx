import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const languages = [
  {
    flag: "https://media.base44.com/images/public/6a0fe4470ccbe765ba51fc72/83956685e_Flag_of_the_United_States.png",
    name: { en: "English", ko: "영어" },
    level: { en: "Fluent", ko: "유창함" },
    note: { en: "Business & negotiation", ko: "비즈니스 & 협상" },
    value: 100,
  },
  {
    flag: "https://media.base44.com/images/public/6a0fe4470ccbe765ba51fc72/62b94e48d_Flag_of_South_Koreasvg.png",
    name: { en: "Korean", ko: "한국어" },
    level: { en: "TOPIK Level 4", ko: "TOPIK 4급" },
    note: { en: "Intermediate–Advanced", ko: "중고급" },
    value: 75,
  },
  {
    flag: "https://media.base44.com/images/public/6a0fe4470ccbe765ba51fc72/3d1a321eb_Flag_of_Russiasvg.png",
    name: { en: "Russian", ko: "러시아어" },
    level: { en: "Fluent", ko: "유창함" },
    note: { en: "Native-level", ko: "원어민 수준" },
    value: 100,
  },
  {
    flag: "https://media.base44.com/images/public/6a0fe4470ccbe765ba51fc72/67599a8f7_Flag_of_Turkey.svg",
    name: { en: "Turkish", ko: "튀르키예어" },
    level: { en: "Professional", ko: "전문 수준" },
    note: { en: "Working proficiency", ko: "업무 능숙도" },
    value: 85,
  },
  {
    flag: "https://media.base44.com/images/public/6a0fe4470ccbe765ba51fc72/bfce141f2_Flag_of_Kyrgyzstansvg.png",
    name: { en: "Kyrgyz", ko: "키르기스어" },
    level: { en: "Fluent", ko: "유창함" },
    note: { en: "Native", ko: "원어민" },
    value: 100,
  },
];

export default function LanguagesSection() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-[#f0ece4]">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16 items-end"
        >
          <div>
            <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
              {t({ en: "Languages", ko: "언어" })}
            </p>
            <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight">
              {t({
                en: "Multilingual. Market-Ready.",
                ko: "다국어 역량. 글로벌 실무 경험.",
              })}
            </h2>
          </div>
          <p className="font-light text-lg text-[#444] leading-relaxed">
            {t({
              en: "Proficiency in different languages — built through academic and professional experience across international markets.",
              ko: "영어, 한국어, 러시아어, 터키어, 키르기스어 능력을 바탕으로, 해외 시장에서의 학업 및 실무 경험을 통해 역량을 쌓았습니다.",
            })}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {languages.map((lang, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              className={`bg-white/70 backdrop-blur-sm border border-[#2c2c2c]/10 rounded-lg p-6 hover:shadow-lg hover:border-[#2c2c2c]/30 transition-all flex flex-col justify-between ${
                lang.name.en === "Korean" ? "col-span-2 lg:col-span-1 order-first lg:order-none" : "col-span-1"
              }`}
            >
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-10 shrink-0 overflow-hidden rounded-sm shadow-sm border border-[#2c2c2c]/10">
                    <img
                      src={lang.flag}
                      alt={`${t(lang.name)} flag`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <div>
                    <h3 className="font-['Space_Grotesk'] text-xl mb-0.5 text-[#2c2c2c]">
                      {t(lang.name)}
                    </h3>
                    <p className="text-sm font-medium text-[#2c2c2c]">{t(lang.level)}</p>
                  </div>
                </div>
                <p className="text-xs text-[#777] mb-5">{t(lang.note)}</p>
              </div>
              <div className="h-[3px] w-full bg-[#2c2c2c]/10 overflow-hidden rounded-full">
                <motion.div
                  className="h-full bg-[#2c2c2c] rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${lang.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}