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
                  en: "My long-term goal is to become a senior international trade leader driving multi-regional business growth across CIS, Southeast Asia, Europe, and other emerging markets. Having opened 10 international markets from the ground up and built distributor networks across diverse regions, I want to continue expanding Korean companies' global footprint through strategic partnerships, market development, and sustainable export growth. What sets me apart is my ability to bridge cultures, languages, and business environments. With professional proficiency in English, Russian, Turkish, Kyrgyz, and Korean, I can communicate directly with partners across key trade corridors where strong local relationships often determine success. As I grow in my career, I aim to take on greater responsibility in international business strategy, lead regional expansion initiatives, and become a trusted partner in helping Korean manufacturers and trading companies compete successfully on the global stage.",
                  ko: "저의 목표는 특정 지역에 국한되지 않고 전 세계 시장에서 사업 성장을 이끌 수 있는 글로벌 무역 및 해외사업 전문가로 성장하는 것입니다. 지금까지 10개 해외 시장을 신규 개척하고 다양한 국가의 파트너 및 유통망을 구축하며 수출 사업을 확대해 온 경험을 바탕으로, 앞으로는 한국 기업의 글로벌 시장 확대와 지속적인 성장을 주도하는 역할을 수행하고자 합니다. 특히 영어, 러시아어, 터키어, 키르기스어, 한국어를 활용할 수 있는 언어 역량과 다양한 문화권에서 쌓아온 실무 경험을 바탕으로 국가와 시장을 연결하고 새로운 비즈니스 기회를 창출하는 데 강점을 가지고 있습니다. 이를 통해 기존 시장뿐만 아니라 신흥 시장에서도 경쟁력 있는 글로벌 파트너십을 구축하며 사업 성과를 만들어 나가고 싶습니다. 장기적으로는 해외 시장 전략 수립, 글로벌 파트너십 개발, 신규 시장 진출 및 수출 사업 확대를 총괄하는 전문가로 성장하여 한국 기업의 글로벌 경쟁력 강화와 세계 시장에서의 지속적인 성장에 기여하는 것이 저의 비전입니다.",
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
                  en: "Let's work together",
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
