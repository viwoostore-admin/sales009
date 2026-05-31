import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Globe, Briefcase, Megaphone, Code, Box, TrendingUp, MapPin } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

export default function Skills() {
  const { t } = useLanguage();

  const groups = [
    {
      icon: TrendingUp,
      label: { en: "B2B Sales & Negotiation", ko: "B2B 세일즈 & 협상" },
      items: [
        { name: { en: "B2B Client Acquisition", ko: "B2B 고객 발굴" }, level: { en: "Expert", ko: "전문가" }, value: 95 },
        { name: { en: "Contract Negotiation", ko: "계약 협상" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Account Management", ko: "어카운트 관리" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Sales Forecasting", ko: "영업 예측" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Pricing Strategy", ko: "가격 전략" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
      ],
    },
    {
      icon: Briefcase,
      label: { en: "Business Development", ko: "사업 개발" },
      items: [
        { name: { en: "Market Analysis", ko: "시장 분석" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Business Strategy", ko: "사업 전략" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Partner & Distributor Sourcing", ko: "파트너 & 유통사 발굴" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "B2B Proposals", ko: "B2B 제안서" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Cross-cultural Comms", ko: "다문화 커뮤니케이션" }, level: { en: "Expert", ko: "전문가" }, value: 95 },
      ],
    },
    {
      icon: Globe,
      label: { en: "Global Market Entry", ko: "글로벌 시장 진출" },
      description: {
        en: "Skills proven by opening 10 markets at Banseok — India, Vietnam, Türkiye, UK, Hungary, Spain, Poland, Mexico, Slovenia, Indonesia.",
        ko: "반석에서 10개 시장 개척으로 입증된 역량 — 인도, 베트남, 튀르키예, 영국, 헝가리, 스페인, 폴란드, 멕시코, 슬로베니아, 인도네시아.",
      },
      items: [
        { name: { en: "Cold Outreach & Lead Generation", ko: "콜드 아웃리치 & 리드 발굴" }, level: { en: "Expert", ko: "전문가" }, value: 95 },
        { name: { en: "Distributor & Partner Sourcing", ko: "유통사 & 파트너 발굴" }, level: { en: "Expert", ko: "전문가" }, value: 95 },
        { name: { en: "Multi-region Market Entry", ko: "다지역 시장 진출" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Cross-cultural Negotiation", ko: "다문화 협상" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Pipeline Building & CRM", ko: "파이프라인 구축 & CRM" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
      ],
    },
    {
      icon: Code,
      label: { en: "Web Development", ko: "웹 개발" },
      description: {
        en: "Building high-performance landing pages, campaign sites, and microsites to support global sales and marketing efforts.",
        ko: "글로벌 세일즈 및 마케팅을 지원하기 위한 고성능 랜딩 페이지, 캠페인 사이트, 마이크로사이트를 구축합니다.",
      },
      items: [
        { name: { en: "React / SolidJS / Astro", ko: "React / SolidJS / Astro" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Landing Page Development", ko: "랜딩 페이지 개발" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Campaign & Microsite Build", ko: "캠페인 & 마이크로사이트 제작" }, level: { en: "Proficient", ko: "능숙" }, value: 78 },
        { name: { en: "SEO & Core Web Vitals (90+)", ko: "SEO & Core Web Vitals (90+)" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Corporate Website", ko: "기업 웹사이트" }, level: { en: "Proficient", ko: "능숙" }, value: 78 },
      ],
    },
    {
      icon: Megaphone,
      label: { en: "Marketing", ko: "마케팅" },
      items: [
        { name: { en: "Digital Marketing Strategy", ko: "디지털 마케팅 전략" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Performance Ads (Meta/Google)", ko: "퍼포먼스 광고 (Meta/Google)" }, level: { en: "Proficient", ko: "능숙" }, value: 78 },
        { name: { en: "Content & Social Media", ko: "콘텐츠 & 소셜 미디어" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Brand Localization", ko: "브랜드 현지화" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Analytics (GA4/Mixpanel)", ko: "데이터 분석 (GA4/Mixpanel)" }, level: { en: "Proficient", ko: "능숙" }, value: 78 },
      ],
    },
    {
      icon: Box,
      label: { en: "Export Operations", ko: "수출 실무" },
      items: [
        { name: { en: "Export Documentation & Customs", ko: "수출 서류 & 통관" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Logistics Coordination", ko: "물류 조율" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Inventory Management", ko: "재고 관리" }, level: { en: "Advanced", ko: "고급" }, value: 88 },
        { name: { en: "Accounts Receivable Monitoring", ko: "매출채권 관리" }, level: { en: "Proficient", ko: "능숙" }, value: 78 },
        { name: { en: "Trade Compliance", ko: "통관 규정 준수" }, level: { en: "Expert", ko: "전문가" }, value: 95 },
      ],
    },
  ];

  return (
    <div className="bg-[#f8f7f4]">
      {/* Hero */}
      <section className="pt-28 md:pt-40 pb-12 md:pb-16 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
              {t({ en: "Skills & Competencies", ko: "역량 & 전문성" })}
            </p>
            <h1 className="font-['Space_Grotesk'] text-4xl sm:text-5xl md:text-7xl mb-6 leading-tight">
              {t({ en: "Global B2B Sales & Market Expansion Skills", ko: "글로벌 B2B 영업 및 해외 시장 개척 역량 요약" })}
            </h1>
            <p className="font-light text-lg max-w-2xl leading-relaxed">
              {t({
                en: "B2B sales execution and market expansion, five languages, hands-on overseas marketing, business development, web development, and the tools to turn market research into measurable revenue growth.",
                ko: "B2B 세일즈 및 해외 시장 개척, 5개국어 구사 능력, 현장 중심의 해외 마케팅, 비즈니스 개발 및 웹 개발 기술을 보유하고 있습니다. 철저한 시장 조사를 바탕으로 실질적인 매출 성장을 도출합니다.",
              })}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Skills grid */}
      <section className="pb-20 md:pb-32 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {groups.map((group, gi) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={gi}
                  variants={fadeIn}
                  className="bg-[#e9e5de] border border-[#2c2c2c]/10 rounded-lg p-6 md:p-8 hover:shadow-lg transition-shadow duration-300"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full border border-[#2c2c2c] flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-2xl">{t(group.label)}</h3>
                  </div>
                  {group.description && (
                    <p className="text-sm text-[#555] leading-relaxed mb-6 font-light">
                      {t(group.description)}
                    </p>
                  )}
                  <div className="space-y-5">
                    {group.items.map((item, i) => (
                      <div key={i}>
                        <div className="flex justify-between items-baseline mb-2 gap-3">
                          <span className="font-medium min-w-0 truncate">{t(item.name)}</span>
                          <span className="text-xs uppercase tracking-wider text-[#777] whitespace-nowrap">{t(item.level)}</span>
                        </div>
                        <div className="h-[2px] w-full bg-[#2c2c2c]/10 overflow-hidden">
                          <motion.div
                            className="h-full bg-[#2c2c2c]"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.value}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}