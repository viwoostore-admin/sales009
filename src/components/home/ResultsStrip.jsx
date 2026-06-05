import React from "react";
import { useLanguage } from "@/lib/LanguageContext";
import immigrationLogo from "@/assets/immigration-logo.png";
import topikLogo from "@/assets/topik-logo.png";
import seoulGlobalLogo from "@/assets/seoul-global-logo.png";

const credentials = [
  {
    title: { en: "E-7 Visa Holder", ko: "E-7 비자 보유자" },
    logo: immigrationLogo,
    alt: "Korea Immigration Service Logo",
  },
  {
    title: { en: "TOPIK Level 4 (Prep 5)", ko: "TOPIK 4급 (5급 준비)" },
    logo: topikLogo,
    alt: "TOPIK Logo",
  },
  {
    title: { en: "OASIS 4+ Trade Certificate", ko: "OASIS 4+ 무역 자격증" },
    logo: seoulGlobalLogo,
    alt: "Seoul Global Center Logo",
  },
];

export default function ResultsStrip() {
  const { t } = useLanguage();
  // Quadruple the items for a seamless infinite loop
  const marqueeItems = [...credentials, ...credentials, ...credentials, ...credentials];

  return (
    <section className="py-4 overflow-hidden flex bg-white dark:bg-zinc-800 border-t border-b border-[#2c2c2c]/10 dark:border-white/10">
      <div className="flex flex-row items-center gap-4 sm:gap-8 md:gap-12 lg:gap-16 w-max animate-marquee whitespace-nowrap">
        {marqueeItems.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-2 sm:gap-3 shrink-0 opacity-35 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300 cursor-pointer"
          >
            <img
              src={item.logo}
              alt={item.alt}
              className="hidden sm:block h-6 sm:h-8 md:h-10 w-auto object-contain dark:brightness-125"
            />
            <p className="text-sm sm:text-base font-medium text-[#2c2c2c] leading-snug whitespace-nowrap">
              {t(item.title)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}