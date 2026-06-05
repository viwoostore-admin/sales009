import React from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/lib/LanguageContext";
import { Mail, Linkedin } from "lucide-react";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="py-16 px-4 sm:px-6 md:px-12 border-t border-gray-200 bg-[#f8f7f4]">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid grid-cols-3 md:grid-cols-4 gap-10">
          <div className="col-span-3 md:col-span-1">
            <h3 className="font-['Space_Grotesk'] text-xl mb-6 text-[#2c2c2c]">NURSULTAN ELDIIAR</h3>
            <p className="font-light text-sm text-[#555] mb-6 max-w-xs">
              {t({
                en: "Bilingual marketing, BD & web professional — bridging Korea and global markets.",
                ko: "한국과 글로벌 시장을 잇는 이중 언어 마케팅·BD·웹 전문가.",
              })}
            </p>
            <div className="flex gap-4 text-[#2c2c2c]">
              <Link to="/contact" className="hover:opacity-70 transition-opacity" aria-label="Contact">
                <Mail size={18} />
              </Link>
              <a href="https://www.linkedin.com/in/nursultan-eldiiar" target="_blank" rel="noreferrer" className="hover:opacity-70 transition-opacity" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-wider mb-4 text-[#2c2c2c]">
              {t({ en: "Explore", ko: "둘러보기" })}
            </h4>
            <ul className="space-y-3 font-light text-[#2c2c2c]">
              <li><Link to="/portfolio" className="hover:opacity-70 transition-opacity">{t({ en: "Portfolio", ko: "포트폴리오" })}</Link></li>
              <li><Link to="/skills" className="hover:opacity-70 transition-opacity">{t({ en: "Skills", ko: "역량" })}</Link></li>
              <li><Link to="/about" className="hover:opacity-70 transition-opacity">{t({ en: "About", ko: "소개" })}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-wider mb-4 text-[#2c2c2c]">
              {t({ en: "Work", ko: "작업" })}
            </h4>
            <ul className="space-y-3 font-light text-[#2c2c2c]">
              <li><Link to="/portfolio#marketing" className="hover:opacity-70 transition-opacity">{t({ en: "Marketing", ko: "마케팅" })}</Link></li>
              <li><Link to="/portfolio#video" className="hover:opacity-70 transition-opacity">{t({ en: "Video", ko: "영상" })}</Link></li>
              <li><Link to="/portfolio#web" className="hover:opacity-70 transition-opacity">{t({ en: "Web", ko: "웹" })}</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-wider mb-4 text-[#2c2c2c]">
              {t({ en: "Contact", ko: "연락처" })}
            </h4>
            <ul className="space-y-3 font-light text-[#2c2c2c]">
              <li><Link to="/contact" className="hover:opacity-70 transition-opacity">{t({ en: "Contact Point", ko: "연락 채널" })}</Link></li>
              <li><Link to="/experience" className="hover:opacity-70 transition-opacity">{t({ en: "Experience", ko: "경력" })}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-gray-200 text-sm text-[#777] font-light">
          <p>Copyright © {new Date().getFullYear()} NURSULTAN ELDIIAR {t({ en: "Confidential portfolio.Unauthorized sharing or distribution is strictly prohibited.", ko: "비밀 유지 포트폴리오. 무단 공유 및 배포를 엄격히 금지합니다." })}</p>
        </div>
      </div>
    </footer>
  );
}