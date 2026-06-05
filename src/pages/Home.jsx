import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, ArrowDownRight, Download } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { useLanguage } from "@/lib/LanguageContext";
import ResultsStrip from "@/components/home/ResultsStrip";
import LanguagesSection from "@/components/home/LanguagesSection";
import ImpactHighlights from "@/components/home/ImpactHighlights";
import TechToolsHome from "@/components/home/TechToolsHome";
import LogoWall from "@/components/home/LogoWall";
import WhatIDo from "@/components/home/WhatIDo";
import { projectsData } from "@/data/projectsData";
import ProjectCard from "@/components/portfolio/ProjectCard";

// Credential Logos
import immigrationLogo from "@/assets/immigration-logo.png";
import seoulGlobalLogo from "@/assets/seoul-global-logo.png";
import topikLogo from "@/assets/topik-logo.png";
import portraitPic from "@/assets/portrait-picture.png";

export default function Home() {
  const { t } = useLanguage();
  const [showCvModal, setShowCvModal] = useState(false);

  const { data: featuredProjects = [] } = useQuery({
    queryKey: ["projects", "featured"],
    queryFn: async () => {
      const localFeatured = projectsData.filter((p) => p.featured);
      try {
        const dbFeatured = await Promise.race([
          base44.entities.Project.filter({ featured: true }, "order", 4),
          new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 1200))
        ]);
        const merged = [...localFeatured];
        if (dbFeatured && Array.isArray(dbFeatured)) {
          dbFeatured.forEach((p) => {
            if (!merged.some((mp) => mp.id === p.id)) {
              merged.push(p);
            }
          });
        }
        return merged.slice(0, 4);
      } catch (e) {
        console.warn("Base44 query failed for featured projects, falling back to local:", e);
        return localFeatured.slice(0, 4);
      }
    },
    initialData: projectsData.filter((p) => p.featured).slice(0, 4),
    staleTime: 1000 * 60 * 30, // 30 mins
    gcTime: 1000 * 60 * 60,    // 1 hr
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
  const heroRef = useRef(null);

  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12 } },
  };

  return (
    <div className="bg-gradient-to-r from-[#d9d9d9] via-[#e7e7e7] to-[#f8f7f4] dark:bg-none dark:bg-[#1f2227]">
      {/* Hero Section — recruiter-first: clear positioning, role, proof points, CTAs */}
      <header
        className="min-h-screen md:min-h-screen flex flex-col justify-center relative overflow-hidden pt-28 pb-16 md:pt-32 md:pb-24 px-4 sm:px-6 md:px-12"
        ref={heroRef}
      >
        {/* Right half background block */}
        <div className="hidden md:block absolute inset-y-0 right-0 left-1/2 bg-white dark:bg-[#151619]" />
        <div className="hidden md:block absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-gray-300 dark:hidden z-10" />
        <div className="max-w-screen-2xl mx-auto w-full h-full grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 md:gap-0 items-stretch relative z-10">
          {/* Left — positioning + CTAs */}
          <div className="md:pr-12 order-2 md:order-1 text-center md:text-left flex flex-col items-center md:items-start">
            <motion.h1
              className="font-['Space_Grotesk'] tracking-normal text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.08] text-[#2c2c2c] mb-8"
              style={{ wordBreak: 'keep-all', overflowWrap: 'normal' }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {t({
                en: "Global B2B Sales & Export Specialist.",
                ko: "글로벌 B2B 세일즈 & 해외영업 전문가.",
              })}
            </motion.h1>

            <motion.p
              className="font-light text-base sm:text-lg md:text-xl text-[#444] leading-relaxed max-w-full md:max-w-2xl mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              {t({
                en: "Multilingual Overseas Sales Specialist with a degree in International Business from Inha University. Fluent in 5 languages with hands-on experience driving global B2B sales in the Korean manufacturing sector. Specialized in strategic market entry and cross-border distributor networks—successfully opening 10 new international markets within 15 months.",
                ko: "인하대학교 국제통상학 전공 및 5개국어 능력을 보유한 해외영업 스페셜리스트입니다. 한국 제조업 B2B 수출 실무에서 탄탄한 경력을 쌓았으며, 전략적 시장 진입과 해외 대리점 네트워크 관리에 특화되어 단 15개월 만에 10개의 신규 글로벌 시장을 성공적으로 개척했습니다.",
              })}
            </motion.p>

            <motion.div
              className="flex flex-row flex-nowrap justify-center md:justify-start items-center gap-1.5 sm:gap-2 mt-2 w-full overflow-visible"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <div className="relative">
                <button
                  onClick={() => setShowCvModal(!showCvModal)}
                  className="group inline-flex items-center justify-center gap-1 px-2.5 py-2 sm:gap-2 sm:px-5 sm:py-3 bg-[#2c2c2c] text-[#f8f7f4] text-[10px] sm:text-sm uppercase tracking-wider sm:tracking-[0.18em] rounded-full shadow-lg shadow-[#2c2c2c]/20 hover:bg-black transition-all hover:shadow-xl hover:shadow-[#2c2c2c]/30 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <Download size={14} className="group-hover:translate-y-0.5 transition-transform" />
                  {t({ en: "Resume / CV", ko: "이력서 보기" })}
                </button>

                <AnimatePresence>
                  {showCvModal && (
                    <>
                      {/* Fixed full-screen backdrop with blur */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black/40 backdrop-blur-md z-[100] cursor-pointer"
                        onClick={() => setShowCvModal(false)}
                      />
                      {/* Centered Modal */}
                      <div className="fixed inset-0 flex items-center justify-center z-[110] pointer-events-none px-4">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.9, y: 20 }}
                          transition={{ type: "spring", stiffness: 300, damping: 28 }}
                          className="w-full max-w-sm bg-white border border-[#2c2c2c]/10 rounded-2xl shadow-2xl p-6 text-left pointer-events-auto relative overflow-hidden"
                        >
                          {/* Close Button */}
                          <button
                            onClick={() => setShowCvModal(false)}
                            className="absolute top-4 right-4 text-[#777] hover:text-[#2c2c2c] transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#2c2c2c]/5 cursor-pointer font-light text-lg"
                          >
                            ✕
                          </button>

                          <h3 className="font-['Space_Grotesk'] text-xl text-[#2c2c2c] mb-1 font-medium pr-8">
                            {t({ en: "Resume / CV", ko: "이력서 보기" })}
                          </h3>
                          <p className="text-xs text-[#777] mb-6">
                            {t({ en: "Select your preferred language version below.", ko: "원하시는 언어 버전을 선택해 주세요." })}
                          </p>

                          <div className="space-y-2">
                             <a
                               href="/NursultanEldiiar-B2BSales-Resume-English.pdf"
                               target="_blank"
                               rel="noopener noreferrer"
                               onClick={() => setShowCvModal(false)}
                               className="group flex items-center gap-3 px-4 py-3.5 rounded-xl text-[#2c2c2c] hover:text-white border border-[#2c2c2c]/10 hover:border-[#2c2c2c] hover:bg-[#2c2c2c] transition-all cursor-pointer font-medium"
                             >
                               <span className="text-xl group-hover:text-white" aria-hidden>🇬🇧</span>
                               <div className="flex-1">
                                 <p className="text-sm font-medium leading-none group-hover:text-white">{t({ en: "English Resume", ko: "영어 이력서" })}</p>
                                 <p className="text-[10px] opacity-75 mt-1 font-light uppercase tracking-wider group-hover:text-white group-hover:opacity-100">{t({ en: "Opens in new tab", ko: "새 탭에서 열기" })}</p>
                               </div>
                               <span className="text-xs group-hover:text-white">→</span>
                             </a>

                             <a
                               href="/NursultanEldiiar-B2BSales-Resume-Korean.pdf"
                               target="_blank"
                               rel="noopener noreferrer"
                               onClick={() => setShowCvModal(false)}
                               className="group flex items-center gap-3 px-4 py-3.5 rounded-xl text-[#2c2c2c] hover:text-white border border-[#2c2c2c]/10 hover:border-[#2c2c2c] hover:bg-[#2c2c2c] transition-all cursor-pointer font-medium"
                             >
                               <span className="text-xl group-hover:text-white" aria-hidden>🇰🇷</span>
                               <div className="flex-1">
                                 <p className="text-sm font-medium leading-none group-hover:text-white">{t({ en: "Korean Resume", ko: "한국어 이력서" })}</p>
                                 <p className="text-[10px] opacity-75 mt-1 font-light uppercase tracking-wider group-hover:text-white group-hover:opacity-100">{t({ en: "Opens in new tab", ko: "새 탭에서 열기" })}</p>
                               </div>
                               <span className="text-xs group-hover:text-white">→</span>
                             </a>
                          </div>
                        </motion.div>
                      </div>
                    </>
                  )}
                </AnimatePresence>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center justify-center gap-1 px-2.5 py-2 sm:gap-2 sm:px-5 sm:py-3 bg-[#4a4a4a] text-[#f8f7f4] text-[10px] sm:text-sm uppercase tracking-wider sm:tracking-[0.18em] rounded-full shadow-lg shadow-[#4a4a4a]/15 hover:bg-[#2c2c2c] transition-all hover:shadow-xl hover:shadow-[#2c2c2c]/25 hover:-translate-y-0.5 whitespace-nowrap"
              >
                {t({ en: "View Work", ko: "작업 보기" })}
                <ArrowRight size={14} />
              </Link>
              <Link
                to="/education"
                className="inline-flex items-center justify-center gap-1 px-2.5 py-2 sm:gap-2 sm:px-5 sm:py-3 bg-[#7a7a7a] text-[#f8f7f4] text-[10px] sm:text-sm uppercase tracking-wider sm:tracking-[0.18em] rounded-full shadow-lg shadow-[#7a7a7a]/15 hover:bg-[#5e5e5e] transition-all hover:shadow-xl hover:shadow-[#5e5e5e]/25 hover:-translate-y-0.5 whitespace-nowrap"
              >
                {t({ en: "Education", ko: "학력" })}
                <ArrowRight size={14} />
              </Link>
            </motion.div>

          </div>

          <motion.div
            className="flex w-full h-auto md:h-full bg-white md:bg-transparent dark:bg-[#151619] md:dark:bg-transparent rounded-none shadow-none items-center justify-center order-1 md:order-2 mb-6 md:mb-0 p-4 md:p-0"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <img
              src={portraitPic}
              alt={t({ en: "Portrait", ko: "초상화" })}
              className="w-full max-w-[340px] md:max-w-full md:w-[540px] object-contain"
              loading="lazy"
              decoding="async"
            />
          </motion.div>
        </div>

      </header>

      {/* Results strip */}
      <div id="results">
        <ResultsStrip />
      </div>

      {/* Languages — key recruiter advantage */}
      <LanguagesSection />

      {/* Impact Highlights — data-driven BD metrics */}
      <ImpactHighlights />

      {/* Tech & Tools */}
      <TechToolsHome />

      {/* Logo wall */}
      <LogoWall />

      {/* What I do — 3 pillars */}
      <WhatIDo />

      {/* Featured Work Preview */}
      <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12 bg-[#e9e5de] relative">
        <div className="max-w-screen-2xl mx-auto relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="grid grid-cols-1 md:grid-cols-2 mb-16 gap-8"
          >
            <div>
              <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
                {t({ en: "Selected Work", ko: "주요 작업" })}
              </p>
              <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight">
                {t({ en: "Recent projects", ko: "최근 프로젝트" })}
              </h2>
            </div>
            <div className="flex items-center justify-start md:justify-end">
              <Link
                to="/portfolio"
                className="rounded-full border border-black py-5 px-8 flex items-center gap-4 cursor-pointer hover:bg-black hover:text-white transition-all duration-300 group"
              >
                <span className="text-sm uppercase tracking-wider">
                  {t({ en: "View all work", ko: "모든 작업 보기" })}
                </span>
                <ArrowDownRight
                  size={20}
                  className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-300"
                />
              </Link>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {featuredProjects.map((item) => (
              <ProjectCard key={item.id} project={item} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12 bg-[#2c2c2c] text-white">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            className="flex flex-col items-center text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <p className="text-sm uppercase tracking-wider text-[#aaa] mb-4">
              {t({ en: "Let's collaborate", ko: "함께 일해요" })}
            </p>
            <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl mb-6 max-w-2xl">
              {t({
                en: "Objective: To contribute to global sales efficiency, export compliance, and cross-border channel management",
                ko: "해외 시장 데이터 분석부터 선적 서류 실무, 채권 관리까지 촘촘한 오퍼레이션 관리를 통해 글로벌 영업 현장의 효율을 높이는 데 집중하겠습니다.",
              })}
            </h2>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm uppercase tracking-wider border-b border-white pb-1 hover:opacity-70 transition-opacity"
            >
              {t({ en: "Contact Point", ko: "연락 채널" })}
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}