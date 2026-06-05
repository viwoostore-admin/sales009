import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Briefcase, Globe2, TrendingUp, Handshake, Users, Target } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const highlights = [
  {
    icon: Briefcase,
    value: "25+",
    label: { en: "Sales & BD projects delivered", ko: "세일즈 & 사업 개발 프로젝트" },
    desc: {
      en: "End-to-end ownership from market entry to closing.",
      ko: "시장 진입부터 계약 체결까지 전 과정 책임.",
    },
  },
  {
    icon: Globe2,
    value: "10",
    label: { en: "Overseas markets opened", ko: "개척한 해외 시장" },
    desc: {
      en: "India, Vietnam, Türkiye, UK, Hungary, Spain, Poland, Mexico, Slovenia, Indonesia.",
      ko: "인도, 베트남, 튀르키예, 영국, 헝가리, 스페인, 폴란드, 멕시코, 슬로베니아, 인도네시아.",
    },
  },
  {
    icon: TrendingUp,
    value: "100%",
    label: { en: "YoY Sales Growth", ko: "전년 대비 매출 성장" },
    desc: {
      en: "Achieved in the Turkiye, UK, Slovenia, Mexico, Indonesia market within 12 months.",
      ko: "터키, 영국, 슬로베니아, 멕시코, 인도네시아 시장에서 12개월 내 달성.",
    },
  },
  {
    icon: Handshake,
    value: "13+",
    label: { en: "Distribution agreements signed", ko: "유통 계약 체결" },
    desc: {
      en: "Distributors, resellers, and strategic B2B alliances.",
      ko: "유통사, 리셀러, 전략적 B2B 제휴 포함.",
    },
  },
  {
    icon: Users,
    value: "6+",
    label: { en: "Enterprise leads (Exhibitions)", ko: "전시회 엔터프라이즈 리드" },
    desc: {
      en: "Several exhibition planning and executing experience from zero to actual partnership.",
      ko: "단일 전시회 참가에서 협업으로 이어지는 기획 및 실행 경험",
    },
  },
  {
    icon: Target,
    value: "5",
    label: { en: "Languages spoken", ko: "구사 언어" },
    desc: {
      en: "Russian, Kyrgyz, English, Korean (TOPIK 4), Turkish.",
      ko: "러시아어, 키르기스어, 영어, 한국어 (TOPIK 4), 튀르키예어.",
    },
  },
];

function CountUp({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [displayValue, setDisplayValue] = useState("");
  // Match leading digits and any suffix (e.g. "25+" → ["25", "+"], "38%" → ["38", "%"], "3x" → ["3", "x"])
  const match = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    if (!match) {
      setDisplayValue(value);
      return;
    }
    if (!isInView) {
      setDisplayValue(`0${match[2]}`);
      return;
    }

    const target = parseInt(match[1], 10);
    const suffix = match[2];
    const duration = 1400;
    const startTime = performance.now();

    function tick(timestamp) {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = progress * (2 - progress); // ease-out quad
      const current = Math.floor(eased * target);
      setDisplayValue(`${current}${suffix}`);
      if (progress < 1) requestAnimationFrame(tick);
      else setDisplayValue(value);
    }

    requestAnimationFrame(tick);
  }, [isInView]);

  return <span ref={ref}>{displayValue}</span>;
}

export default function ImpactHighlights() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-[#2c2c2c] text-[#f8f7f4]">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16 items-end"
        >
          <div>
            <p className="text-sm uppercase tracking-wider text-[#aaa] mb-4">
              {t({ en: "Impact Highlights", ko: "주요 성과" })}
            </p>
            <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight">
              {t({
                en: "Performance within 1.5 year",
                ko: "1년 6개월 이내의 실적",
              })}
            </h2>
          </div>
          <p className="font-light text-lg text-[#bbb] leading-relaxed">
            {t({
              en: "Selected results across B2B sales, global market expansion, and export operations — measured outcomes, not just activity.",
              ko: "B2B 영업, 글로벌 시장 개척 및 수출 운영 전반의 주요 성과 — 단순 활동이 아닌 측정 가능한 결과.",
            })}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-[#444]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {highlights.map((h, i) => {
            const Icon = h.icon;
            return (
              <motion.div
                key={i}
                variants={fadeIn}
                className="bg-[#2c2c2c] p-4 sm:p-8 md:p-10 hover:bg-[#363636] transition-colors"
              >
                <Icon size={20} className="text-[#aaa] mb-4 sm:mb-6" />
                <p className="font-['Space_Grotesk'] text-3xl sm:text-5xl md:text-6xl mb-2 text-[#f8f7f4]">
                  <CountUp value={h.value} />
                </p>
                <p className="text-[10px] sm:text-sm uppercase tracking-wider text-[#f8f7f4] mb-2">
                  {t(h.label)}
                </p>
                <p className="font-light text-[11px] sm:text-sm text-[#bbb] leading-relaxed line-clamp-4">
                  {t(h.desc)}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.p
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="text-xs text-[#888] mt-8 italic"
        >
        </motion.p>
      </div>
    </section>
  );
}