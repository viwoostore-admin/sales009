import React, { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { useLanguage } from "@/lib/LanguageContext";
import ProjectCard from "@/components/portfolio/ProjectCard";
import CategoryFilter from "@/components/portfolio/CategoryFilter";
import AnimatedHeading from "@/components/motion/AnimatedHeading";
import { fadeUp as fadeIn, stagger, viewportOnce } from "@/lib/motion";
import { projectsData } from "@/data/projectsData";

const staggerContainer = stagger(0.08);

const CATEGORY_DEFS = [
  {
    value: "sales",
    label: { en: "B2B Sales & Export", ko: "B2B 세일즈 & 수출" },
    heading: { en: "Global Sales & Export", ko: "B2B Sales & 수출" },
  },
  {
    value: "market-entry",
    label: { en: "Market Entry", ko: "신규 시장 진입 전략" },
    heading: { en: "New Markets & Channels", ko: "신규 시장 및 유통 채널" },
  },
  {
    value: "marketing",
    label: { en: "Global Marketing", ko: "글로벌 마케팅" },
    heading: { en: "Marketing Campaigns", ko: "마케팅 캠페인" },
  },
  {
    value: "content",
    label: { en: "Localization", ko: "미디어 및 현지화" },
    heading: { en: "Multilingual Content", ko: "다국어 미디어 콘텐츠" },
  },
];

export default function Portfolio() {
  const { t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const [active, setActive] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: projects = [], isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      try {
        const dbProjects = await Promise.race([
          base44.entities.Project.list("order"),
          new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 1200))
        ]);
        const merged = [...projectsData];
        if (dbProjects && Array.isArray(dbProjects)) {
          dbProjects.forEach((p) => {
            if (!merged.some((mp) => mp.id === p.id)) {
              merged.push(p);
            }
          });
        }
        return merged;
      } catch (e) {
        console.warn("Base44 query failed, falling back to local projectsData:", e);
        return projectsData;
      }
    },
    initialData: projectsData,
    staleTime: 1000 * 60 * 30, // 30 mins
    gcTime: 1000 * 60 * 60,    // 1 hr
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });


  const categories = useMemo(() => {
    const counts = projects.reduce((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + 1;
      return acc;
    }, {});
    return [
      { value: "all", label: { en: "All", ko: "전체" }, count: projects.length },
      ...CATEGORY_DEFS.map((c) => ({ ...c, count: counts[c.value] || 0 })),
    ];
  }, [projects]);

  const CATEGORY_ORDER = ["sales", "market-entry", "marketing", "content"];
  const visible = useMemo(() => {
    let list = active === "all" ? projects : projects.filter((p) => p.category === active);

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      list = list.filter((p) => {
        // Basic fields
        const titleEn = p.title_en?.toLowerCase() || "";
        const titleKo = p.title_ko?.toLowerCase() || "";
        const sumEn = p.description_en?.toLowerCase() || "";
        const sumKo = p.description_ko?.toLowerCase() || "";
        const catStr = p.category?.toLowerCase() || "";
        const tagsStr = (p.tags || []).join(" ").toLowerCase();
        // Deep fields
        const longDescEn = p.long_description_en?.toLowerCase() || "";
        const longDescKo = p.long_description_ko?.toLowerCase() || "";
        const stratEn = p.strategy_en?.toLowerCase() || "";
        const stratKo = p.strategy_ko?.toLowerCase() || "";
        const clientStr = p.client?.toLowerCase() || "";
        const roleStr = p.role?.toLowerCase() || "";

        return (
          titleEn.includes(q) ||
          titleKo.includes(q) ||
          sumEn.includes(q) ||
          sumKo.includes(q) ||
          catStr.includes(q) ||
          tagsStr.includes(q) ||
          longDescEn.includes(q) ||
          longDescKo.includes(q) ||
          stratEn.includes(q) ||
          stratKo.includes(q) ||
          clientStr.includes(q) ||
          roleStr.includes(q)
        );
      });
    }

    return [...list].sort((a, b) => {
      const catDiff = CATEGORY_ORDER.indexOf(a.category) - CATEGORY_ORDER.indexOf(b.category);
      if (catDiff !== 0) return catDiff;
      return (a.order ?? 0) - (b.order ?? 0);
    });
  }, [projects, active, searchQuery]);


  return (
    <div className="bg-[#f8f7f4]">
      {/* Hero */}
      <section className="pt-28 md:pt-40 pb-10 md:pb-14 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={stagger(0.1)}>
            <motion.p variants={fadeIn} className="text-sm uppercase tracking-wider text-[#777] mb-4">
              {t({ en: "Portfolio", ko: "포트폴리오" })}
            </motion.p>
            <AnimatedHeading
              as="h1"
              text={t({ en: "Projects I worked on and gained experiences.", ko: "조직에서 다듬어진 실전 경험" })}
              className="font-['Space_Grotesk'] text-4xl sm:text-5xl md:text-7xl mb-6 leading-tight"
            />
            <motion.p variants={fadeIn} className="font-light text-lg max-w-3xl leading-relaxed">
              {t({
                en: "A dedicated record of B2B sales, market entry, marketing, and content initiatives—spanning the development of 10 overseas markets, distribution network alignment, and multilingual collateral production. Each project reflects a committed effort to drive measurable organizational growth through strategic execution and cross-cultural adaptability.",
                ko: "해외 10개국 시장 개척부터 글로벌 유통망 구축, 멀티링어 영업 자산 제작에 이르기까지, 글로벌 B2B 영업 및 마케팅 일선에서 묵묵히 쌓아온 프로젝트의 기록입니다. 철저한 시장 분석과 현장 중심의 실행력을 바탕으로 기업의 실질적인 성장에 기여한 경험을 겸손하게 전합니다.",
              })}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="pb-20 md:pb-32 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="mb-6 md:mb-8"
          >
            <CategoryFilter
              categories={categories}
              active={active}
              onChange={(val) => {
                setActive(val);
                setSearchParams({ category: val });
              }}
            />
          </motion.div>

          {/* Search bar */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="mb-10 md:mb-12"
          >
            <div className="relative flex items-center">
              <input
                id="portfolio-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t({
                  en: "Search projects by name, category, client, or keyword…",
                  ko: "프로젝트명, 카테고리, 클라이언트 또는 키워드로 검색…",
                })}
                className="w-full bg-transparent border-b border-[#2c2c2c]/20 py-3 pr-10 text-base md:text-lg text-[#2c2c2c] placeholder-[#777] focus:outline-none focus:border-[#2c2c2c]/60 transition-colors"
              />
              <Search
                size={18}
                className="absolute right-0 text-[#777] pointer-events-none"
              />
            </div>
          </motion.div>

          {isLoading ? (
            <div className="py-32 flex justify-center">
              <div className="w-8 h-8 border-4 border-[#2c2c2c]/20 border-t-[#2c2c2c] rounded-full animate-spin" />
            </div>
          ) : visible.length === 0 ? (
            <p className="py-20 text-center text-[#777] font-light">
              {t({ en: "No projects found.", ko: "프로젝트를 찾을 수 없습니다." })}
            </p>
          ) : searchQuery.trim() !== "" ? (
            // When searching, show flat grid regardless of category
            <motion.div
              key="search-results"
              className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <AnimatePresence mode="popLayout">
                {visible.map((item) => (
                  <ProjectCard
                    key={item.id}
                    project={item}
                    showPlay={false}
                    activeFilter={active}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : active === "all" ? (
            <div className="space-y-16 md:space-y-24">
              {CATEGORY_DEFS.map((cat, idx) => {
                const items = visible.filter((p) => p.category === cat.value);
                if (items.length === 0) return null;
                return (
                  <motion.div
                    key={cat.value}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewportOnce}
                    variants={stagger(0.08)}
                  >
                    <div className="flex items-baseline justify-between gap-4 mb-8 md:mb-10 pb-4 border-b border-[#2c2c2c]/10">
                      <div>
                        <p className="text-sm uppercase tracking-wider text-[#777] mb-2">
                          {String(idx + 1).padStart(2, "0")} — {t(cat.label)}
                        </p>
                        <h2 className="font-['Space_Grotesk'] text-3xl sm:text-4xl md:text-5xl">
                          {t(cat.heading)}
                        </h2>
                      </div>
                      <button
                        onClick={() => setActive(cat.value)}
                        className="hidden sm:inline text-xs uppercase tracking-wider text-[#777] hover:text-[#2c2c2c] transition-colors whitespace-nowrap"
                      >
                        {t({ en: "View all", ko: "모두 보기" })} →
                      </button>
                    </div>
                    <motion.div
                      className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8"
                      variants={staggerContainer}
                    >
                      {items.map((item) => (
                        <ProjectCard
                          key={item.id}
                          project={item}
                          showPlay={false}
                          activeFilter={active}
                        />
                      ))}
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <motion.div
              key={active}
              className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-8"
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <AnimatePresence mode="popLayout">
                {visible.map((item) => (
                  <ProjectCard
                    key={item.id}
                    project={item}
                    showPlay={false}
                    activeFilter={active}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}