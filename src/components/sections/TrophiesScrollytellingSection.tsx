import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TROPHIES_SEQUENCE } from "@/data/mcoData";
import { useForceVideoAutoplay } from "@/lib/useForceVideoAutoplay";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export const TrophiesScrollytellingSection: React.FC = () => {
  const sectionRef = React.useRef<HTMLElement>(null);
  const videoWrapRef = React.useRef<HTMLDivElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const itemRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const [videoFailed, setVideoFailed] = React.useState(false);
  const [activeStep, setActiveStep] = React.useState(0);

  useForceVideoAutoplay(videoRef);

  React.useLayoutEffect(() => {
    const total = TROPHIES_SEQUENCE.length;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=350%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(total - 1, Math.floor(self.progress * total));
            setActiveStep((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      // Subtle continuous video zoom (1 -> 1.08) across the full sequence (transform only)
      if (videoWrapRef.current) {
        tl.fromTo(
          videoWrapRef.current,
          { scale: 1 },
          { scale: 1.08, duration: total, ease: "none" },
          0
        );
      }

      // Continuous progress bar (scaleX only)
      if (progressBarRef.current) {
        tl.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: total, ease: "none" },
          0
        );
      }

      // Sequential editorial chapter reveals (ONLY transform & opacity)
      TROPHIES_SEQUENCE.forEach((_, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;

        const isFirst = idx === 0;
        const isLast = idx === total - 1;
        const slotStart = idx;

        if (isFirst) {
          gsap.set(el, { opacity: 1, y: 0 });
          tl.to(
            el,
            { opacity: 0, y: -32, duration: 0.24, ease: "power2.in" },
            slotStart + 0.72
          );
        } else if (isLast) {
          gsap.set(el, { opacity: 0, y: 38 });
          tl.to(
            el,
            { opacity: 1, y: 0, duration: 0.28, ease: "power3.out" },
            slotStart + 0.04
          );
        } else {
          gsap.set(el, { opacity: 0, y: 38 });
          tl.to(
            el,
            { opacity: 1, y: 0, duration: 0.26, ease: "power3.out" },
            slotStart + 0.04
          );
          tl.to(
            el,
            { opacity: 0, y: -32, duration: 0.24, ease: "power2.in" },
            slotStart + 0.72
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="palmares"
      className="relative w-full h-[100svh] min-h-[100svh] overflow-hidden bg-[#140103]"
    >
      {/* Looping Muted Stadium Smoke Video with Subtle Scroll Scale */}
      <div
        ref={videoWrapRef}
        className="absolute inset-0 w-full h-full will-change-transform origin-center"
      >
        {!videoFailed ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover pointer-events-none select-none"
            src="/assets/fans_atmosphere.mp4"
            poster="/assets/poster_palmares.jpg"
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
            src="/assets/poster_palmares.jpg"
            alt="Ambiance des supporters du MC Oran"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Dark Gradient Overlay behind text over the bright red footage for crisp legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/30"
      />

      {/* Top Hairline Masthead */}
      <div className="relative z-20 pt-20 sm:pt-24 max-w-4xl mx-auto px-6 sm:px-10">
        <div className="flex items-center justify-between border-b border-[#D4AF37]/30 pb-3 drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
          <span className="font-oswald uppercase tracking-[0.28em] text-[10px] sm:text-xs text-[#D4AF37]">
            Palmarès · MC Oran
          </span>
          <span
            dir="rtl"
            className="font-arabic text-[11px] sm:text-xs text-zinc-300"
          >
            سجل الألقاب والبطولات
          </span>
        </div>
      </div>

      {/* European Editorial Chapter Stage */}
      <div className="absolute inset-0 z-10 flex items-center justify-center px-6 sm:px-10">
        {TROPHIES_SEQUENCE.map((item, idx) => {
          const yearList = item.years
            ? item.years.split("•").map((y) => y.trim())
            : [];

          return (
            <div
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="absolute inset-x-0 mx-auto max-w-4xl px-6 sm:px-10 will-change-transform drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]"
            >
              {item.isClosing ? (
                <div className="border-y border-[#D4AF37]/30 bg-black/50 backdrop-blur-[2px] px-6 sm:px-10 py-10 sm:py-14 text-center rounded-2xl">
                  <p className="font-oswald uppercase tracking-[0.36em] text-[11px] text-[#D4AF37] mb-4">
                    {item.badgeAr}
                  </p>
                  <h2 className="font-oswald uppercase tracking-[0.06em] text-3xl sm:text-5xl md:text-6xl text-[#F5F0E6] leading-tight">
                    {item.titleFr}
                  </h2>
                  <div className="w-14 h-[1px] bg-[#D4AF37] mx-auto my-6" />
                  <p
                    dir="rtl"
                    className="font-arabic font-bold text-lg sm:text-2xl text-zinc-300 leading-relaxed"
                  >
                    {item.titleAr}
                  </p>
                </div>
              ) : (
                <div className="border-y border-[#D4AF37]/25 bg-black/50 backdrop-blur-[2px] px-6 sm:px-10 py-8 sm:py-12 rounded-2xl">
                  {/* Top metadata row */}
                  <div className="flex items-baseline justify-between gap-4 mb-6">
                    <span className="font-oswald uppercase tracking-[0.26em] text-[10px] sm:text-xs text-[#D4AF37]">
                      Chapitre 0{idx + 1} / 0{TROPHIES_SEQUENCE.length - 1}
                    </span>
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={cn(
                          "font-display text-4xl sm:text-6xl leading-none drop-shadow-[0_4px_14px_rgba(0,0,0,0.85)]",
                          item.countAccent === "crimson"
                            ? "text-[#D4AF37]"
                            : "text-[#F5F0E6]"
                        )}
                      >
                        {String(item.count).padStart(2, "0")}
                      </span>
                      <span
                        dir="rtl"
                        className="font-arabic text-xs sm:text-sm text-zinc-300"
                      >
                        {item.badgeAr}
                      </span>
                    </div>
                  </div>

                  {/* Balanced French primary + subtle Arabic secondary */}
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 pb-7 border-b border-white/15">
                    <h2 className="font-oswald uppercase tracking-[0.04em] text-3xl sm:text-5xl md:text-6xl text-[#F5F0E6] leading-[0.98] max-w-2xl">
                      {item.titleFr}
                    </h2>
                    <p
                      dir="rtl"
                      className="font-arabic font-semibold text-base sm:text-xl text-zinc-300 sm:text-right shrink-0"
                    >
                      {item.titleAr}
                    </p>
                  </div>

                  {/* Crisp Year Pills + Optional Note */}
                  <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                      {yearList.map((year) => (
                        <span
                          key={`${item.id}-${year}`}
                          className="font-oswald text-sm sm:text-base tracking-[0.18em] px-3.5 py-1 rounded-full border border-[#D4AF37]/45 bg-black/75 text-[#D4AF37]"
                        >
                          {year}
                        </span>
                      ))}
                    </div>

                    {(item.noteFr || item.noteAr) && (
                      <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 bg-black/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                        <span className="font-oswald uppercase tracking-[0.14em] text-[10px] sm:text-xs text-[#F5F0E6]">
                          {item.noteFr ?? item.noteAr}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Scroll Progress Indicator */}
      <div className="absolute bottom-8 sm:bottom-10 inset-x-0 z-20 max-w-4xl mx-auto px-6 sm:px-10 flex items-center gap-4">
        <span className="font-oswald text-xs tracking-widest text-[#D4AF37]">
          {String(activeStep + 1).padStart(2, "0")}
        </span>
        <div className="flex-1 h-[1.5px] bg-white/15 rounded-full overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full bg-[#D4AF37] origin-left will-change-transform"
          />
        </div>
        <span className="font-oswald text-xs tracking-widest text-zinc-300/70">
          {String(TROPHIES_SEQUENCE.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
};
