import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useLanguage } from "@/lib/LanguageContext";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const stats = [
  { value: "5+", label: { en: "Years of experience", ko: "년 경력" } },
  { value: "5", label: { en: "Languages spoken", ko: "구사 언어" } },
  { value: "3", label: { en: "Countries worked in", ko: "근무 국가" } },
  { value: "3", label: { en: "Markets covered (CIS / TR / KR)", ko: "담당 시장 (CIS / TR / KR)" } },
];

function CountUp({ value }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState("");
  const match = value.match(/^(\d+)(.*)$/);

  useEffect(() => {
    if (!match) {
      setDisplayValue(value);
      return;
    }

    if (!isInView) {
      setDisplayValue(`0${match[2]}`);
      return;
    }

    const target = parseInt(match[1], 10);
    const suffix = match[2];
    const duration = 1200; // 1.2s count up duration
    const startTime = performance.now();

    function updateCount(timestamp) {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out quad
      const easeProgress = progress * (2 - progress);
      const current = Math.floor(easeProgress * target);

      setDisplayValue(`${current}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      } else {
        setDisplayValue(value);
      }
    }

    requestAnimationFrame(updateCount);
  }, [value, isInView]);

  return <span ref={ref}>{displayValue}</span>;
}

export default function StatsStrip() {
  const { t } = useLanguage();
  return (
    <section className="py-16 md:py-20 px-4 sm:px-6 md:px-12 border-y border-[#2c2c2c]/10 bg-[#e9e5de]">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        >
          {stats.map((stat, i) => (
            <motion.div key={i} variants={fadeIn} className="text-center md:text-left">
              <p className="font-['Space_Grotesk'] text-5xl md:text-7xl text-[#2c2c2c] mb-2">
                <CountUp value={stat.value} />
              </p>
              <p className="text-xs md:text-sm uppercase tracking-wider text-[#777]">
                {t(stat.label)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}