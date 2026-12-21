import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar";
import ShaderHero from "./components/ShaderHero";
import CinemaProjects from "./components/CinemaProjects";
import EditorialLedger from "./components/EditorialLedger";
import GravityFooter from "./components/GravityFooter";

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ["hero", "work", "research", "experience", "contact"] as const;

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      duration: reduced ? 0.01 : 1.08,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduced,
    });
    lenisRef.current = lenis;

    const updateNav = (scrollY: number) => {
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

    lenis.on("scroll", (e: { scroll: number }) => {
      updateNav(e.scroll);
      ScrollTrigger.update();
    });

    const onTick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    updateNav(window.scrollY);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: href === "#hero" ? 0 : -72 });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const handleLockScroll = useCallback((locked: boolean) => {
    if (locked) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-cream text-forest">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-coral focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-forestDeep"
        >
          Skip to main content
        </a>

        <Navbar
          onNavigate={handleNavigate}
          scrollProgress={scrollProgress}
          activeSection={activeSection}
        />

        <main id="main-content">
          <ShaderHero onNavigate={handleNavigate} />
          <CinemaProjects onLockScroll={handleLockScroll} />
          <EditorialLedger />
        </main>

        <GravityFooter onNavigate={handleNavigate} />
      </div>
    </MotionConfig>
  );
}
