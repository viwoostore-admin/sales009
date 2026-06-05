import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  BarChart3,
  Code2,
  KanbanSquare,
  Megaphone,
  Palette,
  MessagesSquare,
} from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const categories = [
  {
    icon: BarChart3,
    title: { en: "B2B Sales & Negotiation", ko: "B2B 세일즈 & 협상" },
    link: "/portfolio?category=sales",
    tools: [
      { en: "B2B Client Acquisition", ko: "B2B 고객 확보" },
      { en: "Contract Negotiation", ko: "계약 협상" },
      { en: "Account Management", ko: "계정 관리" },
      { en: "Sales Forecasting", ko: "판매 예측" },
      { en: "Pricing Strategy", ko: "가격 전략" },
    ],
  },
  {
    icon: KanbanSquare,
    title: { en: "Business Development", ko: "사업 개발" },
    link: "/portfolio?category=sales",
    tools: [
      { en: "Market Analysis", ko: "시장 분석" },
      { en: "Business Strategy", ko: "비즈니스 전략" },
      { en: "Partner & Distributor Sourcing", ko: "파트너 및 유통사 발굴" },
      { en: "B2B Proposals", ko: "B2B 제안서" },
      { en: "Cross-cultural Comms", ko: "문화 간 커뮤니케이션" },
    ],
  },
  {
    icon: Megaphone,
    title: { en: "Global Market Entry", ko: "글로벌 시장 진출" },
    link: "/portfolio?category=market-entry",
    tools: [
      { en: "Skills proven by opening 10 markets at Banseok ", ko: "Banseok에서 10개 시장을 개척한 실무 역량." },
      { en: "Cold Outreach & Lead Generation", ko: "콜드 아웃리치 및 리드 생성" },
      { en: "Distributor & Partner Sourcing", ko: "유통사 및 파트너 발굴" },
      { en: "Multi-region Market Entry", ko: "다지역 시장 진입" },
      { en: "Cross-cultural Negotiation", ko: "문화 간 협상" },
      { en: "Pipeline Building & CRM", ko: "파이프라인 구축 및 CRM" },
    ],
  },
  {
    icon: Code2,
    title: { en: "Web Dev", ko: "웹 개발" },
    link: "/portfolio?category=content",
    tools: [
      { en: "Landing pages", ko: "랜딩 페이지" },
      { en: "Campaign sites", ko: "캠페인 사이트" },
      { en: "Microsites", ko: "마이크로사이트" },
      { en: "Astro", ko: "Astro" },
      { en: "SolidJS", ko: "SolidJS" },
      { en: "React", ko: "React" },
      { en: "SEO", ko: "SEO" },
      { en: "CWV 90+", ko: "CWV 90+" },
    ],
  },
  {
    icon: BarChart3,
    title: { en: "Analytics & Data", ko: "분석 & 데이터" },
    link: "/portfolio?category=marketing",
    tools: ["Google Analytics 4", "Looker Studio", "Mixpanel", "Hotjar"],
  },
  {
    icon: KanbanSquare,
    title: { en: "Project Management", ko: "프로젝트 관리" },
    link: "/portfolio",
    tools: ["Notion", "Asana", "Jira", "Trello", "Monday.com"],
  },
  {
    icon: Megaphone,
    title: { en: "Marketing & Ads", ko: "마케팅 & 광고" },
    link: "/portfolio?category=marketing",
    tools: ["Meta Ads", "Google Ads", "Mailchimp", "Naver Ads", "SNS Marketing", "SNS Targeting"],
  },
  {
    icon: Palette,
    title: { en: "Design & Content", ko: "디자인 & 콘텐츠" },
    link: "/portfolio?category=content",
    tools: ["Figma", "Canva", "Adobe Premiere", "Photoshop"],
  },
  {
    icon: MessagesSquare,
    title: { en: "Collaboration", ko: "협업" },
    link: "/portfolio",
    tools: ["Korean Exhibition", "Overseas Exhibition", "Slack", "MS Teams", "Zoom"],
  },
];

export default function TechToolsHome() {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 md:px-12 bg-[#f8f7f4]">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16 items-end"
        >
          <div>
            <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
              {t({ en: "Tech & Tools", ko: "기술 & 도구" })}
            </p>
            <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight">
              {t({
                en: "Tools and Plaltforms I utilize.",
                ko: "제가 사용하는 도구들.",
              })}
            </h2>
          </div>
          <p className="font-light text-lg text-[#444] leading-relaxed">
            {t({
              en: "My daily workflow relies on a practical mix of business development software and essential web development tools.",
              ko: "시장 조사 데이터 관리와 영업 파이프라인 정리를 위한 비즈니스 소프트웨어를 운용하며, 기본적인 웹 개발 툴을 다룰 수 있습니다. 기술적 이해도를 바탕으로 시차가 다른 해외 대리점과의 소통 프로세스를 조율하고, 웹 기반의 현지화 마케팅 채널 구축을 지원합니다.",
            })}
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.07 } } }}
        >
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={i}
                variants={fadeIn}
                className="group relative"
              >
                <Link
                  to={cat.link || "/portfolio"}
                  className="block h-full bg-white border border-[#2c2c2c]/10 rounded-lg p-6 md:p-7 hover:shadow-lg hover:border-[#2c2c2c]/30 hover:-translate-y-1 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-10 h-10 rounded-full border border-[#2c2c2c] flex items-center justify-center group-hover:bg-[#2c2c2c] group-hover:text-white transition-colors duration-300">
                      <Icon size={18} />
                    </div>
                    <h3 className="font-['Space_Grotesk'] text-xl text-[#2c2c2c] group-hover:underline decoration-[#2c2c2c]/35 transition-all">
                      {t(cat.title)}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.tools.map((tool, j) => (
                      <span
                        key={j}
                        className="text-xs px-3 py-1.5 bg-[#f0ece4] text-[#2c2c2c] rounded-full border border-[#2c2c2c]/10 group-hover:bg-[#2c2c2c]/5 transition-colors duration-300"
                      >
                        {typeof tool === "string" ? tool : t(tool)}
                      </span>
                    ))}
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}