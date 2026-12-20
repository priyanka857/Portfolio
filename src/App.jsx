import React from "react";
import { MotionConfig } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import SelectedWorks from "./components/SelectedWorks";
import ResearchAndLedger from "./components/ResearchAndLedger";
import Footer from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-klein focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content">
          <Hero />
          <SelectedWorks />
          <ResearchAndLedger />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
