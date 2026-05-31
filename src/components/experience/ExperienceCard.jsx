import React from "react";
import { motion } from "framer-motion";
import { MapPin, Calendar, Briefcase, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/lib/LanguageContext";
import { fadeUp } from "@/lib/motion";

export default function ExperienceCard({ exp, index, total }) {
  const { t } = useLanguage();
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden bg-[#e9e5de] border border-[#2c2c2c]/10 hover:border-[#2c2c2c]/40 transition-colors mb-6 will-change-transform"
    >
      {/* number watermark */}
      <span className="pointer-events-none absolute top-4 right-6 font-['Space_Grotesk'] text-[90px] md:text-[120px] leading-none text-[#2c2c2c]/[0.06] select-none">
        {number}
      </span>

      {/* sliding accent bar on hover */}
      <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#2c2c2c] origin-top scale-y-0 group-hover:scale-y-100 transition-transform duration-500 ease-out" />

      <div className="relative p-6 md:p-10">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#777] mb-4">
          <span className="flex items-center gap-2">
            <Calendar size={14} />
            {exp.period}
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={14} />
            {t(exp.location)}
          </span>
          {exp.employment && (
            <span className="flex items-center gap-2">
              <Briefcase size={14} />
              {t(exp.employment)}
            </span>
          )}
        </div>

        <h3 className="font-['Space_Grotesk'] text-2xl md:text-4xl font-semibold text-[#2c2c2c] mb-2 leading-tight">
          {t(exp.company)}
        </h3>
        <p className="text-[#444] text-base md:text-lg mb-5">{t(exp.role)}</p>
        <p className="text-[#666] leading-relaxed mb-6 whitespace-pre-line max-w-4xl">
          {t(exp.description)}
        </p>

        <div className="pt-5 border-t border-[#2c2c2c]/15 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#888] mb-3">
              {t({ en: "Key responsibilities", ko: "주요 업무" })}
            </p>
            <div className="flex flex-wrap gap-2">
              {exp.responsibilities.map((r, j) => (
                <span
                  key={j}
                  className="text-xs px-3.5 py-1.5 bg-[#2c2c2c] text-[#f8f7f4] hover:bg-[#444] transition-colors"
                >
                  {t(r)}
                </span>
              ))}
            </div>
          </div>
          {exp.id && (
            <Link
              to={`/experience/${exp.id}`}
              className="group inline-flex items-center gap-2 text-sm text-[#2c2c2c] hover:text-black font-medium tracking-normal transition-colors mt-4 md:mt-0 shrink-0"
            >
              {t({ en: "Detailed", ko: "상세 보기" })}
              <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  );
}