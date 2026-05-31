import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Globe, TrendingUp, Megaphone, Box, Code, Briefcase, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const categories = [
  {
    icon: TrendingUp,
    title: { en: "B2B Sales", ko: "B2B 영업" },
    skills: [
      { en: "B2B Client Acquisition", ko: "B2B 고객 발굴" },
      { en: "Channel Revenue Management", ko: "채널 매출 관리" },
      { en: "Contract Negotiation", ko: "계약 협상" },
      { en: "Sales Forecasting", ko: "영업 예측" },
      { en: "Account Management", ko: "어카운트 관리" },
    ],
  },
  {
    icon: Briefcase,
    title: { en: "Business Development", ko: "사업 개발" },
    skills: [
      { en: "Market Research & Analysis", ko: "시장 조사 & 분석" },
      { en: "Go-to-Market Strategy", ko: "GTM 전략" },
      { en: "Partner & Distributor Sourcing", ko: "파트너 & 유통사 발굴" },
      { en: "B2B Proposals", ko: "B2B 제안서" },
      { en: "Competitor Tracking", ko: "경쟁사 분석" },
    ],
  },
  {
    icon: Globe,
    title: { en: "Global Market Entry", ko: "글로벌 시장 진출" },
    skills: [
      { en: "Multi-region Expansion", ko: "다지역 시장 진출" },
      { en: "Cross-cultural Negotiation", ko: "다문화 협상" },
      { en: "Localization Strategy", ko: "현지화 전략" },
      { en: "Pipeline Building", ko: "파이프라인 구축" },
      { en: "Cold Outreach", ko: "콜드 아웃리치" },
    ],
  },
  {
    icon: Code,
    title: { en: "Web Development", ko: "웹 개발" },
    skills: [
      { en: "React / SolidJS / Astro", ko: "React / SolidJS / Astro" },
      { en: "Landing Pages & Microsites", ko: "랜딩 페이지 & 마이크로사이트" },
      { en: "SEO & Core Web Vitals", ko: "SEO & Core Web Vitals" },
      { en: "Responsive Design", ko: "반응형 디자인" },
      { en: "Campaign Sites", ko: "캠페인 사이트" },
    ],
  },
  {
    icon: Megaphone,
    title: { en: "Marketing", ko: "마케팅" },
    skills: [
      { en: "Digital Marketing Strategy", ko: "디지털 마케팅 전략" },
      { en: "Performance Ads (Meta/Google)", ko: "퍼포먼스 광고 (Meta/Google)" },
      { en: "Content & Social Media", ko: "콘텐츠 & 소셜 미디어" },
      { en: "Brand Localization", ko: "브랜드 현지화" },
      { en: "Analytics (GA4/Mixpanel)", ko: "데이터 분석 (GA4/Mixpanel)" },
    ],
  },
  {
    icon: Box,
    title: { en: "Export Operations", ko: "수출 실무" },
    skills: [
      { en: "Export Documentation", ko: "수출 서류" },
      { en: "Customs Clearance", ko: "통관 절차" },
      { en: "Logistics Coordination", ko: "물류 조율" },
      { en: "Trade Compliance", ko: "통관 규정 준수" },
      { en: "Accounts Receivable", ko: "매출채권 관리" },
    ],
  },
];

export default function SkillsSnapshot() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12 bg-[#f8f7f4]">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14 md:mb-20"
        >
          <div>
            <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
              {t({ en: "Skills", ko: "역량" })}
            </p>
            <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight">
              {t({ en: "What I bring to the table.", ko: "제가 가진 역량들." })}
            </h2>
          </div>
          <div className="flex md:items-end md:justify-end">
            <Link
              to="/skills"
              className="rounded-full border border-[#2c2c2c] py-4 px-7 inline-flex items-center gap-3 text-sm uppercase tracking-wider hover:bg-[#2c2c2c] hover:text-[#f8f7f4] transition-colors group self-start md:self-auto"
            >
              {t({ en: "See full skills", ko: "전체 역량 보기" })}
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-8"
        >
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={i}
                variants={fadeIn}
                className="group bg-white rounded-2xl border border-[#2c2c2c]/10 p-6 md:p-7 hover:border-[#2c2c2c]/40 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-11 h-11 rounded-full bg-[#2c2c2c] text-[#f8f7f4] flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon size={18} />
                </div>
                <h3 className="font-['Space_Grotesk'] text-xl mb-4 text-[#2c2c2c]">
                  {t(cat.title)}
                </h3>
                <ul className="space-y-2.5">
                  {cat.skills.map((s, j) => (
                    <li
                      key={j}
                      className="text-sm text-[#555] flex items-start gap-2 leading-relaxed"
                    >
                      <span className="w-1 h-1 rounded-full bg-[#2c2c2c]/40 mt-2 flex-shrink-0" />
                      {t(s)}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}