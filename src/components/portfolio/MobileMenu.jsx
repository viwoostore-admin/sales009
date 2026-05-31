import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, Sun, Moon } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";
import { useTheme } from "@/lib/ThemeContext";

/**
 * Slide-out drawer for mobile & tablet (below lg).
 * - Right-anchored panel, comfortable for one-thumb reach
 * - Backdrop dismiss + ESC key
 * - Locks body scroll while open
 * - Large tap targets (min 48px) and clear active states
 */
export default function MobileMenu({ open, onClose, menuGroups, flatLinks }) {
  const { t, lang, toggle } = useLanguage();
  const { theme, toggle: toggleTheme } = useTheme();
  const location = useLocation();
  const [expanded, setExpanded] = useState(() => menuGroups.map((g) => g.key));

  // Lock body scroll while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // Close on ESC
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const toggleGroup = (key) =>
    setExpanded((cur) =>
      cur.includes(key) ? cur.filter((k) => k !== key) : [...cur, key]
    );

  const label = (l) => (typeof t(l) === "string" ? t(l) : "");

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#2c2c2c]/40 backdrop-blur-sm z-[60] lg:hidden"
            aria-hidden
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-0 right-0 bottom-0 z-[70] w-[88%] max-w-sm bg-[#f8f7f4] shadow-2xl lg:hidden flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#2c2c2c]/10">
              <span className="font-['Space_Grotesk'] text-lg text-[#2c2c2c]">
                {t({ en: "Menu", ko: "메뉴" })}
              </span>
              <button
                onClick={onClose}
                className="w-11 h-11 -mr-2 flex items-center justify-center text-[#2c2c2c] rounded-full hover:bg-[#2c2c2c]/5"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>

            {/* Scrollable nav */}
            <nav className="flex-1 overflow-y-auto overscroll-contain px-2 py-2">
              {menuGroups.map((group) => {
                const isOpen = expanded.includes(group.key);
                return (
                  <div key={group.key} className="border-b border-[#2c2c2c]/10">
                    <button
                      onClick={() => toggleGroup(group.key)}
                      className="w-full flex items-center justify-between px-4 py-4 min-h-[52px] text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="text-xs uppercase tracking-[0.2em] text-[#777]">
                        {label(group.label).toUpperCase()}
                      </span>
                      <ChevronDown
                        size={18}
                        className={`text-[#2c2c2c] transition-transform duration-300 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-3">
                            {group.items.map((item) => {
                              const active = location.pathname === item.to;
                              return (
                                <Link
                                  key={item.to}
                                  to={item.to}
                                  onClick={onClose}
                                  className={`block px-4 py-3 min-h-[52px] rounded-lg mx-2 my-1 transition-colors ${
                                    active
                                      ? "bg-[#2c2c2c] text-[#f8f7f4]"
                                      : "text-[#2c2c2c] hover:bg-[#2c2c2c]/5 active:bg-[#2c2c2c]/10"
                                  }`}
                                >
                                  <span className="font-['Space_Grotesk'] text-lg block">
                                    {label(item.label)}
                                  </span>
                                  {item.desc && (
                                    <span
                                      className={`text-xs font-light leading-snug mt-0.5 block ${
                                        active ? "text-[#f8f7f4]/70" : "text-[#777]"
                                      }`}
                                    >
                                      {label(item.desc)}
                                    </span>
                                  )}
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              {/* Flat links */}
              <div className="py-2">
                {flatLinks.map((l) => {
                  const active = location.pathname === l.to;
                  return (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={onClose}
                      className={`flex items-center px-4 py-4 min-h-[56px] mx-2 my-1 rounded-lg font-['Space_Grotesk'] text-lg transition-colors ${
                        active
                          ? "bg-[#2c2c2c] text-[#f8f7f4]"
                          : "text-[#2c2c2c] hover:bg-[#2c2c2c]/5 active:bg-[#2c2c2c]/10"
                      }`}
                    >
                      {label(l.label)}
                    </Link>
                  );
                })}
              </div>
            </nav>

            {/* Footer controls — within thumb reach */}
            <div className="px-5 py-4 border-t border-[#2c2c2c]/10 flex items-center justify-between gap-3 bg-[#f0ece4]">
              <button
                onClick={toggle}
                className="flex-1 h-12 rounded-full border border-[#2c2c2c] text-sm text-[#2c2c2c] hover:bg-[#2c2c2c] hover:text-[#f8f7f4] transition-colors"
                aria-label="Toggle language"
              >
                {lang === "en" ? "한국어" : "English"}
              </button>
              <button
                onClick={toggleTheme}
                className={`relative w-14 h-8 rounded-full transition-colors duration-300 shrink-0 ${
                  theme === "dark" ? "bg-[#2c2c2c]" : "bg-[#2c2c2c]/20"
                }`}
                aria-label="Toggle theme"
              >
                <span
                  className={`absolute top-1 left-1 w-6 h-6 rounded-full bg-white shadow-sm flex items-center justify-center transition-transform duration-300 ${
                    theme === "dark" ? "translate-x-6" : "translate-x-0"
                  }`}
                >
                  {theme === "dark" ? (
                    <Moon size={12} className="text-[#2c2c2c]" />
                  ) : (
                    <Sun size={12} className="text-[#2c2c2c]" />
                  )}
                </span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}