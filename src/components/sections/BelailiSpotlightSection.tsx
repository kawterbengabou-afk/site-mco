import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { SafeImage } from "@/components/ui/safe-media";
import { BELAILI_SPOTLIGHT } from "@/data/mcoData";

gsap.registerPlugin(ScrollTrigger);

export const BelailiSpotlightSection: React.FC = () => {
  const sectionRef = React.useRef<HTMLElement>(null);
  const primaryImgRef = React.useRef<HTMLImageElement>(null);
  const secondaryImgRef = React.useRef<HTMLImageElement>(null);

  React.useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".belaili-reveal",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.14,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 78%",
            once: true,
          },
        }
      );

      // Smooth top-anchored parallax on both portraits so head & face stay framed
      if (primaryImgRef.current) {
        gsap.fromTo(
          primaryImgRef.current,
          { yPercent: 0, scale: 1.05 },
          {
            yPercent: -4,
            scale: 1.05,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }

      if (secondaryImgRef.current) {
        gsap.fromTo(
          secondaryImgRef.current,
          { yPercent: 0, scale: 1.06 },
          {
            yPercent: -5,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="belaili"
      className="relative w-full py-24 md:py-32 px-4 sm:px-6 lg:px-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #1A0205 0%, #260307 45%, #1F0206 100%)",
      }}
    >
      {/* Monumental faint background watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 top-12 flex justify-center overflow-hidden opacity-[0.06]"
      >
        <span className="font-display text-[22vw] leading-none tracking-tight text-white whitespace-nowrap">
          BELAILI
        </span>
      </div>

      {/* Radial crimson aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[280px] sm:w-[680px] sm:h-[420px] md:w-[960px] md:h-[560px] opacity-25 blur-xl md:blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, #C8102E 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Editorial Heading */}
        <div dir="rtl" className="belaili-reveal text-right max-w-3xl ml-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/50 border border-[#D4AF37]/45 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span className="font-oswald uppercase tracking-[0.26em] text-[11px] text-[#D4AF37]">
              04 · {BELAILI_SPOTLIGHT.primary.eyebrow}
            </span>
          </div>
          <h2 className="font-arabic font-black text-4xl sm:text-5xl md:text-6xl text-[#F5F0E6] leading-tight">
            يوسف بلايلي: <span className="text-[#D4AF37]">فخر الحمراوة</span>
          </h2>
          <p className="font-arabic text-base md:text-lg text-zinc-300 mt-4 leading-relaxed">
            {BELAILI_SPOTLIGHT.primary.caption}
          </p>
        </div>

        {/* Full-Width Editorial Two-Portrait Parallax Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-stretch">
          {/* Primary Portrait */}
          <div className="belaili-reveal lg:col-span-7 relative rounded-3xl overflow-hidden border border-[#C8102E]/40 bg-[#140103] aspect-[4/3] lg:aspect-auto lg:min-h-[520px] shadow-[0_30px_100px_rgba(0,0,0,0.65)]">
            <SafeImage
              ref={primaryImgRef}
              src={BELAILI_SPOTLIGHT.primary.src}
              alt={BELAILI_SPOTLIGHT.primary.alt}
              className="w-full h-full object-cover object-top origin-top will-change-transform"
              fallbackTitle="يوسف بلايلي"
              fallbackSubtitle="فخر الحمراوة"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(20,1,3,0.08) 0%, rgba(20,1,3,0.22) 50%, rgba(20,1,3,0.92) 100%)",
              }}
            />
            <div dir="rtl" className="absolute bottom-0 inset-x-0 p-7 md:p-9 text-right">
              <p
                dir="ltr"
                className="font-oswald uppercase tracking-[0.26em] text-xs text-[#D4AF37] mb-1"
              >
                ORAN&apos;S OWN · ICON
              </p>
              <h3 className="font-arabic font-black text-2xl sm:text-3xl text-[#F5F0E6]">
                ابن الباهية بقميص المولودية
              </h3>
            </div>
          </div>

          {/* Secondary Portrait + Editorial Quote */}
          <div className="belaili-reveal lg:col-span-5 flex flex-col gap-6">
            <div className="relative flex-1 rounded-3xl overflow-hidden border border-white/15 bg-[#140103] aspect-[4/3] lg:aspect-auto lg:min-h-[340px] shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
              <SafeImage
                ref={secondaryImgRef}
                src={BELAILI_SPOTLIGHT.secondary.src}
                alt={BELAILI_SPOTLIGHT.secondary.alt}
                className="w-full h-full object-cover object-top origin-top will-change-transform"
                fallbackTitle="يوسف بلايلي"
                fallbackSubtitle="MCO ★ 11"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(20,1,3,0.06) 0%, rgba(20,1,3,0.18) 55%, rgba(20,1,3,0.88) 100%)",
                }}
              />
              <div dir="rtl" className="absolute bottom-0 inset-x-0 p-6 text-right">
                <span className="font-oswald tracking-[0.28em] text-[11px] text-[#D4AF37] block mb-1">
                  {BELAILI_SPOTLIGHT.secondary.eyebrow}
                </span>
                <p className="font-arabic font-bold text-xl text-[#F5F0E6]">
                  {BELAILI_SPOTLIGHT.secondary.title}
                </p>
              </div>
            </div>

            <div
              dir="rtl"
              className="rounded-3xl p-6 md:p-7 border border-[#F3EDE4]/15 bg-[#140103]/85 md:backdrop-blur-md text-right"
            >
              <p className="font-arabic font-bold text-lg text-[#F5F0E6] leading-relaxed">
                « {BELAILI_SPOTLIGHT.secondary.caption} »
              </p>
              <div className="mt-4 flex items-center justify-end gap-2 text-xs text-zinc-300 font-oswald tracking-[0.22em]">
                <span>MC ORAN</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                <span>EL BAHIA</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
