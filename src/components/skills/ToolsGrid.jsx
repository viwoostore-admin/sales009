import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const toolCategories = [
  {
    label: { en: "Web Development", ko: "웹 개발" },
    tools: ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Framer", "Base44"],
  },
  {
    label: { en: "Marketing & Analytics", ko: "마케팅 & 분석" },
    tools: ["Google Analytics 4", "Meta Ads", "Google Ads", "Mailchimp"],
  },
  {
    label: { en: "Design & Content", ko: "디자인 & 콘텐츠" },
    tools: ["Figma", "Canva", "Photoshop", "Premiere Pro", "CapCut"],
  },
  {
    label: { en: "Productivity & Ops", ko: "생산성 & 운영" },
    tools: ["Notion", "Slack", "Asana", "Google Workspace", "MS Office"],
  },
  {
    label: { en: "Research & Outreach", ko: "리서치 & 영업" },
    tools: ["LinkedIn Sales Navigator", "HubSpot", "Apollo", "Crunchbase"],
  },
  {
    label: { en: "SNS & Community", ko: "SNS & 커뮤니티" },
    tools: ["Instagram", "TikTok", "YouTube", "KakaoTalk"],
  },
  {
    label: { en: "AI & Emerging", ko: "AI & 신기술" },
    tools: ["ChatGPT", "Claude", "Midjourney", "Base44"],
  },
];

export default function ToolsGrid() {
  const { t } = useLanguage();
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12 bg-[#e9e5de]">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="mb-12 md:mb-16"
        >
          <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
            {t({ en: "Toolbox", ko: "도구함" })}
          </p>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight max-w-3xl">
            {t({ en: "Tools I work with daily.", ko: "매일 사용하는 도구들." })}
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
        >
          {toolCategories.map((cat, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              className="border-t border-[#2c2c2c]/20 pt-6"
            >
              <p className="text-xs uppercase tracking-wider text-[#777] mb-4">
                {t(cat.label)}
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.tools.map((tool, ti) => (
                  <span
                    key={ti}
                    className="px-3 py-1.5 bg-white/70 border border-[#2c2c2c]/10 rounded-full text-sm text-[#2c2c2c]"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}