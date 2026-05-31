import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, Award, MapPin, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/lib/LanguageContext";
import { fadeUp as fadeIn, stagger, viewportOnce } from "@/lib/motion";

const degrees = [
  {
    period: "Sep 2019 — Aug 2023",
    degree: {
      en: "Bachelor of Business Administration (BBA), International Business and Trade",
      ko: "경영학 학사 (BBA), 국제통상학 전공",
    },
    school: { en: "Inha University 인하대학교", ko: "인하대학교 (Inha University)" },
    location: { en: "Incheon, South Korea", ko: "대한민국 인천" },
    logo: "https://media.base44.com/images/public/6a0fe4470ccbe765ba51fc72/9ef9236fc_Inha_Universitysvg.png",
    image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?q=80&w=1600&auto=format&fit=crop",
    description: {
      en: "Four-year degree focused on international business and trade — covering market entry, global commerce, marketing, and cross-border strategy.",
      ko: "국제 비즈니스 및 무역에 중점을 둔 4년제 학위 — 시장 진입, 글로벌 상거래, 마케팅, 국경 간 전략을 다룹니다.",
    },
    gpa: "GPA: 3.93 / 4.5",
    enables: [
      { en: "Market entry strategy", ko: "시장 진입 전략" },
      { en: "Overseas business development", ko: "해외 사업 개발" },
      { en: "International trade", ko: "국제무역" },
      { en: "Cross-border partnerships", ko: "국경 간 파트너십" },
    ],
  },
  {
    period: "2017 — 2018",
    degree: {
      en: "Foundation Year in Business Administration (Pre-BA)",
      ko: "경영학 예비 과정 (Pre-BA)",
    },
    school: { en: "Limkokwing University", ko: "Limkokwing 대학교" },
    location: { en: "Kuala Lumpur, Malaysia", ko: "말레이시아 쿠알라룸푸르" },
    logo: "https://media.base44.com/images/public/6a0fe4470ccbe765ba51fc72/4c5dcd0ba_limkokwing-university-logo-png_seeklogo-84264.png",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1600&auto=format&fit=crop",
    description: {
      en: "One-year preparatory program covering core business administration subjects ahead of the full bachelor's degree.",
      ko: "학사 과정 진학 전, 경영학 핵심 과목을 다룬 1년제 예비 과정.",
    },
    gpa: "GPA: 3.81 / 4.0",
    enables: [
      { en: "Business fundamentals", ko: "경영 기초" },
      { en: "Multicultural collaboration", ko: "다문화 협업" },
      { en: "English business communication", ko: "영어 비즈니스 커뮤니케이션" },
    ],
  },
];

const certifications = [
  {
    name: { en: "OASIS 4+ Export and Import Training", ko: "OASIS 4+ 수출입 무역 실무 과정" },
    issuer: { en: "Korea Trade-Investment Promotion Agency (KOTRA) / OASIS", ko: "OASIS" },
    year: "2026",
    enables: [
      { en: "Trade compliance", ko: "통관 규정 준수" },
      { en: "Export documentation", ko: "수출 서류 처리" },
    ],
  },
  {
    name: { en: "TOPIK Level 4", ko: "TOPIK 4급" },
    issuer: { en: "National Institute for International Education (Korea)", ko: "국립국제교육원" },
    year: "2024",
    enables: [
      { en: "Korean B2B negotiation", ko: "한국어 B2B 협상" },
      { en: "Cross-cultural operations", ko: "다문화 실무 운영" },
    ],
  },
  {
    name: { en: "Google Analytics (GA4) Certified", ko: "Google Analytics (GA4) 인증" },
    issuer: { en: "Google", ko: "Google" },
    year: "2023",
    enables: [
      { en: "Sales data analysis", ko: "영업 데이터 분석" },
      { en: "Demand forecasting", ko: "수요 예측" },
    ],
  },
  {
    name: { en: "B2B Sales & Account Management", ko: "B2B 영업 및 어카운트 관리" },
    issuer: { en: "Professional Training", ko: "전문 교육 과정" },
    year: "2022",
    enables: [
      { en: "Client acquisition", ko: "고객 발굴" },
      { en: "Channel growth", ko: "채널 성장" },
    ],
  },
];

