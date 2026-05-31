import React from "react";
import { motion } from "framer-motion";
import { Compass, Microscope, Handshake, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const principles = [
  {
    icon: Compass,
    title: { en: "Strategy before craft", ko: "기획이 먼저, 실행은 그 다음" },
    desc: {
      en: "Every pixel and word serves a sharper goal. I start with the why before designing the how.",
      ko: "모든 픽셀과 단어는 명확한 목적을 위해 존재합니다. 어떻게 할지 설계하기 전에 왜 하는지부터 시작합니다.",
    },
  },
  {
    icon: Microscope,
    title: { en: "Evidence over opinion", ko: "의견보다 증거" },
    desc: {
      en: "Data shapes decisions, not the loudest voice in the room. Test, learn, then double down.",
      ko: "회의실에서 가장 큰 목소리가 아닌 데이터가 결정을 이끕니다. 테스트하고, 배우고, 확신이 들면 집중합니다.",
    },
  },
  {
    icon: Handshake,
    title: { en: "Partnership over delivery", ko: "납품보다 파트너십" },
    desc: {
      en: "I work with teams, not for them. The best work happens when trust is mutual and feedback is honest.",
      ko: "팀을 위해서가 아니라 팀과 함께 일합니다. 신뢰가 상호적이고 피드백이 솔직할 때 최고의 결과가 나옵니다.",
    },
  },
  {
    icon: Sparkles,
    title: { en: "Beauty is functional", ko: "아름다움은 기능이다" },
    desc: {
      en: "Clean design and clear writing aren't decoration — they're how trust gets built at first glance.",
      ko: "깔끔한 디자인과 명확한 글은 장식이 아닙니다 — 첫인상에서 신뢰가 만들어지는 방식입니다.",
    },
  },
];

export default function WorkingPhilosophy() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12 bg-[#e9e5de]">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="mb-12 md:mb-16 max-w-3xl"
        >
          <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
            {t({ en: "Working philosophy", ko: "일하는 방식" })}
          </p>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight">
            {t({
              en: "Four principles guide every project.",
              ko: "모든 프로젝트를 이끄는 네 가지 원칙.",
            })}
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {principles.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div
                key={i}
                variants={fadeIn}
                className="bg-white/60 backdrop-blur-sm border border-[#2c2c2c]/10 rounded-lg p-8 md:p-10 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start gap-5">
                  <div className="shrink-0 w-12 h-12 rounded-full bg-[#2c2c2c] text-white flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#777] mb-2">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-['Space_Grotesk'] text-xl md:text-2xl mb-3">
                      {t(p.title)}
                    </h3>
                    <p className="font-light text-[#555] leading-relaxed">{t(p.desc)}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}