import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/lib/LanguageContext";
import { useTheme } from "@/lib/ThemeContext";
import { Menu, ChevronDown, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import MobileMenu from "./MobileMenu";

const menuGroups = [
  {
    key: "about",
    label: { en: "About", ko: "소개" },
    rootPath: "/",
    description: {
      en: "Who I am, what I've learned, and the skills I bring.",
      ko: "저에 대해, 배워온 것, 그리고 제가 가진 역량들.",
    },
    items: [
      {
        to: "/",
        label: { en: "About", ko: "소개" },
        desc: { en: "Story, vision, working philosophy.", ko: "이야기, 비전, 업무 철학." },
      },
      {
        to: "/education",
        label: { en: "Education", ko: "학력" },
        desc: { en: "Degrees & certifications.", ko: "학위 및 자격증." },
      },
      {
        to: "/skills",
        label: { en: "Skills", ko: "역량" },
        desc: { en: "Languages, BD, marketing, web.", ko: "언어, BD, 마케팅, 웹." },
      },
    ],
  },
  {
    key: "experience",
    label: { en: "Experience", ko: "경력" },
    rootPath: "/experience",
    description: {
      en: "Where I've worked and the projects I've delivered.",
      ko: "근무한 곳들과 만들어낸 프로젝트.",
    },
    items: [
      {
        to: "/experience",
        label: { en: "Experience", ko: "경력" },
        desc: { en: "Roles, companies, responsibilities.", ko: "직무, 회사, 주요 업무." },
      },
      {
        to: "/portfolio",
        label: { en: "Portfolio", ko: "포트폴리오" },
        desc: { en: "Selected marketing, video & web work.", ko: "선별된 마케팅, 영상, 웹 작업." },
      },
      {
        to: "/vision",
        label: { en: "Career Vision", ko: "커리어 비전" },
        desc: { en: "Long-term goals and professional mission.", ko: "장기적인 목표와 직업적 사명." },
      },
    ],
  },
];

const flatLinks = [
  { to: "/contact", label: { en: "Contact", ko: "연락처" } },
];

export default function Navigation() {
  const [scrollY, setScrollY] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMega, setActiveMega] = useState(null);
  const { lang, toggle, t } = useLanguage();
  const { theme, toggle: toggleTheme } = useTheme();
  const location = useLocation();
  const closeTimer = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMega(null);
  }, [location.pathname]);

  const openMega = (key) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMega(key);
  };
  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setActiveMega(null), 150);
  };

  const isGroupActive = (group) =>
    group.items.some((i) => i.to === location.pathname);

  return (
    <>
      <nav
        onMouseLeave={scheduleClose}
        className="w-full py-4 md:py-6 fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 sm:px-6 md:px-12 bg-[#f8f7f4]/95 backdrop-blur-md shadow-sm"
      >
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
          <Link
            to="/"
            className="font-['Space_Grotesk'] text-xl md:text-2xl tracking-tight text-[#2c2c2c]"
          >
            NURSULTAN ELDIIAR
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex gap-8 font-light text-sm uppercase tracking-wider items-center text-[#2c2c2c]">
            {menuGroups.map((group) => (
              <button
                key={group.key}
                onMouseEnter={() => openMega(group.key)}
                onFocus={() => openMega(group.key)}
                className={`flex items-center gap-1.5 hover:opacity-70 transition-opacity uppercase ${isGroupActive(group) ? "border-b border-[#2c2c2c] pb-0.5" : ""
                  }`}
              >
                {(typeof t(group.label) === "string" ? t(group.label) : "").toUpperCase()}
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-300 ${activeMega === group.key ? "rotate-180" : ""
                    }`}
                />
              </button>
            ))}
            {flatLinks.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onMouseEnter={scheduleClose}
                className={`hover:opacity-70 transition-opacity uppercase ${location.pathname === l.to ? "border-b border-[#2c2c2c] pb-0.5" : ""
                  }`}
              >
                {(typeof t(l.label) === "string" ? t(l.label) : "").toUpperCase()}
              </Link>
            ))}

            {/* iOS-style sliding dark mode toggle */}
            <button
              onClick={toggleTheme}
              onMouseEnter={scheduleClose}
              className={`ml-2 relative w-12 h-6 rounded-full transition-colors duration-300 ${theme === "dark" ? "bg-[#2c2c2c]" : "bg-[#2c2c2c]/20"
                }`}
              aria-label="Toggle theme"
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm flex items-center justify-center transition-transform duration-300 ${theme === "dark" ? "translate-x-6" : "translate-x-0"
                  }`}
              >
                {theme === "dark" ? (
                  <Moon size={10} className="text-[#2c2c2c]" />
                ) : (
                  <Sun size={10} className="text-[#2c2c2c]" />
                )}
              </span>
            </button>

            <button
              onClick={toggle}
              onMouseEnter={scheduleClose}
              className="rounded-full border border-[#2c2c2c] px-3 py-1 text-xs hover:bg-[#2c2c2c] hover:text-[#f8f7f4] transition-colors"
              aria-label="Toggle language"
            >
              {lang === "en" ? "한국어" : "English"}
            </button>
          </div>

          {/* Mobile / tablet trigger */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileOpen(true)}
              className="w-11 h-11 flex items-center justify-center text-[#2c2c2c] rounded-full hover:bg-[#2c2c2c]/5"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={24} />
            </button>
          </div>
        </div>

        {/* Full-width mega menu panel — anchored flush below the nav */}
        <AnimatePresence>
          {activeMega && (
            <motion.div
              key={activeMega}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => openMega(activeMega)}
              onMouseLeave={scheduleClose}
              className="hidden lg:block absolute top-full left-0 right-0 z-40 bg-[#f8f7f4] dark:!bg-[#1d2023] border-t border-[#2c2c2c]/10 px-4 sm:px-6 md:px-12"
            >
              <div className="max-w-screen-2xl mx-auto py-12 md:py-16">
                {menuGroups
                  .filter((g) => g.key === activeMega)
                  .map((group) => (
                    <div
                      key={group.key}
                      className="grid grid-cols-12 gap-8 lg:gap-16"
                    >
                      {/* Left — section label + description */}
                      <div className="col-span-4">
                        <p className="text-[10px] uppercase tracking-[0.25em] text-[#777] mb-6">
                          — {t(group.label)}
                        </p>
                        <h3 className="font-['Space_Grotesk'] text-3xl md:text-4xl leading-[1.15] tracking-tight text-[#2c2c2c] font-light">
                          {t(group.description)}
                        </h3>
                      </div>

                      {/* Right — editorial list */}
                      <div className="col-span-8 border-t border-[#2c2c2c]/15">
                        {group.items.map((item, i) => (
                          <motion.div
                            key={item.to}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3, delay: 0.05 + i * 0.05 }}
                            className="border-b border-[#2c2c2c]/15"
                          >
                            <Link
                              to={item.to}
                              className="group flex items-baseline gap-8 py-6 hover:pl-3 transition-all duration-300"
                            >
                              <span className="font-['Space_Grotesk'] text-xs text-[#777] tabular-nums tracking-wider w-8 shrink-0">
                                {String(i + 1).padStart(2, "0")}
                              </span>

                              <div className="flex-1 flex items-baseline justify-between gap-8">
                                <span className="font-['Space_Grotesk'] text-3xl md:text-4xl text-[#2c2c2c] tracking-tight font-light group-hover:translate-x-1 transition-transform duration-300">
                                  {t(item.label)}
                                </span>
                                <span className="text-sm font-light text-[#666] leading-relaxed max-w-xs text-right hidden md:block">
                                  {t(item.desc)}
                                </span>
                              </div>

                              <span className="text-[#2c2c2c] text-xl opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300 shrink-0">
                                →
                              </span>
                            </Link>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile / tablet slide-out drawer */}
      <MobileMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        menuGroups={menuGroups}
        flatLinks={flatLinks}
      />
    </>
  );
}