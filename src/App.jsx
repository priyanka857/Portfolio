import React, { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AmbientBackdrop from "./components/AmbientBackdrop";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutJourney from "./components/AboutJourney";
import SkillsSection from "./components/SkillsSection";
import SelectedWorks from "./components/SelectedWorks";
import ProofOfWork from "./components/ProofOfWork";
import ContactFooter from "./components/ContactFooter";

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ["home", "about", "skills", "projects", "research", "contact"];

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const lenisRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      duration: reduced ? 0.01 : 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
    });
    lenisRef.current = lenis;

    const updateNav = (scrollY) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0);

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160 && rect.bottom >= 160) {
          setActiveSection(id);
          break;
        }
      }
    };

    lenis.on("scroll", (e) => {
      updateNav(e.scroll);
      ScrollTrigger.update();
    });

    const onTick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    updateNav(window.scrollY);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href) => {
    const target = document.querySelector(href);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: href === "#home" ? 0 : -72 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-inkLight">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-aqua focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-obsidian"
        >
          Skip to main content
        </a>

        <AmbientBackdrop />
        <Navbar
          onNavigate={handleNavigate}
          scrollProgress={scrollProgress}
          activeSection={activeSection}
        />

        <main id="main-content" className="relative z-10">
          <Hero onNavigate={handleNavigate} />
          <AboutJourney />
          <SkillsSection />
          <SelectedWorks lenisRef={lenisRef} />
          <ProofOfWork />
        </main>

        <ContactFooter onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
