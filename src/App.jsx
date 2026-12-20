import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Preloader from "./components/Preloader";
import GrainAndSpotlight from "./components/GrainAndSpotlight";
import CustomCursor from "./components/CustomCursor";
import Navbar from "./components/Navbar";
import ShaderHero from "./components/ShaderHero";
import VelocityTicker from "./components/VelocityTicker";
import CinemaProjects from "./components/CinemaProjects";
import EditorialLedger from "./components/EditorialLedger";
import GravityFooter from "./components/GravityFooter";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [ready, setReady] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lenisRef = useRef(null);
  const velocityRef = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      duration: reduced ? 0.01 : 1.15,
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
      // Gently decay velocity when idle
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
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setReady(true);
    // Refresh ScrollTrigger measurements once hero & fonts settle
    window.setTimeout(() => ScrollTrigger.refresh(), 200);
  }, []);

  return (
    <div className="min-h-screen bg-velvet text-bone">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[250] focus:bg-amber focus:text-velvet focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em]"
      >
        Skip to main content
      </a>
      <Preloader onComplete={handlePreloaderComplete} />
      <GrainAndSpotlight />
      <CustomCursor />
      <Navbar onNavigate={handleNavigate} scrollProgress={scrollProgress} />

      <main id="main-content">
        <ShaderHero
          ready={ready}
          velocityRef={velocityRef}
          onNavigate={handleNavigate}
        />
        <VelocityTicker velocityRef={velocityRef} />
        <CinemaProjects lenisRef={lenisRef} />
        <EditorialLedger />
      </main>

      <GravityFooter onNavigate={handleNavigate} />
    </div>
  );
}
