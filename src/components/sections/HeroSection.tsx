import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import { McoLogo } from "@/components/ui/McoLogo";
import { useForceVideoAutoplay } from "@/lib/useForceVideoAutoplay";

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = React.useRef<HTMLElement>(null);
  const videoWrapRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const yearsRef = React.useRef<HTMLDivElement>(null);
  const contentRef = React.useRef<HTMLDivElement>(null);
  const hintRef = React.useRef<HTMLDivElement>(null);
  const [videoFailed, setVideoFailed] = React.useState(false);

  useForceVideoAutoplay(videoRef);

  React.useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=145%",
          scrub: 0.7,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Monumental 1946 / 1917 zoom-out transition on scroll
      // Keep the gold-outlined years clearly legible while fading foreground text cleanly first
      tl.fromTo(
        yearsRef.current,
        { scale: 1.4, opacity: 0.36, yPercent: 4 },
        { scale: 0.9, opacity: 0.95, yPercent: -2, ease: "none", duration: 1 },
        0
      )
        .to(
          videoWrapRef.current,
          { scale: 1.08, opacity: 0.58, ease: "none", duration: 1 },
          0
        )
        .to(
          contentRef.current,
          { yPercent: -16, opacity: 0, ease: "power2.in", duration: 0.32 },
          0
        )
        .to(
          hintRef.current,
          { opacity: 0, y: 16, ease: "none", duration: 0.2 },
          0
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-[100svh] min-h-[100svh] overflow-hidden bg-[#140103] flex items-center justify-center"
    >
      {/* Background Stadium Video */}
      <div ref={videoWrapRef} className="absolute inset-0 gpu">
        {!videoFailed ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover pointer-events-none select-none"
            src="/assets/hero_stadium.mp4"
            poster="/assets/poster_hero.jpg"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            {...({ "webkit-playsinline": "true", "x5-playsinline": "true" } as React.VideoHTMLAttributes<HTMLVideoElement>)}
            onError={() => setVideoFailed(true)}
          />
        ) : (
          <img
            src="/assets/poster_hero.jpg"
            alt="ملعب مولودية وهران"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover"
          />
        )}

        {/* Subtle dark gradient overlays behind Hero text so smoke never washes out typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"
        />
      </div>

      {/* Monumental 1946 / 1917 Zoom-Out Layer */}
      <div
        ref={yearsRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center z-10 gpu select-none"
      >
        <div className="flex items-center justify-center gap-6 md:gap-14 drop-shadow-lg">
          <span
            className="font-display text-[22vw] md:text-[16vw] leading-none tracking-tight"
            style={{ WebkitTextStroke: "1px rgba(212, 175, 55, 0.7)", color: "transparent" }}
          >
            1946
          </span>
          <span className="w-2 h-2 md:w-3.5 md:h-3.5 rounded-full bg-[#D4AF37] shadow-[0_0_24px_rgba(212,175,55,0.85)]" />
          <span
            className="font-display text-[22vw] md:text-[16vw] leading-none tracking-tight"
            style={{ WebkitTextStroke: "1px rgba(212, 175, 55, 0.7)", color: "transparent" }}
          >
            1917
          </span>
        </div>
        <p className="font-oswald uppercase tracking-[0.45em] text-[10px] md:text-xs text-[#D4AF37]/85 mt-2 drop-shadow-lg">
          ORAN · LA RADIEUSE · 31 DÉCEMBRE 2026
        </p>
      </div>

      {/* Foreground Centerpiece */}
      <div
        ref={contentRef}
        className="relative z-20 flex flex-col items-center text-center px-6 max-w-4xl gpu"
      >
        <div className="relative flex items-center justify-center my-5">
          {/* Soft pulsing red radial glow behind logo */}
          <div className="absolute w-32 h-32 md:w-44 md:h-44 bg-red-600/35 rounded-full blur-xl md:blur-3xl animate-pulse-slow pointer-events-none" />

          {/* Official MCO logo with layered 3D drop shadows */}
          <McoLogo
            alt="MCO Logo"
            className="relative z-10 w-20 md:w-28 h-auto object-contain transition-transform duration-500 hover:scale-105 drop-shadow-[0_14px_22px_rgba(0,0,0,0.95)] drop-shadow-[0_0_18px_rgba(220,38,38,0.5)]"
            loading="eager"
          />
        </div>

        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#D4AF37]/35 bg-black/55 md:backdrop-blur-md mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
          <span className="font-oswald text-[10px] sm:text-[11px] tracking-[0.24em] uppercase text-[#F5F0E6]/90">
            Mouloudia Club d&apos;Oran · Launch{" "}
            <span className="text-[#D4AF37]">31.12.2026</span>
          </span>
        </div>

        <h1
          className="font-display text-4xl sm:text-6xl md:text-7xl tracking-[0.12em] uppercase bg-gradient-to-b from-[#FFFDF7] via-[#F5F0E6] to-[#C8B9A6] bg-clip-text text-transparent hover:scale-105 transition-transform duration-500 cursor-default"
          style={{
            textShadow:
              "0 2px 0 #7f1d1d, 0 4px 0 #450a0a, 0 8px 18px rgba(0,0,0,0.9), 0 0 28px rgba(220,38,38,0.55)",
          }}
        >
          MC ORAN
        </h1>

        <p
          dir="rtl"
          className="font-arabic font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F0E6] mt-3 tracking-wide [text-shadow:0_4px_20px_rgba(0,0,0,0.85)]"
        >
          الحمراوة .. ذاكرة مدينة
        </p>

        <p
          dir="rtl"
          className="font-arabic text-sm sm:text-base md:text-lg text-zinc-300 mt-4 max-w-xl leading-relaxed [text-shadow:0_2px_14px_rgba(0,0,0,0.9)]"
        >
          رحلة بصرية عبر الأجيال، من ملاعب السبعينات إلى وهج 31 ديسمبر.. حيث تشتعل وهران كل عام
          وفاءً لاسم مولودية وهران.
        </p>
      </div>

      {/* Scroll Hint */}
      <div
        ref={hintRef}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[#F3EDE4]/70"
      >
        <span dir="rtl" className="font-arabic text-xs tracking-wide text-zinc-300">
          مرّر للأسفل لبدء الرحلة
        </span>
        <ChevronDown className="w-5 h-5 animate-bounce text-[#D4AF37]" />
      </div>
    </section>
  );
};
