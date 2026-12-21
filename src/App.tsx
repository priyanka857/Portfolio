import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import StickyStage from "./components/StickyStage";
import CardPeelProjects from "./components/CardPeelProjects";
import InteractiveLab from "./components/InteractiveLab";
import EditorialLedger from "./components/EditorialLedger";
import GravityFooter from "./components/GravityFooter";
import Preloader from "./components/Preloader";
import AmbientAuras from "./components/AmbientAuras";
import CustomCursor from "./components/CustomCursor";
import MobileBottomDock from "./components/MobileBottomDock";

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ["work", "lab", "research", "journey", "contact"] as const;

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("work");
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
        if (rect.top <= 240 && rect.bottom >= 160) {
          setActiveSection(id);
          break;
        }
      }
    };

    lenis.on("scroll", (e: { scroll: number; velocity?: number }) => {
      updateNav(e.scroll);
      ScrollTrigger.update();
      velocityTarget = Math.max(-3.2, Math.min(3.2, (e.velocity || 0) * 0.08));
    });

    // Lenis scroll velocity -> GSAP quickSetter skewY with smooth spring decay
    let velocityTarget = 0;
    let currentSkew = 0;
    const skewTargets = reduced
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>(".velocity-skew"));
    const setters = skewTargets.map((el) => gsap.quickSetter(el, "skewY", "deg"));

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
      if (!reduced && setters.length > 0) {
        currentSkew += (velocityTarget - currentSkew) * 0.14;
        velocityTarget *= 0.86;
        const val = Math.abs(currentSkew) < 0.01 ? 0 : currentSkew;
        setters.forEach((set) => set(val));
      }
    };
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
    if (href === "#top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -20 });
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
      <div id="top" className="min-h-screen bg-cream text-bodyInk">
        <a
          href="#main-stream"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-coral focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-coralInk"
        >
          Skip to main content
        </a>

        <Preloader />
        <AmbientAuras />
        <CustomCursor />

        {/* Asymmetric Kinetic Split-Screen: 42% Sticky Left Stage / 58% Lenis Right Stream */}
        <div className="relative z-10 flex flex-col lg:flex-row overflow-x-clip">
          <StickyStage
            activeSection={activeSection}
            scrollProgress={scrollProgress}
            onNavigate={handleNavigate}
          />

          <main id="main-stream" className="w-full lg:w-[58%] min-w-0 bg-cream">
            <CardPeelProjects onLockScroll={handleLockScroll} />
            <InteractiveLab />
            <EditorialLedger />
            <GravityFooter onNavigate={handleNavigate} />
          </main>
        </div>

        <MobileBottomDock
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />
      </div>
    </MotionConfig>
  );
}
