import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { MapPin, Calendar, Briefcase, ArrowLeft, CheckCircle2, ChevronRight, TrendingUp } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { fadeUp, stagger } from "@/lib/motion";
import { experiencesData } from "@/data/experienceData";
import { projectsData } from "@/data/projectsData";
import ProjectCard from "@/components/portfolio/ProjectCard";

export default function ExperienceDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useLanguage();

  const exp = experiencesData.find((e) => e.id === id);

  useEffect(() => {
    if (!exp) {
      navigate("/experience", { replace: true });
    }
    window.scrollTo(0, 0);
  }, [exp, navigate]);

  if (!exp) return null;

  const relatedProjects = exp.relatedProjects
    ? exp.relatedProjects.map((projectId) => projectsData.find((p) => p.id === projectId)).filter(Boolean)
    : [];

  return (
    <div className="bg-[#f8f7f4] min-h-screen">
      {/* Hero Section with subtle gradient */}
      <div className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-4 sm:px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#e9e5de]/50 to-transparent pointer-events-none dark:hidden" />
        <div className="relative max-w-screen-2xl mx-auto w-full">
          <motion.div initial="hidden" animate="visible" variants={stagger(0.1)}>
            
            {/* Back button */}
            <motion.div variants={fadeUp} className="mb-8 md:mb-16">
              <Link 
                to="/experience"
                className="group inline-flex items-center gap-2 text-sm uppercase tracking-wider text-[#777] hover:text-[#2c2c2c] transition-colors"
              >
                <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
                {t({ en: "Back to Experience", ko: "경력 목록으로 돌아가기" })}
              </Link>
            </motion.div>

            {/* Header */}
            <motion.div variants={fadeUp} className="mb-12 md:mb-20">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm md:text-base text-[#777] mb-8">
                <span className="flex items-center gap-2 bg-[#e9e5de] border border-[#2c2c2c]/10 px-4 py-1.5 rounded-full shadow-sm">
                  <Calendar size={16} className="text-[#2c2c2c]" />
                  {exp.period}
                </span>
                <span className="flex items-center gap-2 bg-[#e9e5de] border border-[#2c2c2c]/10 px-4 py-1.5 rounded-full shadow-sm">
                  <MapPin size={16} className="text-[#2c2c2c]" />
                  {t(exp.location)}
                </span>
                {exp.employment && (
                  <span className="flex items-center gap-2 bg-[#e9e5de] border border-[#2c2c2c]/10 px-4 py-1.5 rounded-full shadow-sm">
                    <Briefcase size={16} className="text-[#2c2c2c]" />
                    {t(exp.employment)}
                  </span>
                )}
              </div>
              <h1 className="font-['Space_Grotesk'] text-6xl md:text-8xl lg:text-[110px] font-light text-[#2c2c2c] leading-[0.95] mb-8 tracking-tighter">
                {t(exp.company)}
              </h1>
              <p className="text-2xl md:text-4xl text-[#444] font-light max-w-5xl leading-snug">
                {t(exp.role)}
              </p>
            </motion.div>

          {/* Metrics Section */}
          {exp.metrics && exp.metrics.length > 0 && (
            <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mb-20">
              {exp.metrics.map((metric, idx) => (
                <div 
                  key={idx} 
                  className="bg-[#e9e5de] border border-[#2c2c2c]/10 p-8 md:p-10 flex flex-col justify-center relative rounded-2xl group transition-all duration-300 hover:shadow-md hover:border-[#2c2c2c]/30 hover:-translate-y-0.5"
                >
                  <div className="absolute top-6 right-6 p-2.5 rounded-full bg-[#2c2c2c]/5 text-[#2c2c2c] transition-transform duration-300 group-hover:scale-110">
                    <TrendingUp size={20} />
                  </div>
                  <p className="text-[#888] text-xs md:text-sm uppercase tracking-[0.2em] mb-4 relative z-10 font-medium">{t(metric.label)}</p>
                  <p className="font-['Space_Grotesk'] text-5xl md:text-6xl font-semibold text-[#2c2c2c] relative z-10 tracking-tight">{t(metric.value)}</p>
                </div>
              ))}
            </motion.div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-20">
            {/* Main Details */}
            <motion.div variants={fadeUp} className="lg:col-span-8">
              <div className="prose prose-lg max-w-none text-[#444]">
                <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl text-[#2c2c2c] mb-6 font-light">
                  {t({ en: "Executive Summary", ko: "총괄 요약" })}
                </h2>
                <p className="text-xl leading-relaxed font-light mb-12 whitespace-pre-line border-l-4 border-[#2c2c2c] pl-6 py-2">
                  {t(exp.description)}
                </p>

                {/* Target Countries Section */}
                {exp.targetCountries && exp.targetCountries.length > 0 && (
                  <div className="mb-16">
                    <h2 className="font-['Space_Grotesk'] text-2xl md:text-3xl text-[#2c2c2c] mb-6 font-light">
                      {t({ en: "Targeted Markets", ko: "타겟 진출 국가" })}
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      {exp.targetCountries.map((country, idx) => (
                        <div key={idx} className="flex items-center gap-2 bg-[#e9e5de] border border-[#2c2c2c]/10 px-4 py-2 rounded-full shadow-sm hover:border-[#2c2c2c]/30 transition-colors">
                          {country.flagUrl ? (
                            <img src={country.flagUrl} alt={t(country.name)} className="w-5 h-5 rounded-full object-cover" />
                          ) : (
                            <div className="w-5 h-5 rounded-full bg-[#e9e5de] flex items-center justify-center text-[10px] text-[#777] font-bold overflow-hidden">
                              {country.code.toUpperCase()}
                            </div>
                          )}
                          <span className="text-sm md:text-base text-[#444] font-medium">{t(country.name)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* What I Did Section */}
                {exp.whatIDid && exp.whatIDid.length > 0 && (
                  <div className="mb-6">
                    <h2 className="font-['Space_Grotesk'] text-2xl md:text-3xl text-[#2c2c2c] mb-6 font-light border-b border-[#2c2c2c]/10 pb-4">
                      {t({ en: "What I Did", ko: "수행 업무" })}
                    </h2>
                    <div className="space-y-4">
                      {exp.whatIDid.map((item, idx) => (
                        <div key={idx} className="flex gap-4 items-start">
                          <div className="w-2 h-2 bg-[#2c2c2c] rounded-full mt-2.5 shrink-0" />
                          <p className="text-[#444] text-lg font-light leading-relaxed">
                            {t(item)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Sidebar (Responsibilities) */}
            <motion.div variants={fadeUp} className="lg:col-span-4">
              <div className="sticky top-32">
                <div className="bg-[#2c2c2c] text-[#f8f7f4] p-8 shadow-xl rounded-xl">
                  <h3 className="font-['Space_Grotesk'] text-2xl mb-8 font-light border-b border-white/20 pb-4">
                    {t({ en: "Core Competencies", ko: "핵심 역량" })}
                  </h3>
                  <div className="flex flex-col gap-4">
                    {exp.responsibilities.map((r, j) => (
                      <div key={j} className="flex items-start gap-3">
                        <ChevronRight size={18} className="text-white/50 mt-1 shrink-0" />
                        <span className="text-white/90 text-lg font-light leading-snug">
                          {t(r)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Full-width sections below the split grid */}
          <motion.div variants={fadeUp} className="space-y-20 w-full">
            {/* How I Entered Section */}
            {exp.howIEntered && exp.howIEntered.length > 0 && (
              <div className="border-t border-[#2c2c2c]/10 pt-16">
                <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl text-[#2c2c2c] mb-10 font-light border-b border-[#2c2c2c]/10 pb-4">
                  {t({ en: "How I Entered the Market", ko: "시장 진입 전략" })}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {exp.howIEntered.map((item, idx) => (
                    <div key={idx} className="bg-[#e9e5de] p-8 border border-[#2c2c2c]/10 shadow-sm rounded-xl hover:shadow-md hover:border-[#2c2c2c]/30 hover:-translate-y-0.5 transition-all duration-300">
                      <p className="text-[#444] text-lg font-light leading-relaxed">
                        {t(item)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Strategic Initiatives & Impact */}
            {exp.detailedWorks && exp.detailedWorks.length > 0 && (
              <div className="border-t border-[#2c2c2c]/10 pt-16">
                <h2 className="font-['Space_Grotesk'] text-3xl md:text-4xl text-[#2c2c2c] mb-8 font-light">
                  {t({ en: "Strategic Initiatives & Impact", ko: "전략적 추진 과제 및 성과" })}
                </h2>
                <ul className="space-y-5 text-[#444] text-lg md:text-xl font-light leading-relaxed list-disc list-outside ml-6">
                  {exp.detailedWorks.map((work, idx) => (
                    <li key={idx} className="pl-2">
                      {t(work)}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
      </div>

      {/* Related Portfolios Section */}
      {relatedProjects.length > 0 && (
        <div className="border-t border-[#2c2c2c]/15 py-24 md:py-32 px-4 sm:px-6 md:px-12 mt-12 w-full">
          <div className="max-w-screen-2xl mx-auto w-full">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={stagger(0.1)}
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
                <motion.div variants={fadeUp}>
                  <p className="text-sm uppercase tracking-[0.2em] text-[#777] mb-4">
                    {t({ en: "Portfolio Cases", ko: "포트폴리오 사례" })}
                  </p>
                  <h2 className="font-['Space_Grotesk'] text-4xl md:text-5xl text-[#2c2c2c] font-normal tracking-normal">
                    {t({ en: "Related Projects at ", ko: "" })}
                    <span className="font-medium">{t(exp.company)}</span>
                    {t({ en: "", ko: " 관련 프로젝트" })}
                  </h2>
                </motion.div>
                <motion.div variants={fadeUp}>
                  <Link
                    to="/portfolio"
                    className="group inline-flex items-center gap-3 px-8 py-4 border border-[#2c2c2c]/20 hover:bg-[#2c2c2c] hover:text-[#f8f7f4] transition-all text-sm uppercase tracking-wider font-medium text-[#2c2c2c] rounded-full"
                  >
                    {t({ en: "View all portfolios", ko: "모든 포트폴리오 보기" })}
                    <ArrowLeft size={16} className="transition-transform duration-300 group-hover:translate-x-1 rotate-180" />
                  </Link>
                </motion.div>
              </div>

              <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {relatedProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      )}

    </div>
  );
}
