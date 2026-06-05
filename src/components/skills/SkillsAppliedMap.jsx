import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { useLanguage } from "@/lib/LanguageContext";
import { ArrowUpRight } from "lucide-react";
import { projectsData } from "@/data/projectsData";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

// Each skill maps to project titles (English) where it was applied.
// Recruiters click a project chip to jump straight to that case study.
const skillMap = [
  {
    group: { en: "Business Development", ko: "사업 개발" },
    skills: [
      {
        name: { en: "Market & Industry Analysis", ko: "시장 & 산업 분석" },
        level: { en: "Expert", ko: "전문가" },
        value: 92,
        appliedIn: [],
      },
      {
        name: { en: "Partner & Distributor Sourcing", ko: "파트너 & 유통사 발굴" },
        level: { en: "Advanced", ko: "고급" },
        value: 88,
        appliedIn: [],
      },
      {
        name: { en: "Business Strategy", ko: "사업 전략" },
        level: { en: "Advanced", ko: "고급" },
        value: 88,
        appliedIn: [],
      },
      {
        name: { en: "B2B Proposals", ko: "B2B 제안서" },
        level: { en: "Advanced", ko: "고급" },
        value: 86,
        appliedIn: [],
      },
    ],
  },
  {
    group: { en: "Marketing", ko: "마케팅" },
    skills: [
      {
        name: { en: "Marketing Strategy", ko: "마케팅 전략" },
        level: { en: "Advanced", ko: "고급" },
        value: 90,
        appliedIn: [],
      },
      {
        name: { en: "Brand Localization", ko: "브랜드 현지화" },
        level: { en: "Expert", ko: "전문가" },
        value: 92,
        appliedIn: [],
      },
      {
        name: { en: "Content Marketing", ko: "콘텐츠 마케팅" },
        level: { en: "Advanced", ko: "고급" },
        value: 88,
        appliedIn: [],
      },
      {
        name: { en: "SNS Growth", ko: "SNS 성장" },
        level: { en: "Advanced", ko: "고급" },
        value: 85,
        appliedIn: [],
      },
    ],
  },
  {
    group: { en: "Cross-cultural Operations", ko: "다문화 운영" },
    skills: [
      {
        name: { en: "Multilingual Communication", ko: "다국어 커뮤니케이션" },
        level: { en: "Expert", ko: "전문가" },
        value: 95,
        appliedIn: [],
      },
      {
        name: { en: "Technical Translation", ko: "기술 번역" },
        level: { en: "Advanced", ko: "고급" },
        value: 88,
        appliedIn: [],
      },
      {
        name: { en: "Event & Meeting Coordination", ko: "행사 & 미팅 조율" },
        level: { en: "Advanced", ko: "고급" },
        value: 85,
        appliedIn: [],
      },
      {
        name: { en: "Office Administration", ko: "사무 행정" },
        level: { en: "Advanced", ko: "고급" },
        value: 82,
        appliedIn: [],
      },
    ],
  },
];

const LEVEL_COLOR = {
  Expert: "bg-[#2c2c2c] text-white",
  Advanced: "bg-[#2c2c2c]/80 text-white",
  Proficient: "bg-[#2c2c2c]/15 text-[#2c2c2c]",
  Intermediate: "bg-[#2c2c2c]/10 text-[#2c2c2c]",
};

export default function SkillsAppliedMap() {
  const { t, language } = useLanguage();

  const { data: projects = [] } = useQuery({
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

  // Build a lookup from English title → project object
  const projectsByTitle = React.useMemo(() => {
    const map = {};
    projects.forEach((p) => {
      if (p.title_en) map[p.title_en] = p;
    });
    return map;
  }, [projects]);

  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12 bg-[#e9e5de]">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="mb-12 md:mb-16 max-w-3xl"
        >
          <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
            {t({ en: "Skills × Projects", ko: "역량 × 프로젝트" })}
          </p>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight mb-4">
            {t({
              en: "Where each skill has been applied.",
              ko: "각 역량이 실제로 적용된 곳.",
            })}
          </h2>
          <p className="font-light text-[#555] leading-relaxed">
            {t({
              en: "Every skill below is mapped to the actual projects where I put it to work — click any project to see the case study.",
              ko: "아래의 모든 역량은 실제로 적용된 프로젝트와 연결되어 있습니다 — 프로젝트를 클릭하면 케이스 스터디를 볼 수 있습니다.",
            })}
          </p>
        </motion.div>

        <motion.div
          className="space-y-10 md:space-y-14"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {skillMap.map((group, gi) => (
            <motion.div key={gi} variants={fadeIn}>
              <div className="flex items-baseline justify-between mb-6 pb-3 border-b border-[#2c2c2c]/20">
                <h3 className="font-['Space_Grotesk'] text-2xl md:text-3xl">{t(group.group)}</h3>
                <span className="text-xs uppercase tracking-wider text-[#777]">
                  {String(gi + 1).padStart(2, "0")} / {String(skillMap.length).padStart(2, "0")}
                </span>
              </div>

              <div className="space-y-5">
                {group.skills.map((skill, si) => {
                  const levelKey = skill.level.en;
                  const projectsForSkill = skill.appliedIn
                    .map((title) => projectsByTitle[title])
                    .filter(Boolean);

                  return (
                    <div
                      key={si}
                      className="bg-white/70 backdrop-blur-sm border border-[#2c2c2c]/10 rounded-lg p-5 md:p-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
                        {/* Skill name + level badge */}
                        <div className="md:col-span-4">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-medium text-[#2c2c2c]">{t(skill.name)}</span>
                            <span
                              className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full ${
                                LEVEL_COLOR[levelKey] || "bg-[#2c2c2c]/10 text-[#2c2c2c]"
                              }`}
                            >
                              {t(skill.level)}
                            </span>
                          </div>
                          <p className="text-xs tabular-nums text-[#777]">{skill.value}%</p>
                        </div>

                        {/* Proficiency bar */}
                        <div className="md:col-span-3">
                          <div className="h-[6px] w-full bg-[#2c2c2c]/10 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-[#2c2c2c] rounded-full"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.value}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                            />
                          </div>
                        </div>

                        {/* Applied-in project chips */}
                        <div className="md:col-span-5">
                          {projectsForSkill.length > 0 ? (
                            <div className="flex flex-wrap gap-2 justify-start md:justify-end">
                              {projectsForSkill.map((p) => {
                                const title = language === "ko" && p.title_ko ? p.title_ko : p.title_en;
                                return (
                                  <Link
                                    key={p.id}
                                    to={`/portfolio/${p.id}`}
                                    className="group inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#2c2c2c]/5 hover:bg-[#2c2c2c] hover:text-white border border-[#2c2c2c]/10 rounded-full text-xs text-[#2c2c2c] transition-colors"
                                  >
                                    {title}
                                    <ArrowUpRight
                                      size={12}
                                      className="opacity-60 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                                    />
                                  </Link>
                                );
                              })}
                            </div>
                          ) : (
                            <p className="text-xs text-[#999] italic text-left md:text-right">
                              {t({ en: "Project coming soon", ko: "프로젝트 준비 중" })}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}