import React, { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function ProjectGallery({ images, title }) {
  const { t } = useLanguage();
  const scrollerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [canScroll, setCanScroll] = useState(false);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setCanScroll(max > 4);
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [images]);

  const scrollBy = (dir) => {
    const el = scrollerRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  if (!images || images.length === 0) return null;

  return (
    <section className="pb-20 md:pb-32">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-12 flex items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[#777] mb-3">
            {t({ en: "— Gallery", ko: "— 갤러리" })}
          </p>
          <h2 className="font-['Space_Grotesk'] text-3xl md:text-5xl font-light tracking-tight">
            {t({ en: "Visual story", ko: "비주얼 스토리" })}
          </h2>
        </div>
        {canScroll && (
          <div className="hidden md:flex gap-2">
            <button
              onClick={() => scrollBy(-1)}
              className="w-12 h-12 border border-[#2c2c2c]/30 hover:bg-[#2c2c2c] hover:text-[#f8f7f4] hover:border-[#2c2c2c] transition-colors flex items-center justify-center"
              aria-label="Previous"
            >
              <ArrowLeft size={18} />
            </button>
            <button
              onClick={() => scrollBy(1)}
              className="w-12 h-12 border border-[#2c2c2c]/30 hover:bg-[#2c2c2c] hover:text-[#f8f7f4] hover:border-[#2c2c2c] transition-colors flex items-center justify-center"
              aria-label="Next"
            >
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>

      <div
        ref={scrollerRef}
        className="flex gap-4 md:gap-6 overflow-x-auto snap-x snap-mandatory pl-4 sm:pl-6 md:pl-12 pr-4 sm:pr-6 md:pr-12 pb-2"
        style={{ scrollbarWidth: "none" }}
      >
        <style>{`
          [data-gallery-scroller]::-webkit-scrollbar { display: none; }
        `}</style>
        {images.map((url, i) => (
          <motion.figure
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="snap-start shrink-0 w-[85vw] sm:w-[60vw] md:w-[45vw] lg:w-[38vw] aspect-[4/3] overflow-hidden group relative"
          >
            <img
              src={url}
              alt={`${title} — ${i + 1}`}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute top-4 left-4 font-['Space_Grotesk'] text-xs uppercase tracking-[0.2em] text-white mix-blend-difference">
              {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </div>
          </motion.figure>
        ))}
      </div>

      {canScroll && (
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 md:px-12 mt-8">
          <div className="h-[2px] bg-[#2c2c2c]/15 relative overflow-hidden">
            <div
              className="absolute top-0 left-0 h-full bg-[#2c2c2c] transition-[width] duration-150"
              style={{ width: `${Math.max(8, progress * 100)}%` }}
            />
          </div>
        </div>
      )}
    </section>
  );
}