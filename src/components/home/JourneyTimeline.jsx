import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Globe2, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

/**
 * Each milestone may have:
 *   - video: mp4/webm URL — looped, muted, autoplays as background
 *   - poster: still image shown until video loads (and as fallback on mobile / slow conns)
 *
 * Replace the video URLs below with your own optimized files (H.264 MP4, ~1080p, < 3MB ideal).
 * Tip: also export a WebM (VP9) version and pass it via `videoWebm` for smaller sizes.
 */
const milestones = [
  {
    year: "2018",
    market: { en: "Türkiye", ko: "튀르키예" },
    region: { en: "Eurasia / MENA", ko: "유라시아 / MENA" },
    poster:
      "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1600&q=70",
    video:
      "https://cdn.coverr.co/videos/coverr-istanbul-skyline-at-sunset-1573/1080p.mp4",
    title: {
      en: "Industrial B2B in Ankara",
      ko: "앙카라 산업 B2B 경험",
    },
    impact: {
      en: "Office Manager & Technical Translator at TEMELSU — running multilingual industrial projects in Turkish, Russian and English.",
      ko: "TEMELSU에서 오피스 매니저 & 기술 번역가로 다국어 산업 프로젝트를 운영했습니다.",
    },
    metric: { en: "3 languages on the job", ko: "현장 3개 언어 운용" },
  },
  {
    year: "2020",
    market: { en: "South Korea", ko: "대한민국" },
    region: { en: "Education sector marketing", ko: "교육 분야 마케팅" },
    poster:
      "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1600&q=70",
    video:
      "https://cdn.coverr.co/videos/coverr-the-streets-of-seoul-at-night-3601/1080p.mp4",
    title: {
      en: "Marketing & content for Inha University",
      ko: "인하대학교 마케팅 & 콘텐츠 제작",
    },
    impact: {
      en: "Marketing Team Assistant & Content Creator — campaign support, event coordination, and content built for an international student audience.",
      ko: "마케팅팀 어시스턴트 & 콘텐츠 크리에이터 — 캠페인 지원, 행사 운영, 국제 학생 대상 콘텐츠 제작.",
    },
    metric: { en: "1.9 yrs · campus campaigns", ko: "1.9년 · 캠퍼스 캠페인" },
  },
  {
    year: "2021",
    market: { en: "CIS Region", ko: "CIS 지역" },
    region: { en: "Russian-speaking markets", ko: "러시아어권 시장" },
    poster:
      "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=1600&q=70",
    video:
      "https://cdn.coverr.co/videos/coverr-driving-through-a-snowy-forest-2960/1080p.mp4",
    title: {
      en: "First overseas marketing projects",
      ko: "첫 해외 마케팅 프로젝트",
    },
    impact: {
      en: "Campaigns across Kazakhstan, Uzbekistan and Russia — native-language outreach unlocked direct partnerships without agency markup.",
      ko: "카자흐스탄·우즈베키스탄·러시아 캠페인 — 모국어 기반 아웃리치로 직접 파트너십을 확보했습니다.",
    },
    metric: { en: "3 CIS countries activated", ko: "CIS 3개국 진출" },
  },
  {
    year: "2022",
    market: { en: "Europe & North America", ko: "유럽 및 북미" },
    region: { en: "English-speaking markets", ko: "영어권 시장" },
    poster:
      "https://images.unsplash.com/photo-1496588152823-86ff7695e68f?auto=format&fit=crop&w=1600&q=70",
    video:
      "https://cdn.coverr.co/videos/coverr-aerial-view-of-new-york-city-2633/1080p.mp4",
    title: {
      en: "Western market B2B funnels",
      ko: "서구 시장 B2B 퍼널 구축",
    },
    impact: {
      en: "Built inbound funnels for Korean brands targeting EU, UK and North America — SEO, lead pages, and English sales collateral that convert.",
      ko: "EU·영국·북미를 타겟으로 한 한국 브랜드 인바운드 퍼널 구축 — SEO, 리드 페이지, 영어 영업 자료로 전환을 견인했습니다.",
    },
    metric: { en: "EN-market funnels live", ko: "영어권 퍼널 운영" },
  },
  {
    year: "2024",
    market: { en: "Global", ko: "글로벌" },
    region: { en: "Worldwide go-to-market", ko: "글로벌 진출 전략" },
    poster:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=70",
    video:
      "https://cdn.coverr.co/videos/coverr-earth-rotating-in-space-1573/1080p.mp4",
    title: {
      en: "Strategic Marketing & BD lead",
      ko: "전략 마케팅 & 사업 개발 총괄",
    },
    impact: {
      en: "Owning end-to-end go-to-market for industrial automation across CIS, Türkiye, SE Asia, EU and the Americas — market analysis, partner deals, account growth.",
      ko: "CIS·튀르키예·동남아·EU·아메리카 산업 자동화 GTM을 처음부터 끝까지 총괄 — 시장 분석, 파트너 계약, 어카운트 성장 관리.",
    },
    metric: { en: "5+ regions · end-to-end", ko: "5+ 지역 · 전 과정" },
  },
];