export default function Education() {
  const { t } = useLanguage();

  return (
    <div className="bg-[#f8f7f4] min-h-screen">
      {/* Hero */}
      <section className="pt-32 pb-12 md:pt-40 md:pb-16 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
              {t({ en: "Education", ko: "학력" })}
            </p>
            <h1 className="font-['Space_Grotesk'] text-4xl md:text-6xl lg:text-7xl leading-tight mb-6 max-w-4xl">
              {t({
                en: "International Business & Trade",
                ko: "국제 비즈니스 및 무역" ,
              })}
            </h1>
            <p className="font-light text-lg md:text-xl text-[#444] max-w-3xl">
              {t({
                en: "Academic background focused on global market entry, B2B commerce, and cross-border trade operations.",
                ko: "글로벌 시장 진출, B2B 거래 및 국제 무역을 중심으로 전공하였습니다.",
              })}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Degrees */}
      <section className="py-12 md:py-16 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="flex items-center gap-3 mb-10"
          >
            <GraduationCap size={22} className="text-[#2c2c2c]" />
            <h2 className="font-['Space_Grotesk'] text-2xl md:text-3xl">
              {t({ en: "Degrees", ko: "학위" })}
            </h2>
          </motion.div>

          <motion.div
            className="space-y-6"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={stagger(0.12)}
          >
            {degrees.map((d, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden bg-white rounded-2xl border border-[#2c2c2c]/10 hover:border-[#2c2c2c]/30 transition-colors will-change-transform"
              >
                <div className="p-6 md:p-8">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#777] mb-3">
                      <span className="flex items-center gap-2">
                        <Calendar size={14} />
                        {d.period}
                      </span>
                      <span className="flex items-center gap-2">
                        <MapPin size={14} />
                        {t(d.location)}
                      </span>
                      {d.gpa && (
                        <span className="text-[#2c2c2c] font-medium">{d.gpa}</span>
                      )}
                    </div>

                    <div className="flex items-center gap-4 mb-3">
                      {d.logo && (
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-white border border-[#2c2c2c]/10 flex items-center justify-center p-2 shrink-0">
                          <img
                            src={d.logo}
                            alt={`${t(d.school)} logo`}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      )}
                      <h3 className="font-['Space_Grotesk'] text-2xl md:text-4xl font-semibold text-[#2c2c2c] leading-tight">
                        {t(d.school)}
                      </h3>
                    </div>
                    <p className="text-[#444] text-base md:text-lg mb-4">{t(d.degree)}</p>
                    <p className="text-[#666] leading-relaxed mb-5">{t(d.description)}</p>

                    <div className="pt-4 border-t border-[#2c2c2c]/10">
                      <p className="text-xs uppercase tracking-wider text-[#777] mb-3">
                        {t({ en: "Project expertise this enables", ko: "이를 통해 가능해진 프로젝트 역량" })}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {d.enables.map((h, j) => (
                          <span
                            key={j}
                            className="text-xs px-3 py-1.5 bg-[#2c2c2c] text-[#f8f7f4] rounded-full"
                          >
                            {t(h)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 md:py-16 px-4 sm:px-6 md:px-12 bg-[#e9e5de]">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="flex items-center gap-3 mb-10"
          >
            <Award size={22} className="text-[#2c2c2c]" />
            <h2 className="font-['Space_Grotesk'] text-2xl md:text-3xl">
              {t({ en: "Certifications", ko: "자격증" })}
            </h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={stagger(0.08)}
          >
            {certifications.map((c, i) => (
              <motion.div
                key={i}
                variants={fadeIn}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="p-6 bg-[#f8f7f4] rounded-2xl border border-[#2c2c2c]/10 hover:border-[#2c2c2c]/30 flex flex-col will-change-transform"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="font-medium text-base md:text-lg mb-1">{t(c.name)}</h3>
                    <p className="text-sm text-[#777]">{t(c.issuer)}</p>
                  </div>
                  <span className="text-xs text-[#777] whitespace-nowrap">{c.year}</span>
                </div>

                <div className="pt-4 border-t border-[#2c2c2c]/10 mt-auto">
                  <p className="text-xs uppercase tracking-wider text-[#777] mb-3">
                    {t({ en: "Applied in projects as", ko: "프로젝트 적용 분야" })}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {c.enables.map((h, j) => (
                      <span
                        key={j}
                        className="text-xs px-3 py-1.5 bg-white text-[#2c2c2c] rounded-full border border-[#2c2c2c]/15"
                      >
                        {t(h)}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA — see the work */}
      <section className="py-16 md:py-24 px-4 sm:px-6 md:px-12">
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
                {t({ en: "Redirection", ko: "실제 사례 보기" })}
              </p>
              <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl leading-tight">
                {t({
                  en: "Please follow click the button to see portfolio",
                  ko: "아래 버튼을 눌러 포트폴리오를 확인해 보세요",
                })}
              </h2>
            </div>
            <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="self-start md:self-auto">
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2 px-7 py-3.5 bg-[#2c2c2c] text-[#f8f7f4] text-sm uppercase tracking-wider hover:bg-black transition-colors rounded-full whitespace-nowrap"
              >
                {t({ en: "View portfolio", ko: "포트폴리오 보기" })}
                <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}