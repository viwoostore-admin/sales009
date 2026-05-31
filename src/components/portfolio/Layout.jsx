import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "./Navigation";
import Footer from "./Footer";
import ScrollProgress from "@/components/motion/ScrollProgress";
import PageTransition from "@/components/motion/PageTransition";

export default function PortfolioLayout({ children }) {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 100);
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <div className="bg-[#f8f7f4] min-h-screen text-[#2c2c2c]">
      <ScrollProgress />
      <Navigation />
      <main>
        <PageTransition pathname={location.pathname}>{children}</PageTransition>
      </main>
      <Footer />
    </div>
  );
}