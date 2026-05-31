import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Contact() {
  const { t } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", message: "" });

  const linkedinUrl = "https://www.linkedin.com/in/nursultan-eldiiar";
  const email = "nursultan.eldiyarov9@gmail.com";

  // Use actual uploaded LinkedIn QR code in public/linkedin-qr.png
  const qrUrl = "/linkedin-qr.png";

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || "Visitor"}${form.company ? ` (${form.company})` : ""}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name}${form.company ? `, ${form.company}` : ""} (${form.email})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <div className="bg-[#f8f7f4]">
      {/* Hero */}
      <section className="pt-28 md:pt-40 pb-12 md:pb-16 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div initial="hidden" animate="visible" variants={fadeIn}>
            <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
              {t({ en: "Contact", ko: "연락처" })}
            </p>
            <h1 className="font-['Space_Grotesk'] text-4xl sm:text-5xl md:text-7xl mb-6 leading-tight">
              {t({ en: "Thank you and I look forward to hearing from you.", ko: "귀사의 소중한 연락을 기다리겠습니다." })}
            </h1>
            <p className="font-light text-lg max-w-2xl leading-relaxed">
              {t({
                en: "I welcome the opportunity to discuss how my experience can contribute to your team's long-term objectives. I am fully open to full-time career opportunities and strategic collaborations where my background in global market entry can add immediate value",
                ko: "함께 성장하며 의미 있는 결실을 만들어갈 기회를 고대합니다. 정규직 입사 제안을 포함하여, 저의 글로벌 B2B 실무 역량이 기여할 수 있는 모든 대화의 기회에 언제나 열려 있습니다. 연락해 주시면 정성을 다해 신속하게 회신해 드리겠습니다.",
              })}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main grid */}
      <section className="pb-20 md:pb-32 px-4 sm:px-6 md:px-12">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-12">
          {/* Left — contact info & QR */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="space-y-8"
          >
            <div>
              <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
                {t({ en: "Reach out", ko: "연락하기" })}
              </p>
              <div className="space-y-4">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-4 group p-4 -mx-4 rounded-lg hover:bg-[#e9e5de] transition-colors"
                >
                  <div className="w-12 h-12 rounded-full border border-[#2c2c2c] flex items-center justify-center">
                    <Mail size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs uppercase tracking-wider text-[#777]">Email</p>
                    <p className="font-medium text-base sm:text-lg truncate">{email}</p>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-[#2c2c2c] group-hover:translate-x-1 transition-transform"
                  />
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 group p-4 -mx-4 rounded-lg hover:bg-[#e9e5de] transition-colors"
                >
                  <div className="w-12 h-12 rounded-full border border-[#2c2c2c] flex items-center justify-center">
                    <Linkedin size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs uppercase tracking-wider text-[#777]">LinkedIn</p>
                    <p className="font-medium text-base sm:text-lg truncate">linkedin.com/in/nursultan-eldiiar</p>
                  </div>
                  <ArrowRight
                    size={18}
                    className="text-[#2c2c2c] group-hover:translate-x-1 transition-transform"
                  />
                </a>
              </div>
            </div>

            <div className="pt-4">
              <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
                {t({ en: "Scan to connect", ko: "스캔하여 연결하기" })}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                <div className="bg-white p-4 rounded-lg border border-[#2c2c2c]/10 shadow-sm self-start">
                  <img src={qrUrl} alt="LinkedIn QR" className="w-32 h-32 sm:w-40 sm:h-40" />
                </div>
                <p className="font-light text-[#555] sm:max-w-[180px] leading-relaxed">
                  {t({
                    en: "Scan with your phone camera to open my LinkedIn profile.",
                    ko: "휴대폰 카메라로 스캔하여 LinkedIn 프로필을 열어보세요.",
                  })}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <p className="text-sm uppercase tracking-wider text-[#777] mb-4">
              {t({ en: "Send a message", ko: "메시지 보내기" })}
            </p>
            {submitted ? (
              <div className="border border-[#2c2c2c]/10 rounded-lg p-8 bg-white/60 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#2c2c2c] text-[#f8f7f4] flex items-center justify-center flex-shrink-0">
                  <Check size={18} />
                </div>
                <div>
                  <h3 className="font-['Space_Grotesk'] text-2xl mb-2">
                    {t({ en: "Your email client is opening…", ko: "이메일 클라이언트가 열립니다…" })}
                  </h3>
                  <p className="font-light text-[#555]">
                    {t({
                      en: "If nothing happens, please email me directly at nursultan.eldiyarov9@gmail.com.",
                      ko: "열리지 않으면 nursultan.eldiyarov9@gmail.com으로 직접 보내주세요.",
                    })}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#777] mb-2">
                    {t({ en: "Name", ko: "이름" })}
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 border border-[#2c2c2c]/20 bg-transparent text-base focus:outline-none focus:border-[#2c2c2c] transition-colors rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#777] mb-2">
                    {t({ en: "Company", ko: "회사" })}
                  </label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    className="w-full px-4 py-3 border border-[#2c2c2c]/20 bg-transparent text-base focus:outline-none focus:border-[#2c2c2c] transition-colors rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#777] mb-2">
                    {t({ en: "Email", ko: "이메일" })}
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 border border-[#2c2c2c]/20 bg-transparent text-base focus:outline-none focus:border-[#2c2c2c] transition-colors rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#777] mb-2">
                    {t({ en: "Message", ko: "메시지" })}
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 border border-[#2c2c2c]/20 bg-transparent text-base focus:outline-none focus:border-[#2c2c2c] transition-colors rounded-md resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#2c2c2c] text-[#f8f7f4] text-sm uppercase tracking-wider hover:bg-[#2c2c2c]/90 transition-colors rounded-full"
                >
                  {t({ en: "Send Message", ko: "메시지 보내기" })}
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </section>
    </div>
  );
}