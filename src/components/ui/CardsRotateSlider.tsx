import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { SafeImage } from "@/components/ui/safe-media";
import type { ArchiveSlide } from "@/data/mcoData";

gsap.registerPlugin(ScrollTrigger);

export interface CardsRotateSliderProps {
  slides: ArchiveSlide[];
  id?: string;
  eyebrow: string;
  titleAr: string;
  titleAccentAr?: string;
  subtitleFr: string;
  descriptionAr?: string;
  bgGradient?: string;
  className?: string;
}

/**
 * CardsRotateSlider — Ultra-lightweight scroll-linked 3D horizontal track.
 * Pure GPU-accelerated CSS 3D transforms + GSAP ScrollTrigger (pin + scrub).
 * No WebGL, no backdrop-blur filters, zero React re-renders per scroll frame.
 */
export const CardsRotateSlider: React.FC<CardsRotateSliderProps> = ({
  slides,
  id,
  eyebrow,
  titleAr,
  titleAccentAr,
  subtitleFr,
  descriptionAr,
  bgGradient = "linear-gradient(180deg, #140103 0%, #3D050D 52%, #140103 100%)",
  className,
}) => {
  const sectionRef = React.useRef<HTMLElement>(null);
  const trackRef = React.useRef<HTMLDivElement>(null);
  const progressBarRef = React.useRef<HTMLDivElement>(null);
  const cardRefs = React.useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = React.useState(0);

  const count = slides.length;

  React.useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || count === 0) return;

    const applyCardTransforms = () => {
      const vpCenter = window.innerWidth * 0.5;
      const cards = cardRefs.current;
      let closestIdx = 0;
      let closestDist = Infinity;

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        if (!card) continue;

        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width * 0.5;
        // Distance unit based on card width + spacing so adjacent cards hit ±1 cleanly
        const stepSpan = Math.max(rect.width * 1.12, 260);
        const rawDist = (cardCenter - vpCenter) / stepSpan;
        const clamped = Math.max(-1.6, Math.min(1.6, rawDist));
        const absD = Math.min(1, Math.abs(clamped));

        // Right entry (+1): rotateY -35deg, Center (0): 0deg, Left exit (-1): +35deg
        const rotateY = Math.max(-38, Math.min(38, -clamped * 35));
        const scale = 1 - absD * 0.14; // 1.0 -> 0.86
        // Dramatic spotlight focus: active pops at 1, inactive dims to 0.32 with dark grayscale
        const opacity = 1 - absD * 0.68; // 1.0 -> 0.32
        const brightness = 1 - absD * 0.55; // 1.0 -> 0.45
        const grayscale = absD * 70; // 0% -> 70%

        card.style.transform = `translate3d(0, 0, 0) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.filter = `brightness(${brightness.toFixed(3)}) grayscale(${grayscale.toFixed(1)}%)`;

        const isCenter = Math.abs(rawDist) < 0.42;
        card.style.borderColor = isCenter
          ? "rgba(200, 16, 46, 0.92)"
          : "rgba(243, 237, 228, 0.14)";
        card.style.boxShadow = isCenter
          ? "0 28px 90px rgba(200, 16, 46, 0.38), 0 18px 60px rgba(0, 0, 0, 0.72)"
          : "0 18px 50px rgba(0, 0, 0, 0.6)";
        card.style.zIndex = String(Math.round(30 - Math.abs(clamped) * 10));

        if (Math.abs(rawDist) < closestDist) {
          closestDist = Math.abs(rawDist);
          closestIdx = i;
        }
      }

      setActiveIndex((prev) => (prev === closestIdx ? prev : closestIdx));
    };

    const getScrollDistance = () => {
      const firstCard = cardRefs.current[0];
      const lastCard = cardRefs.current[count - 1];
      if (!firstCard || !lastCard) return 0;
      const firstCenter = firstCard.offsetLeft + firstCard.offsetWidth * 0.5;
      const lastCenter = lastCard.offsetLeft + lastCard.offsetWidth * 0.5;
      return Math.max(0, lastCenter - firstCenter);
    };

    const ctx = gsap.context(() => {
      // Position track so card 0 starts dead-center in the viewport
      const setInitialOffset = () => {
        const firstCard = cardRefs.current[0];
        if (!firstCard) return 0;
        const firstCenter = firstCard.offsetLeft + firstCard.offsetWidth * 0.5;
        return window.innerWidth * 0.5 - firstCenter;
      };

      const startX = setInitialOffset();
      gsap.set(track, { x: startX });

      const scrollDist = () => getScrollDistance();

      const tween = gsap.to(track, {
        x: () => setInitialOffset() - getScrollDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.max(scrollDist() * 1.15, window.innerHeight * 2.2)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (progressBarRef.current) {
              progressBarRef.current.style.transform = `scaleX(${Math.max(0.06, self.progress).toFixed(4)})`;
            }
            applyCardTransforms();
          },
          onRefresh: () => {
            requestAnimationFrame(applyCardTransforms);
          },
        },
      });

      // Apply exact initial 3D tilts immediately on mount
      requestAnimationFrame(applyCardTransforms);

      return () => {
        tween.kill();
      };
    }, sectionRef);

    const onResize = () => {
      ScrollTrigger.refresh();
      requestAnimationFrame(applyCardTransforms);
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      window.removeEventListener("resize", onResize);
      ctx.revert();
    };
  }, [count]);

  return (
    <section
      ref={sectionRef}
      id={id}
      className={cn(
        "relative w-full h-[100svh] min-h-[100svh] overflow-hidden flex flex-col justify-between pt-16 sm:pt-20 pb-6 sm:pb-8",
        className
      )}
      style={{ background: bgGradient }}
    >
      {/* Subtle radial crimson ambience (static, GPU-cheap) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 56%, rgba(200,16,46,0.18) 0%, transparent 72%)",
        }}
      />

      {/* Section Header */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-5 sm:px-8 text-center">
        <p className="font-oswald uppercase tracking-[0.28em] text-[10px] sm:text-xs text-[#D4AF37] mb-2">
          {eyebrow}
        </p>
        <h2
          dir="rtl"
          className="font-arabic font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F0E6] leading-tight"
        >
          {titleAr}{" "}
          {titleAccentAr && (
            <span className="text-[#D4AF37]">{titleAccentAr}</span>
          )}
        </h2>
        <p className="font-oswald uppercase tracking-[0.22em] text-xs sm:text-sm text-zinc-300 mt-1">
          {subtitleFr}
        </p>
        {descriptionAr && (
          <p
            dir="rtl"
            className="font-arabic text-xs sm:text-sm md:text-base text-zinc-300/90 mt-2 max-w-xl mx-auto"
          >
            {descriptionAr}
          </p>
        )}
      </div>

      {/* 3D Perspective Stage */}
      <div
        className="relative z-10 flex-1 w-full flex items-center overflow-visible my-2"
        style={{
          perspective: "1400px",
          perspectiveOrigin: "50% 50%",
        }}
      >
        <div
          ref={trackRef}
          className="flex flex-nowrap items-center gap-6 sm:gap-10 md:gap-14 will-change-transform"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {slides.map((slide, idx) => (
            <div
              key={slide.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="relative shrink-0 rounded-2xl overflow-hidden border bg-[#1F0206] shadow-[0_24px_70px_rgba(0,0,0,0.65)] w-[82vw] max-w-[340px] sm:w-[400px] sm:max-w-none md:w-[460px] lg:w-[500px] h-[48vh] min-h-[290px] max-h-[380px] sm:h-[52vh] sm:max-h-[430px]"
              style={{
                transformStyle: "preserve-3d",
                willChange: "transform, opacity",
                borderColor:
                  idx === 0
                    ? "rgba(200, 16, 46, 0.9)"
                    : "rgba(243, 237, 228, 0.16)",
              }}
            >
              <SafeImage
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover object-top"
                loading="lazy"
                decoding="async"
                fallbackTitle={slide.titleAr}
                fallbackSubtitle={slide.year}
              />

              {/* Rich crimson/dark gradient scrim for crisp bilingual overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(20,1,3,0.12) 0%, rgba(20,1,3,0.22) 48%, rgba(20,1,3,0.92) 100%)",
                }}
              />

              {/* Year Badge */}
              <div className="absolute top-4 left-4">
                <span className="inline-block font-display text-sm sm:text-base tracking-widest px-3 py-1 rounded-full bg-black/80 border border-[#D4AF37]/55 text-[#D4AF37]">
                  {slide.year}
                </span>
              </div>

              {/* Card Index */}
              <div className="absolute top-4 right-4">
                <span className="font-oswald text-[11px] tracking-[0.2em] text-[#D4AF37]/85">
                  {String(idx + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                </span>
              </div>

              {/* Bilingual Arabic + French Overlay — compact & anchored cleanly inside viewport */}
              <div
                dir="rtl"
                className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-center"
              >
                <p
                  dir="ltr"
                  className="font-oswald uppercase tracking-[0.22em] text-[10px] sm:text-xs text-[#D4AF37] mb-0.5 [text-shadow:0_2px_10px_rgba(0,0,0,0.9)]"
                >
                  {slide.titleFr}
                </p>
                <h3 className="font-arabic font-black text-xl sm:text-2xl text-[#F5F0E6] leading-snug [text-shadow:0_2px_14px_rgba(0,0,0,0.9)]">
                  {slide.titleAr}
                </h3>
                <p className="font-arabic text-[11px] sm:text-xs text-zinc-300 mt-1 line-clamp-2 max-w-md mx-auto">
                  {slide.captionAr}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Scroll Progress Indicator */}
      <div className="relative z-20 w-full max-w-md mx-auto px-6 flex items-center gap-3">
        <span className="font-oswald text-xs tracking-widest text-[#D4AF37]">
          {String(activeIndex + 1).padStart(2, "0")}
        </span>
        <div className="flex-1 h-[2px] bg-white/15 rounded-full overflow-hidden">
          <div
            ref={progressBarRef}
            className="h-full bg-[#D4AF37] origin-left will-change-transform"
            style={{ transform: "scaleX(0.06)" }}
          />
        </div>
        <span className="font-oswald text-xs tracking-widest text-zinc-300/70">
          {String(count).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
};
