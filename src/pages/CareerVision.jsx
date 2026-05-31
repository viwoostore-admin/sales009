import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import AnimatedHeading from "@/components/motion/AnimatedHeading";
import { fadeUp as fadeIn, stagger } from "@/lib/motion";

export default function CareerVision() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#f8f7f4] min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={stagger(0.1)}>
            <motion.p variants={fadeIn} className="text-sm uppercase tracking-wider text-[#777] mb-4">
              {t({ en: "Career Vision", ko: "커리어 비전" })}
            </motion.p>
            <AnimatedHeading
              as="h1"
              text={t({
                en: "Where I'm heading.",
                ko: "제가 나아가는 방향.",
              })}
              className="font-['Space_Grotesk'] text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 max-w-4xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Vision statement */}
      <section className="pb-24 md:pb-36 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={stagger(0.12)}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20"
          >
            {/* Left — thin vertical rule + label */}
            <motion.div variants={fadeIn} className="lg:col-span-3">
              <div className="border-t border-[#2c2c2c]/15 pt-6">
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#777]">
                  — {t({ en: "Vision Statement", ko: "비전 선언" })}
                </p>
              </div>
            </motion.div>

            {/* Right — the text */}
            <motion.div variants={fadeIn} className="lg:col-span-9">
              <p className="font-light text-lg md:text-xl leading-relaxed text-[#444] max-w-4xl">
                {t({
                  en: "My career goal is to become a senior international trade specialist managing multi-regional export operations across CIS, Southeast Asia, and Europe. With a foundation built on opening 10 international markets from scratch, managing cross-border distributor networks, and operating within Korea's manufacturing and trading sector, I am committed to building a long-term career in Korea's global business landscape. I bring a rare combination of multilingual capabilities — English, Russian, Turkish, Kyrgyz, and Korean — that directly supports trade corridors underserved by most candidates. My vision is to grow into a role where I can lead international market strategy, develop high-value global partnerships, and contribute to expanding Korean companies' presence in emerging and established markets alike.",
                  ko: "저의 커리어 목표는 CIS, 동남아시아, 유럽을 아우르는 다지역 수출 업무를 총괄하는 글로벌 무역 전문가로 성장하는 것입니다. 10개의 해외 시장을 직접 개척하고, 국가별 유통망을 구축하며, 한국 제조·무역 분야에서 실무 경험을 쌓아온 저는 한국에서 장기적인 커리어를 이어가고자 합니다. 영어, 러시아어, 터키어, 키르기스어, 한국어를 구사하는 다국어 역량은 일반적인 지원자들이 접근하기 어려운 교역 루트에서 직접적인 강점이 됩니다. 글로벌 시장 전략을 주도하고, 고부가가치 파트너십을 구축하며, 한국 기업의 해외 시장 확대에 실질적으로 기여하는 전문가로 성장하는 것이 저의 비전입니다.",
                })}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Subtle divider + CTA to Contact */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12 border-t border-[#2c2c2c]/10">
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
                {t({ en: "Let's connect", ko: "연락하기" })}
              </p>
              <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl leading-tight">
                {t({
                  en: "Interested in working together?",
                  ko: "함께 일해 보시겠습니까?",
                })}
              </h2>
            </div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="self-start md:self-auto">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[#2c2c2c] text-[#f8f7f4] text-sm uppercase tracking-wider hover:bg-black transition-colors rounded-full whitespace-nowrap"
              >
                {t({ en: "Contact Point", ko: "연락 포인트" })}
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