// Word-reveal title — words rise from below with stagger
const titleContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};
const titleWord = {
  hidden: { y: "110%", opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const AUTO_INTERVAL = 6500;

// Detect reduced-motion / save-data once — used to skip videos
function useShouldAutoplayVideo() {
  const [enabled, setEnabled] = useState(true);
  useEffect(() => {
    const rm = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const saveData = navigator.connection?.saveData;
    const slow = ["slow-2g", "2g"].includes(navigator.connection?.effectiveType);
    if (rm || saveData || slow) setEnabled(false);
  }, []);
  return enabled;
}

export default function JourneyTimeline() {
  const { t } = useLanguage();
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [direction, setDirection] = useState(1);
  const intervalRef = useRef(null);
  const videoEnabled = useShouldAutoplayVideo();

  const goTo = useCallback((i) => {
    setDirection(i > active ? 1 : -1);
    setActive(((i % milestones.length) + milestones.length) % milestones.length);
  }, [active]);

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  // Auto-advance
  useEffect(() => {
    if (!playing) return;
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setActive((a) => (a + 1) % milestones.length);
    }, AUTO_INTERVAL);
    return () => clearInterval(intervalRef.current);
  }, [playing]);

  // Keyboard nav
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
      if (e.key === " ") { e.preventDefault(); setPlaying((p) => !p); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const current = milestones[active];
  const progress = ((active + 1) / milestones.length) * 100;

  // Directional slide for text content
  const slideVariants = {
    enter: (dir) => ({ opacity: 0, y: 24, x: dir * 16 }),
    center: { opacity: 1, y: 0, x: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
    exit: (dir) => ({ opacity: 0, y: -16, x: dir * -16, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }),
  };

  return (
    <section className="relative py-20 md:py-32 px-4 sm:px-6 md:px-12 bg-[#f0ece4] overflow-hidden">
      <div className="relative max-w-screen-2xl mx-auto">

        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={stagger(0.08)}
          className="max-w-3xl mb-12 md:mb-16"
        >
          <motion.div variants={fadeUp} className="flex items-center gap-2 mb-4">
            <Globe2 size={16} className="text-[#777]" />
            <p className="text-sm uppercase tracking-wider text-[#777]">
              {t({ en: "Global Journey", ko: "글로벌 여정" })}
            </p>
          </motion.div>
          <motion.h2 variants={fadeUp} className="font-['Space_Grotesk'] text-4xl md:text-6xl leading-tight mb-5 font-light tracking-tight">
            {t({ en: "Markets I've delivered in.", ko: "성과를 만들어낸 시장들." })}
          </motion.h2>
          <motion.p variants={fadeUp} className="font-light text-lg md:text-xl text-[#444]">
            {t({
              en: "Five chapters of overseas execution — from Eurasian industrial B2B to Western inbound funnels and global GTM for industrial automation.",
              ko: "다섯 단계의 해외 실행 경험 — 유라시아 산업 B2B부터 서구 인바운드 퍼널, 산업 자동화의 글로벌 GTM까지.",
            })}
          </motion.p>
        </motion.div>

        {/* === Horizontal milestone selector boxes === */}
        <div className="grid grid-cols-5 gap-2 md:gap-3 mb-4">
          {milestones.map((m, i) => {
            const isActive = active === i;
            return (
              <motion.button
                key={m.year}
                onClick={() => { goTo(i); setPlaying(false); }}
                onMouseEnter={() => { setDirection(i > active ? 1 : -1); setActive(i); setPlaying(false); }}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                className={`relative text-left px-4 py-4 border transition-all duration-300 group ${
                  isActive
                    ? "bg-[#2c2c2c] border-[#2c2c2c] text-[#f8f7f4]"
                    : "bg-[#f8f7f4] border-[#2c2c2c]/15 text-[#2c2c2c] hover:border-[#2c2c2c]/40 hover:bg-[#e9e5de]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-bar"
                    className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/40"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <div className={`font-['Space_Grotesk'] text-xl md:text-2xl font-light mb-1 ${isActive ? "text-white" : "text-[#2c2c2c]"}`}>
                  {m.year}
                </div>
                <div className={`font-['Space_Grotesk'] text-xs md:text-sm font-medium leading-tight mb-0.5 ${isActive ? "text-white" : "text-[#2c2c2c]"}`}>
                  {t(m.market)}
                </div>
                <div className={`text-[10px] uppercase tracking-wider leading-tight ${isActive ? "text-white/60" : "text-[#888]"}`}>
                  {t(m.region)}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* === Full-width main panel === */}
        <div className="relative bg-black border border-[#2c2c2c]/30 min-h-[560px] md:min-h-[680px] overflow-hidden">

          {/* Background media */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`media-${current.year}`}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 will-change-transform"
            >
              {videoEnabled && current.video ? (
                <video
                  key={current.video}
                  className="w-full h-full object-cover"
                  src={current.video}
                  poster={current.poster}
                  autoPlay muted loop playsInline preload="metadata"
                />
              ) : (
                <img
                  src={current.poster}
                  alt={typeof t(current.market) === "string" ? t(current.market) : ""}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              )}
            </motion.div>
          </AnimatePresence>

          {/* Vignettes */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/70 via-black/40 to-black/20" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

          {/* Year watermark */}
          <div className="pointer-events-none absolute -bottom-6 -left-2 font-['Space_Grotesk'] text-[160px] md:text-[280px] leading-none text-white/10 select-none tracking-tighter">
            {current.year}
          </div>

          {/* Glassy content card — bottom left */}
          <div className="relative h-full flex items-end p-5 md:p-10 lg:p-14">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.year}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="w-full max-w-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-9 shadow-2xl"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-['Space_Grotesk'] text-2xl md:text-3xl text-white">{current.year}</span>
                  <span className="h-px flex-1 max-w-[120px] bg-white/30" />
                  <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider text-white">
                    <MapPin size={12} /> {t(current.market)}
                  </div>
                </div>

                <p className="text-[11px] uppercase tracking-[0.25em] text-white/60 mb-3">
                  {t(current.region)}
                </p>

                <motion.h3
                  key={`title-${current.year}`}
                  variants={titleContainer}
                  initial="hidden"
                  animate="visible"
                  className="font-['Space_Grotesk'] text-3xl md:text-5xl leading-[1.05] tracking-tight text-white font-light mb-5"
                >
                  {(typeof t(current.title) === "string" ? t(current.title) : "")
                    .split(" ")
                    .map((w, idx) => (
                      <span key={idx} className="inline-block overflow-hidden align-baseline mr-[0.25em]">
                        <motion.span variants={titleWord} className="inline-block will-change-transform">{w}</motion.span>
                      </span>
                    ))}
                </motion.h3>

                <p className="text-white/85 leading-relaxed text-base md:text-lg mb-6">
                  {t(current.impact)}
                </p>

                <div className="inline-flex items-center gap-3 pt-4 border-t border-white/20">
                  <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">
                    {t({ en: "Milestone", ko: "마일스톤" })}
                  </span>
                  <span className="font-['Space_Grotesk'] text-base md:text-lg text-white">
                    {t(current.metric)}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Auto-advance progress bar */}
          <div className="absolute left-0 right-0 bottom-0 h-[3px] bg-white/15">
            <motion.div
              key={`bar-${current.year}-${playing}`}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: playing ? 1 : 0 }}
              transition={{ duration: playing ? AUTO_INTERVAL / 1000 : 0, ease: "linear" }}
              className="h-full bg-white origin-left will-change-transform"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-4 px-1">
          <div className="flex items-center gap-2">
            <button
              onClick={prev}
              className="w-10 h-10 border border-[#2c2c2c]/30 hover:bg-[#2c2c2c] hover:text-[#f8f7f4] hover:border-[#2c2c2c] text-[#2c2c2c] flex items-center justify-center transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 border border-[#2c2c2c]/30 hover:bg-[#2c2c2c] hover:text-[#f8f7f4] hover:border-[#2c2c2c] text-[#2c2c2c] flex items-center justify-center transition-colors"
              aria-label="Next"
            >
              <ChevronRight size={18} />
            </button>
            <button
              onClick={() => setPlaying((p) => !p)}
              className="ml-1 w-10 h-10 border border-[#2c2c2c]/30 hover:bg-[#2c2c2c] hover:text-[#f8f7f4] hover:border-[#2c2c2c] text-[#2c2c2c] flex items-center justify-center transition-colors"
              aria-label={playing ? "Pause" : "Play"}
            >
              {playing ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
          <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-[#888]">
            <span className="font-['Space_Grotesk'] text-[#2c2c2c]">{String(active + 1).padStart(2, "0")}</span>
            <span>/ {String(milestones.length).padStart(2, "0")}</span>
            <span className="hidden md:inline ml-3 text-[10px]">← → {t({ en: "to navigate", ko: "탐색" })}</span>
          </div>
        </div>

      </div>
    </section>
  );
}