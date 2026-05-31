import React from "react";
import { motion } from "framer-motion";
import { MapPin, Languages, Briefcase } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import portraitPic from "@/assets/portrait-picture.png";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const facts = [
  {
    icon: MapPin,
    label: { en: "Based in", ko: "거주지" },
    value: { en: "Seoul · Open to relocation", ko: "서울 · 이주 가능" },
  },
  {
    icon: Languages,
    label: { en: "Languages", ko: "언어" },
    value: { en: "Korean (Native) · English (Fluent)", ko: "한국어 (원어민) · 영어 (유창)" },
  },
  {
    icon: Briefcase,
    label: { en: "Currently", ko: "현재" },
    value: { en: "Senior Marketing Lead", ko: "시니어 마케팅 리드" },
  },
];

export default function PortraitSection() {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 items-center">
        {/* Portrait */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="md:col-span-5"
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-[#cecece]">
            <img
              src={portraitPic}
              alt="Portrait"
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Bio + facts */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="md:col-span-7"
        >
          <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
            {t({ en: "Hello", ko: "안녕하세요" })}
          </p>
          <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl mb-6 leading-tight">
            {t({
              en: "I'm a bilingual marketer & creative producer.",
              ko: "이중 언어 마케터이자 크리에이티브 프로듀서입니다.",
            })}
          </h2>
          <div className="space-y-4 font-light text-lg leading-relaxed text-[#444] mb-10 max-w-2xl">
            <p>
              {t({
                en: "Over the past 7+ years, I've built campaigns, films, and digital products for teams that care deeply about how their work shows up in the world.",
                ko: "지난 7년 이상, 결과물이 세상에 어떻게 비춰지는지 진지하게 고민하는 팀들을 위해 캠페인, 영상, 디지털 제품을 만들어 왔습니다.",
              })}
            </p>
            <p>
              {t({
                en: "I move easily between strategy, storytelling, and execution — translating ambitious ideas into work that's both measurable and memorable.",
                ko: "전략, 스토리텔링, 실행 사이를 자유롭게 오가며 — 야심찬 아이디어를 측정 가능하면서도 기억에 남는 작업으로 옮깁니다.",
              })}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#2c2c2c]/10">
            {facts.map((fact, i) => {
              const Icon = fact.icon;
              return (
                <div key={i}>
                  <Icon size={18} className="text-[#2c2c2c] mb-3" />
                  <p className="text-xs uppercase tracking-wider text-[#777] mb-1">
                    {t(fact.label)}
                  </p>
                  <p className="text-sm text-[#2c2c2c]">{t(fact.value)}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}