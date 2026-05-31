import React from "react";
import { useLanguage } from "@/lib/LanguageContext";
import { motion } from "framer-motion";

export default function CategoryFilter({ categories, active, onChange }) {
  const { t } = useLanguage();

  return (
    <div className="border-y border-[#2c2c2c]/15">
      <div className="flex flex-wrap items-stretch divide-x divide-[#2c2c2c]/15">
        {categories.map((cat, i) => {
          const isActive = active === cat.value;
          return (
            <button
              key={cat.value}
              onClick={() => onChange(cat.value)}
              className={`group relative flex-1 min-w-[120px] sm:min-w-[160px] px-5 sm:px-8 py-5 sm:py-6 text-left transition-colors duration-300 ${
                isActive
                  ? "bg-[#2c2c2c] text-[#f8f7f4]"
                  : "bg-transparent text-[#2c2c2c] hover:bg-[#2c2c2c]/5"
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className={`font-['Space_Grotesk'] text-[10px] uppercase tracking-[0.2em] tabular-nums ${
                  isActive ? "opacity-70" : "text-[#777]"
                }`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                {typeof cat.count === "number" && (
                  <span className={`font-['Space_Grotesk'] text-xs tabular-nums ${
                    isActive ? "opacity-70" : "text-[#777]"
                  }`}>
                    {String(cat.count).padStart(2, "0")}
                  </span>
                )}
              </div>
              <div className="mt-3 sm:mt-5 flex items-baseline justify-between gap-3">
                <span className="font-['Space_Grotesk'] text-xl sm:text-2xl md:text-3xl tracking-tight font-light">
                  {t(cat.label)}
                </span>
                <span className={`text-lg transition-all duration-300 ${
                  isActive
                    ? "opacity-100 translate-x-0"
                    : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                }`}>
                  →
                </span>
              </div>
              {isActive && (
                <motion.div
                  layoutId="category-underline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#f8f7f4]"
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}