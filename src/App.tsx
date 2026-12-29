import * as React from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MinimalNav } from "@/components/layout/MinimalNav";
import { HeroSection } from "@/components/sections/HeroSection";
import { HistoricalArchiveSection } from "@/components/sections/HistoricalArchiveSection";
import { ModernSquadSection } from "@/components/sections/ModernSquadSection";
import { TrophiesScrollytellingSection } from "@/components/sections/TrophiesScrollytellingSection";
import { BelailiSpotlightSection } from "@/components/sections/BelailiSpotlightSection";
import { SupportersSection } from "@/components/sections/SupportersSection";
import { ClimaxCrackageSection } from "@/components/sections/ClimaxCrackageSection";

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = React.useRef<Lenis | null>(null);

  React.useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    // Sync Lenis scroll events directly with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once fonts/media settle
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = React.useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.25 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return (
    <div className="relative min-h-screen bg-[#140103] text-[#EDE4E4] overflow-x-hidden">
      {/* Subtle fixed film grain overlay (desktop only to keep mobile scrolling silky smooth) */}
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none fixed inset-0 z-40 opacity-[0.035] hidden md:block"
      />

      <MinimalNav onNavigate={handleNavigate} />

      <main>
        <HeroSection />
        <HistoricalArchiveSection />
        <ModernSquadSection />
        <TrophiesScrollytellingSection />
        <BelailiSpotlightSection />
        <SupportersSection />
        <ClimaxCrackageSection />
      </main>
    </div>
  );
}

export default App;
