import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const disciplines = [
  {
    title: { en: "Business Development", ko: "사업 개발" },
    score: 90,
    summary: {
      en: "Identifying overseas opportunities, sourcing partners, and turning market research into closed deals.",
      ko: "해외 기회를 발굴하고, 파트너를 찾고, 시장 조사를 실제 계약으로 연결합니다.",
    },
    breakdown: [
      { label: { en: "Market Analysis", ko: "시장 분석" }, value: 92 },
      { label: { en: "Partner & Distributor Sourcing", ko: "파트너 & 유통사 발굴" }, value: 88 },
      { label: { en: "B2B Proposals", ko: "B2B 제안서" }, value: 86 },
      { label: { en: "Competitor Tracking", ko: "경쟁사 분석" }, value: 84 },
      { label: { en: "Stakeholder Meetings", ko: "이해관계자 미팅" }, value: 90 },
    ],
  },
  {
    title: { en: "Marketing", ko: "마케팅" },
    score: 87,
    summary: {
      en: "Multilingual campaigns and brand localization for CIS, Türkiye, and English-speaking markets.",
      ko: "CIS, 튀르키예, 영어권 시장을 위한 다국어 캠페인과 브랜드 현지화.",
    },
    breakdown: [
      { label: { en: "Marketing Strategy", ko: "마케팅 전략" }, value: 90 },
      { label: { en: "Brand Localization", ko: "브랜드 현지화" }, value: 92 },
      { label: { en: "Content Marketing", ko: "콘텐츠 마케팅" }, value: 88 },
      { label: { en: "SNS Growth", ko: "SNS 성장" }, value: 85 },
      { label: { en: "Campaign Planning", ko: "캠페인 기획" }, value: 84 },
    ],
  },
  {
    title: { en: "Cross-cultural Communication", ko: "다문화 커뮤니케이션" },
    score: 95,
    summary: {
      en: "Working across Russian, Kyrgyz, English, Korean, and Turkish — bridging language and culture in B2B contexts.",
      ko: "러시아어, 키르기스어, 영어, 한국어, 튀르키예어로 일하며, B2B 환경에서 언어와 문화를 잇습니다.",
    },
    breakdown: [
      { label: { en: "Multilingual Negotiation", ko: "다국어 협상" }, value: 95 },
      { label: { en: "Technical Translation", ko: "기술 번역" }, value: 88 },
      { label: { en: "Content Localization", ko: "콘텐츠 현지화" }, value: 92 },
      { label: { en: "Cross-border Account Mgmt", ko: "해외 어카운트 관리" }, value: 90 },
      { label: { en: "Cultural Adaptation", ko: "문화 적응력" }, value: 96 },
    ],
  },
];

function ScoreRadial({ score }) {
  const data = [{ name: "score", value: score, fill: "#2c2c2c" }];
  return (
    <div className="relative w-32 h-32">
      <ResponsiveContainer width="100%" height="100%">
        <RadialBarChart
          innerRadius="75%"
          outerRadius="100%"
          data={data}
          startAngle={90}
          endAngle={-270}
        >
          <PolarAngleAxis type="number" domain={[0, 100]} angleAxisId={0} tick={false} />
          <RadialBar
            background={{ fill: "#2c2c2c14" }}
            dataKey="value"
            cornerRadius={20}
            angleAxisId={0}
          />
        </RadialBarChart>
      </ResponsiveContainer>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="font-['Space_Grotesk'] text-3xl text-[#2c2c2c]">{score}</span>
        <span className="text-[10px] uppercase tracking-wider text-[#777]">/ 100</span>
      </div>
    </div>
  );
}

export default function ExpertiseBreakdown() {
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
            {t({ en: "Expertise breakdown", ko: "전문성 상세 분석" })}
          </p>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight max-w-3xl">
            {t({
              en: "A measured look at where I excel.",
              ko: "강점이 어디에 있는지 측정한 결과.",
            })}
          </h2>
        </motion.div>

        <motion.div
          className="space-y-6 md:space-y-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {disciplines.map((d, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              className="bg-white/60 backdrop-blur-sm border border-[#2c2c2c]/10 rounded-lg p-6 md:p-10 hover:shadow-lg transition-shadow duration-300"
            >
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
                {/* Left — radial + title */}
                <div className="md:col-span-4 flex md:flex-col items-center md:items-start gap-6">
                  <ScoreRadial score={d.score} />
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#777] mb-2">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="font-['Space_Grotesk'] text-2xl md:text-3xl mb-3">
                      {t(d.title)}
                    </h3>
                    <p className="font-light text-sm text-[#555] leading-relaxed max-w-xs">
                      {t(d.summary)}
                    </p>
                  </div>
                </div>

                {/* Right — proficiency bars */}
                <div className="md:col-span-8 space-y-4">
                  {d.breakdown.map((item, bi) => (
                    <div key={bi}>
                      <div className="flex justify-between items-baseline mb-2">
                        <span className="text-sm font-medium text-[#2c2c2c]">
                          {t(item.label)}
                        </span>
                        <span className="text-xs tabular-nums text-[#777]">{item.value}%</span>
                      </div>
                      <div className="h-[6px] w-full bg-[#2c2c2c]/10 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-[#2c2c2c] rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.value}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: bi * 0.08 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}