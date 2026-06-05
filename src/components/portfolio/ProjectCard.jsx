import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDownRight, Play } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { fadeUp } from "@/lib/motion";

export default function ProjectCard({ project, showPlay, activeFilter }) {
  const { t } = useLanguage();
  const title = t({ en: project.title_en, ko: project.title_ko || project.title_en });
  const desc = t({ en: project.description_en, ko: project.description_ko || project.description_en });
  const searchQS = activeFilter && activeFilter !== "all" ? `?category=${activeFilter}` : "";

  return (
    <motion.div
      variants={fadeUp}
      className="group relative"
      whileHover="hover"
    >
      <Link to={`/portfolio/${project.id}${searchQS}`} className="block cursor-pointer overflow-visible">
        <div className="aspect-[4/3] overflow-hidden rounded-lg relative bg-[#e9e5de]">
          {/* Image with parallax-style zoom */}
          <motion.img
            src={project.cover_image}
            alt={title}
            className="w-full h-full object-cover will-change-transform"
            loading="lazy"
            decoding="async"
            variants={{
              hover: { scale: 1.06, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
            }}
          />

          {/* Play badge */}
          {showPlay && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
              initial={{ opacity: 0 }}
              variants={{ hover: { opacity: 1 } }}
              transition={{ duration: 0.3 }}
            >
              <motion.div
                className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center"
                variants={{ hover: { scale: 1.08 } }}
                transition={{ duration: 0.3 }}
              >
                <Play size={24} className="text-[#2c2c2c] ml-1" />
              </motion.div>
            </motion.div>
          )}

          {/* Sliding caption bar from the bottom */}
          <motion.div
            className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"
            initial={{ opacity: 0, y: 12 }}
            variants={{ hover: { opacity: 1, y: 0 } }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[10px] text-white/90 font-medium tracking-normal">
              {t({ en: "View case study", ko: "케이스 보기" })} →
            </p>
          </motion.div>
        </div>

        <div className="pt-3 flex items-start justify-between gap-2 overflow-visible">
          <div className="overflow-hidden">
            <motion.h3
              className="font-medium text-sm sm:text-lg will-change-transform"
              variants={{ hover: { x: 4 } }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {title}
            </motion.h3>
            {desc && <p className="text-[#555] font-light text-xs sm:text-sm mt-1 line-clamp-2">{desc}</p>}
          </div>
          <motion.span
            className="mt-0.5 text-[#2c2c2c] inline-flex shrink-0 will-change-transform overflow-visible p-1"
            variants={{ hover: { x: 4, y: 4 } }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <ArrowDownRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </motion.span>
        </div>
      </Link>
    </motion.div>
  );
}