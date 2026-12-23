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
import AmbientCanvas from "./components/AmbientCanvas";
import CustomCursor from "./components/CustomCursor";
import MobileBottomDock from "./components/MobileBottomDock";
import ThemeSwitcher from "./components/ThemeSwitcher";
import OfflineScreen from "./components/OfflineScreen";

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ["work", "lab", "research", "journey", "contact"] as const;

export default function App() {
  const [activeSection, setActiveSection] = useState("work");
  const lenisRef = useRef<Lenis | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const activeSectionRef = useRef("work");
  const clickLockUntilRef = useRef(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      lerp: reduced ? 1 : 0.11,
      smoothWheel: !reduced,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    const setSection = (next: string) => {
      if (activeSectionRef.current !== next) {
        activeSectionRef.current = next;
        setActiveSection(next);
      }
    };

    const updateNav = (scrollY: number) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(Math.max(scrollY / max, 0), 1) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(ratio, 0.03)})`;
      }

      if (performance.now() < clickLockUntilRef.current) return;

      if (max > 0 && scrollY >= max - 56) {
        setSection("contact");
        return;
      }

      const threshold = Math.min(220, window.innerHeight * 0.35);
      let current: string = SECTION_IDS[0];
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= threshold) {
          current = id;
        }
      }
      setSection(current);
    };

    // Subtle Lenis scroll velocity -> GSAP quickSetter skewY (only updates while moving)
    let velocityTarget = 0;
    let currentSkew = 0;
    const skewTargets = reduced
      ? []
      : Array.from(document.querySelectorAll<HTMLElement>(".velocity-skew"));
    const setters = skewTargets.map((el) => gsap.quickSetter(el, "skewY", "deg"));

    lenis.on("scroll", (e: { scroll: number; velocity?: number }) => {
      updateNav(e.scroll);
      ScrollTrigger.update();
      if (!reduced) {
        velocityTarget = Math.max(-2.4, Math.min(2.4, (e.velocity || 0) * 0.06));
      }
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
      if (!reduced && setters.length > 0) {
        if (Math.abs(velocityTarget) > 0.01 || Math.abs(currentSkew) > 0.01) {
          currentSkew += (velocityTarget - currentSkew) * 0.16;
          velocityTarget *= 0.84;
          const val = Math.abs(currentSkew) < 0.01 ? 0 : currentSkew;
          for (let i = 0; i < setters.length; i++) {
            setters[i](val);
          }
        }
      }
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    updateNav(window.scrollY);

    return () => {
      window.removeEventListener("load", onLoad);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((href: string) => {
    if (href === "#top") {
      activeSectionRef.current = "work";
      setActiveSection("work");
      clickLockUntilRef.current = performance.now() + 700;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 0.75 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const id = href.replace(/^#/, "");
    const target = document.getElementById(id);
    if (!target) return;

    activeSectionRef.current = id;
    setActiveSection(id);
    clickLockUntilRef.current = performance.now() + 800;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24, duration: 0.75 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - 24;
      window.scrollTo({ top, behavior: "smooth" });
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
      <div id="top" className="min-h-screen bg-cream text-bodyInk pb-24 lg:pb-0">
        <a
          href="#main-stream"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-coral focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-coralInk"
        >
          Skip to main content
        </a>

        <Preloader />
        <OfflineScreen />
        <AmbientCanvas />
        <CustomCursor />
        <ThemeSwitcher className="hidden lg:inline-flex lg:fixed lg:top-4 lg:right-5 lg:z-[140]" />

        {/* Asymmetric Kinetic Split-Screen: 42% Sticky Left Stage / 58% Lenis Right Stream */}
        <div className="relative z-10 flex flex-col lg:flex-row overflow-x-clip">
          <StickyStage
            activeSection={activeSection}
            progressBarRef={progressBarRef}
            onNavigate={handleNavigate}
          />

          <main id="main-stream" className="w-full lg:w-[56%] xl:w-[60%] min-w-0 bg-cream/80 md:bg-transparent">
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
