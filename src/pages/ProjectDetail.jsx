import React from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useLanguage } from "@/lib/LanguageContext";
import { projectsData } from "@/data/projectsData";
import ProjectCard from "@/components/portfolio/ProjectCard";

import ReactMarkdown from "react-markdown";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const CATEGORY_LABELS = {
  sales: { en: "B2B Sales & Export", ko: "B2B 세일즈 & 수출" },
  "market-entry": { en: "Market Entry", ko: "신규 시장 진입 전략" },
  marketing: { en: "Global Marketing", ko: "글로벌 마케팅" },
  content: { en: "Localization", ko: "미디어 및 현지화" },
  bizdev: { en: "Business Development", ko: "비즈니스 개발" },
  video: { en: "Media Content", ko: "미디어 콘텐츠" },
  web: { en: "Web", ko: "웹" },
};

export default function ProjectDetail() {
  const { id } = useParams();
  const { t } = useLanguage();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const backTarget = categoryParam ? `/portfolio?category=${categoryParam}` : "/portfolio";

  const { data: project, isLoading } = useQuery({
    queryKey: ["project", id],
    queryFn: async () => {
      const local = projectsData.find((p) => p.id === id);
      if (local) return local;

      try {
        const item = await base44.entities.Project.get(id);
        return item || null;
      } catch (e) {
        console.warn("Base44 fetch failed for project detail:", e);
        return null;
      }
    },
  });


  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#f8f7f4] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-[#2c2c2c]/20 border-t-[#2c2c2c] rounded-full animate-spin" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-[#f8f7f4] flex flex-col items-center justify-center px-6 text-center">
        <h1 className="font-['Space_Grotesk'] text-3xl mb-4">
          {t({ en: "Project not found", ko: "프로젝트를 찾을 수 없습니다" })}
        </h1>
        <Link
          to="/portfolio"
          className="inline-flex items-center gap-2 text-sm uppercase tracking-wider border-b border-[#2c2c2c] pb-1"
        >
          <ArrowLeft size={16} />
          {t({ en: "Back to Portfolio", ko: "포트폴리오로 돌아가기" })}
        </Link>
      </div>
    );
  }

  const title = t({ en: project.title_en, ko: project.title_ko || project.title_en });
  const shortDesc = t({ en: project.description_en, ko: project.description_ko || project.description_en });
  const longDesc = t({
    en: project.long_description_en || project.description_en || "",
    ko: project.long_description_ko || project.long_description_en || project.description_ko || project.description_en || "",
  });

  const removeLeadingHeading = (text) => {
    if (!text) return "";
    return text.replace(/^###\s+[A-Za-z가-힣\s&]+\n\s*/i, "");
  };

  const defaultStrategy = {
    en: `### Strategy & Execution
- **Implementation Method:** [Describe how you executed and implemented this project]
- **Challenges & Solutions:** [Describe the key challenges faced and how you overcame them]
- **Competitor Analysis:** [Detail how you analyzed competitors and positioned your offering]
- **Sourcing & Outreach:** [Explain how you sourced the opportunity, partners, or client channels]`,
    ko: `### 전략 및 실행
- **실행 방안:** [이 프로젝트를 어떻게 실행하고 구현했는지 설명해주세요]
- **도전 과제 및 해결:** [직면했던 핵심 과제들과 이를 어떻게 극복했는지 작성해주세요]
- **경쟁사 분석:** [경쟁사들을 어떻게 분석하고 차별화 포인트를 세웠는지 설명해주세요]
- **기회/채널 확보:** [해당 프로젝트 기회, 파트너 또는 대리점 채널을 어떻게 발굴했는지 설명해주세요]`,
  };

  const strategyRaw = {
    en: project.strategy_en?.trim() || defaultStrategy.en,
    ko: project.strategy_ko?.trim() || project.strategy_en?.trim() || defaultStrategy.ko,
  };

  const strategyDesc = t({
    en: removeLeadingHeading(strategyRaw.en),
    ko: removeLeadingHeading(strategyRaw.ko),
  });
  const categoryLabel = CATEGORY_LABELS[project.category] || { en: project.category, ko: project.category };

  const relatedProjects = projectsData
    .filter((item) => item.category === project.category && item.id !== project.id)
    .slice(0, 3);

  const meta = [
    project.client && { label: { en: "Client", ko: "클라이언트" }, value: project.client },
    project.role && { label: { en: "Role", ko: "역할" }, value: project.role },
    project.year && { label: { en: "Year", ko: "연도" }, value: project.year },
    { label: { en: "Category", ko: "카테고리" }, value: t(categoryLabel) },
  ].filter(Boolean);

  return (
    <div className="bg-[#f8f7f4]">
      {/* Header */}
      <section className="pt-28 md:pt-36 pb-8 md:pb-12 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <Link
            to={backTarget}
            className="inline-flex items-center gap-2 text-sm text-[#777] hover:text-[#2c2c2c] mb-8 transition-colors"
          >
            <ArrowLeft size={16} />
            {t({ en: "Back to Portfolio", ko: "포트폴리오로 돌아가기" })}
          </Link>

          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <p className="text-sm uppercase tracking-[0.12em] text-[#777] mb-4">{t(categoryLabel)}</p>
            <h1 className="font-['Space_Grotesk'] text-4xl sm:text-5xl md:text-6xl mb-6 leading-tight font-normal tracking-normal">
              {title}
            </h1>
            {shortDesc && (
              <p className="font-light text-lg md:text-xl max-w-2xl leading-relaxed">{shortDesc}</p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Cover image */}
      <section className="px-4 sm:px-6 md:px-12 pb-12 md:pb-20">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="aspect-[16/9] overflow-hidden rounded-lg"
          >
            <img src={project.cover_image} alt={title} className="w-full h-full object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Meta + Long description */}
      <section className="px-4 sm:px-6 md:px-12 pb-16 md:pb-24">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
          {/* Meta sidebar */}
          <aside className="lg:col-span-1">
            <div className="space-y-6">
              {meta.map((m, i) => (
                <div key={i}>
                  <p className="text-xs uppercase tracking-wider text-[#777] mb-1">{t(m.label)}</p>
                  <p className="font-medium">{m.value}</p>
                </div>
              ))}
              {project.tags && project.tags.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#777] mb-2">
                    {t({ en: "Tools & Skills", ko: "도구 & 역량" })}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1 border border-[#2c2c2c]/20 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {project.external_url && (
                <a
                  href={project.external_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm tracking-normal border-b border-[#2c2c2c] pb-1 hover:gap-3 transition-all"
                >
                  {t({ en: "View Live", ko: "라이브 보기" })}
                  <ExternalLink size={14} />
                </a>
              )}
            </div>
          </aside>

          {/* Long description */}
          <div className="lg:col-span-2">
            {longDesc ? (
              <div className="max-w-none text-[#2c2c2c] font-['Space_Grotesk']">
                <ReactMarkdown
                  components={{
                    h1: ({node, ...props}) => <h2 className="font-['Space_Grotesk'] text-2xl font-bold mt-8 mb-4 text-[#2c2c2c]" {...props} />,
                    h2: ({node, ...props}) => <h3 className="font-['Space_Grotesk'] text-xl font-bold mt-6 mb-3 text-[#2c2c2c]" {...props} />,
                    h3: ({node, ...props}) => <h4 className="font-['Space_Grotesk'] text-lg font-bold mt-4 mb-2 text-[#2c2c2c]" {...props} />,
                    p: ({node, ...props}) => <p className="mb-4 leading-relaxed font-light text-[#2c2c2c]" {...props} />,
                    ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-2 font-light text-[#2c2c2c]" {...props} />,
                    ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-2 font-light text-[#2c2c2c]" {...props} />,
                    li: ({node, ...props}) => <li className="mb-1" {...props} />,
                    strong: ({node, ...props}) => <strong className="font-semibold text-[#2c2c2c]" {...props} />,
                  }}
                >
                  {longDesc}
                </ReactMarkdown>
              </div>
            ) : (
              <p className="text-[#777] font-light italic">
                {t({ en: "Detailed case study coming soon.", ko: "상세 케이스 스터디 준비 중입니다." })}
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Strategy Section */}
      {strategyDesc && (
        <section className="px-4 sm:px-6 md:px-12 pb-16 md:pb-24 border-t border-[#2c2c2c]/10 pt-16 md:pt-24 bg-[#f2f1ed]/50">
          <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">
            <div className="lg:col-span-1">
              <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl font-normal tracking-normal text-[#2c2c2c]">
                {t({ en: "Strategy & Execution", ko: "전략 및 실행" })}
              </h2>
              <p className="text-sm text-[#777] dark:text-white mt-2 max-w-xs leading-relaxed font-light">
                {t({
                  en: "An overview of implementation methodology, core challenges, and competitive analysis.",
                  ko: "실행 방식, 주요 도전 과제 및 경쟁사 분석에 대한 요약입니다.",
                })}
              </p>
            </div>
            <div className="lg:col-span-2 max-w-none text-[#2c2c2c] font-['Space_Grotesk']">
              <ReactMarkdown
                components={{
                  h1: ({node, ...props}) => <h2 className="font-['Space_Grotesk'] text-2xl font-bold mt-8 mb-4 text-[#2c2c2c]" {...props} />,
                  h2: ({node, ...props}) => <h3 className="font-['Space_Grotesk'] text-xl font-bold mt-6 mb-3 text-[#2c2c2c]" {...props} />,
                  h3: ({node, ...props}) => <h4 className="font-['Space_Grotesk'] text-lg font-bold mt-4 mb-2 text-[#2c2c2c]" {...props} />,
                  p: ({node, ...props}) => <p className="mb-4 leading-relaxed font-light text-[#2c2c2c]" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-4 space-y-2 font-light text-[#2c2c2c]" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal pl-5 mb-4 space-y-2 font-light text-[#2c2c2c]" {...props} />,
                  li: ({node, ...props}) => <li className="mb-1" {...props} />,
                  strong: ({node, ...props}) => <strong className="font-semibold text-[#2c2c2c]" {...props} />,
                }}
              >
                {strategyDesc}
              </ReactMarkdown>
            </div>
          </div>
        </section>
      )}

      {relatedProjects.length > 0 && (
        <section className="px-4 sm:px-6 md:px-12 pt-20 pb-16 md:pt-24 md:pb-20">
          <div className="max-w-screen-2xl mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
              <div>
                <p className="text-sm uppercase tracking-[0.12em] text-[#777] mb-2">
                  {t({ en: "More work in this category", ko: "이 카테고리에서 더 보기" })}
                </p>
                <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl text-[#2c2c2c]">
                  {t({ en: "Related projects", ko: "관련 프로젝트" })}
                </h2>
              </div>
              <Link
                to={backTarget}
                className="inline-flex items-center gap-2 text-sm tracking-normal border-b border-[#2c2c2c] pb-1 hover:gap-3 transition-all"
              >
                {t({ en: "Back to Portfolio", ko: "포트폴리오로 돌아가기" })}
                <ArrowLeft size={14} className="rotate-180" />
              </Link>
            </div>
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-6">
              {relatedProjects.map((item) => (
                <ProjectCard key={item.id} project={item} activeFilter={project.category} />
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}