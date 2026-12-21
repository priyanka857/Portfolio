import React, { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./components/Preloader";
import AuroraBackdrop from "./components/AuroraBackdrop";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import ShaderHero from "./components/ShaderHero";
import ProjectsShowcase from "./components/ProjectsShowcase";
import ResearchAndExperience from "./components/ResearchAndExperience";
import MagneticFooter from "./components/MagneticFooter";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [ready, setReady] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lenisRef = useRef(null);
  const velocityRef = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      duration: reduced ? 0.01 : 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (e) => {
      velocityRef.current = e.velocity || 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(Math.max(e.scroll / max, 0), 1) : 0);
      ScrollTrigger.update();
    });

    const onTick = (time) => {
      lenis.raf(time * 1000);
      velocityRef.current *= 0.92;
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href) => {
    const target = document.querySelector(href);
    if (!target) return;
    // Target GSAP pin-spacer when jumping to the pinned #work gallery so it lands at 01 / 04
    const scrollTarget = target.parentElement?.classList?.contains("pin-spacer")
      ? target.parentElement
      : target;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(scrollTarget, { offset: 0 });
    } else {
      scrollTarget.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
    window.setTimeout(() => ScrollTrigger.refresh(), 220);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-[#F4F5FA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[320] focus:rounded-full focus:bg-cyan-400 focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[#050508]"
        >
          Skip to main content
        </a>

        <Preloader onComplete={handlePreloaderComplete} />
        <AuroraBackdrop />
        <CustomCursor />
        <Navbar onNavigate={handleNavigate} scrollProgress={scrollProgress} />

        <main id="main-content" className="relative z-10">
          <ShaderHero
            ready={ready}
            velocityRef={velocityRef}
            onNavigate={handleNavigate}
          />
          <ProjectsShowcase lenisRef={lenisRef} />
          <ResearchAndExperience />
        </main>

        <MagneticFooter onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
