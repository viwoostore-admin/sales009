import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";
import { Megaphone, TrendingUp, Globe } from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const services = [
  {
    icon: TrendingUp,
    title: { en: "Global Sales & Channel Management", ko: "글로벌 세일즈 & 채널 관리" },
    description: {
      en: "End-to-end B2B sales execution — from lead generation and partner sourcing to negotiation and ongoing account management across international markets.",
      ko: "리드 발굴과 파트너 확보부터 협상, 지속적인 어카운트 관리까지 국제 시장에서의 엔드투엔드 B2B 영업을 실행합니다.",
    },
    deliverables: [
      { en: "B2B client acquisition", ko: "B2B 고객 발굴" },
      { en: "Partner & distributor sourcing", ko: "파트너 & 유통사 발굴" },
      { en: "Contract negotiation", ko: "계약 협상" },
      { en: "Sales forecasting & planning", ko: "영업 예측 & 계획" },
    ],
  },
  {
    icon: Megaphone,
    title: { en: "Export Operations & Compliance", ko: "수출 실무 & 통관 준수" },
    description: {
      en: "Seamless management of international trade logistics, ensuring efficient product delivery, customs clearance, and healthy channel economics.",
      ko: "효율적인 제품 배송, 통관 절차, 건전한 채널 경제를 보장하는 국제 무역 물류의 원활한 관리를 지원합니다.",
    },
    deliverables: [
      { en: "Export documentation & customs", ko: "수출 서류 & 통관" },
      { en: "Logistics & supply chain coordination", ko: "물류 & 공급망 조율" },
      { en: "Accounts receivable monitoring", ko: "매출채권 모니터링" },
      { en: "Inventory management", ko: "재고 관리" },
    ],
  },
  {
    icon: Globe,
    title: { en: "Market Research & Strategy", ko: "시장 조사 & 전략" },
    description: {
      en: "Data-driven market intelligence to identify new business opportunities, benchmark competitors, and formulate robust global entry strategies.",
      ko: "데이터 기반의 시장 정보 수집을 통해 새로운 비즈니스 기회를 발굴하고, 경쟁사를 벤치마킹하며, 강력한 글로벌 진출 전략을 수립합니다.",
    },
    deliverables: [
      { en: "Market & industry analysis", ko: "시장 & 산업 분석" },
      { en: "Competitor benchmarking", ko: "경쟁사 벤치마킹" },
      { en: "Tailored B2B proposals", ko: "맞춤형 B2B 제안서" },
      { en: "Cross-cultural communication", ko: "다문화 커뮤니케이션" },
    ],
  },
];

export default function Services() {
  const { t } = useLanguage();
  return (
    <section className="py-20 md:py-32 px-4 sm:px-6 md:px-12">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="mb-12 md:mb-16"
        >
          <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
            {t({ en: "What I do", ko: "제공하는 서비스" })}
          </p>
          <h2 className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight max-w-3xl">
            {t({ en: "Three disciplines, one global operator.", ko: "세 가지 전문 분야, 한 명의 글로벌 운영자." })}
          </h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                variants={fadeIn}
                className="bg-white/60 backdrop-blur-sm border border-[#2c2c2c]/10 rounded-lg p-6 md:p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="w-12 h-12 rounded-full border border-[#2c2c2c] flex items-center justify-center mb-6">
                  <Icon size={20} />
                </div>
                <h3 className="font-['Space_Grotesk'] text-2xl mb-3">{t(service.title)}</h3>
                <p className="font-light text-[#555] leading-relaxed mb-6">
                  {t(service.description)}
                </p>
                <ul className="space-y-2 pt-4 border-t border-[#2c2c2c]/10">
                  {service.deliverables.map((d, di) => (
                    <li key={di} className="text-sm text-[#2c2c2c] flex items-start gap-2">
                      <span className="text-[#777] mt-0.5">—</span>
                      {t(d)}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}