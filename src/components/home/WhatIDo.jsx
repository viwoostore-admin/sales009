import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Megaphone, Globe2, LineChart, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const pillars = [
  {
    icon: LineChart,
    label: { en: "B2B Demand Forecasting & Commercial Planning", ko: "B2B 수요 예측 및 영업 계획 수립" },
    desc: {
      en: "Establishing structured, data-driven sales plans by analyzing global market trends and historical volume. Experienced in managing cross-border inventory levels and aligning product purchasing schedules with forecasted client demand to optimize supply chain efficiency.",
      ko: "글로벌 시장 트렌드와 과거 판매 데이터를 기반으로 구조화된 영업 계획을 수립합니다. 해외 법인 및 바이어의 수요를 예측하고, 이에 맞춰 제품 구매 및 재고 수준을 최적화함으로써 공급망 운영의 효율성을 높입니다.",
    },
  },
  {
    icon: Globe2,
    label: { en: "International Account Management & Channel Expansion", ko: "글로벌 신규 채널 발굴 및 바이어 관리" },
    desc: {
      en: "Sourcing, vetting, and managing global B2B corporate accounts and distributor networks across diverse international markets. Experienced in conducting cross-cultural negotiations, managing corporate client partnerships, and identifying target entry points for technical and industrial goods.",
      ko: "유럽, 아시아, 미주 등 다양한 글로벌 시장에서 역량 있는 B2B 바이어 및 유통 파트너사를 발굴하고 협력 관계를 구축합니다. 이기종 문화권 간의 비즈니스 협상을 원활히 조율하며, 장기적인 파트너십을 유치하고 관리합니다.",
    },
  },
  {
    icon: Megaphone,
    label: { en: "Export Operations, Documentation & Financial Monitoring", ko: "수출 통관 서류 실무 및 채권 관리" },
    desc: {
      en: "Executing end-to-end global export workflows, ensuring absolute compliance with international trade regulations, customs protocols, and freight documentation. Proactively monitors post-sale performance metrics, tracking accounts receivable and corporate credit risk to safeguard transactional liquidity.",
      ko: "국가별 무역 규제 및 통관 프로세스에 부합하는 수출 선적 서류(B/L, Invoice, P/L 등) 및 물류 프로세스를 정확하게 처리합니다. 더불어, 수출 이행 후 매출채권 회수 현황과 대금 결제 리스크를 실시간으로 모니터링하여 회사의 재무 건전성을 확보합니다.",
    },
  },
];

export default function WhatIDo() {
  const { t } = useLanguage();
  return (
    <section className="py-20 md:py-28 px-4 sm:px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="mb-12 md:mb-16 max-w-2xl"
        >
          <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
            {t({ en: "What I do", ko: "하는 일" })}
          </p>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight">
            {t({
              en: "Core Capabilities",
              ko: "핵심 역량",
            })}
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {pillars.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.div key={i} variants={fadeIn}>
                <Link
                  to="/skills"
                  className="group block h-full p-8 bg-[#e9e5de] border border-[#2c2c2c]/10 rounded-lg hover:shadow-lg hover:border-[#2c2c2c]/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 rounded-full bg-[#2c2c2c] text-white flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <ArrowUpRight
                      size={20}
                      className="text-[#777] group-hover:text-[#2c2c2c] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                    />
                  </div>
                  <h3 className="font-['Space_Grotesk'] text-2xl mb-3">{t(p.label)}</h3>
                  <p className="font-light text-[#555] leading-relaxed">{t(p.desc)}</p>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}