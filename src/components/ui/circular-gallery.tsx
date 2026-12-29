import * as React from "react";
import { cn } from "@/lib/utils";
import { SafeImage } from "@/components/ui/safe-media";
import type { SupporterItem } from "@/data/mcoData";

export interface CircularGalleryProps {
  items: SupporterItem[];
  /** Scroll progress from 0 to 1 provided by GSAP ScrollTrigger or parent section */
  progress?: number;
  className?: string;
}

/**
 * CircularGallery — 3D orbital gallery where ALL 4 supporter cards stay
 * visibly rendered, front-facing, depth-sorted, and unclipped on desktop & mobile.
 * Item 0 starts front-center (0deg).
 */
export const CircularGallery: React.FC<CircularGalleryProps> = ({
  items,
  progress = 0,
  className,
}) => {
  const [viewportWidth, setViewportWidth] = React.useState(1280);
  const [manualOffset, setManualOffset] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);
  const isDraggingRef = React.useRef(false);
  const startXRef = React.useRef(0);

  React.useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    window.addEventListener("resize", onResize, { passive: true });
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const count = items.length;
  const isMobile = viewportWidth < 640;
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024;

  // Compact balanced card dimensions so all 4 cards fit comfortably without clipping
  const cardW = isMobile ? 196 : isTablet ? 228 : 256;
  const cardH = isMobile ? 256 : isTablet ? 300 : 340;
  // Horizontal spread for ±1 and ±2 cards around the active center card
  const spreadX1 = isMobile ? 128 : isTablet ? 210 : 285;
  const spreadX2 = isMobile ? 186 : isTablet ? 340 : 485;

  // Continuous active float driven by GSAP ScrollTrigger progress + manual drag/click offset
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const scrollPosition = clampedProgress * Math.max(0, count - 1);
  const activeFloat = scrollPosition + manualOffset;

  const selectedIdx =
    count > 0 ? ((Math.round(activeFloat) % count) + count) % count : 0;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    startXRef.current = e.clientX;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - startXRef.current;
    startXRef.current = e.clientX;
    setManualOffset((prev) => prev - dx / (isMobile ? 170 : 240));
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const jumpToIndex = (targetIdx: number) => {
    if (count === 0) return;
    let diff = targetIdx - (((activeFloat % count) + count) % count);
    if (diff > count / 2) diff -= count;
    if (diff < -count / 2) diff += count;
    setManualOffset((prev) => prev + diff);
  };

  const activeItem = items[selectedIdx];

  return (
    <div
      className={cn(
        "relative w-full flex flex-col items-center justify-center select-none",
        className
      )}
    >
      {/* Subtle radial glow behind the 3D stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] h-[320px] sm:w-[520px] sm:h-[520px] md:w-[820px] md:h-[520px] rounded-full blur-xl md:blur-3xl opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(200,16,46,0.5) 0%, rgba(74,6,16,0.22) 52%, transparent 74%)",
        }}
      />

      {/* 3D Curved Stage — overflow-visible ensures side cards are never clipped */}
      <div
        className="relative w-full max-w-6xl mx-auto flex items-center justify-center cursor-grab active:cursor-grabbing overflow-visible px-4"
        style={{
          height: `${cardH + 56}px`,
          perspective: "1400px",
          perspectiveOrigin: "50% 50%",
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          className="relative flex items-center justify-center overflow-visible"
          style={{
            width: `${cardW}px`,
            height: `${cardH}px`,
            transformStyle: "preserve-3d",
          }}
        >
          {items.map((item, i) => {
            const itemKey = item.id || `supporter-${i}`;

            // Shortest signed circular distance from the active front card in [-count/2, count/2]
            let rel = i - activeFloat;
            rel = (((rel % count) + count) % count);
            if (rel > count / 2) rel -= count;

            const absRel = Math.abs(rel);
            const sign = rel === 0 ? 0 : rel > 0 ? 1 : -1;

            // Smooth piecewise 3D orbital curve keeping ALL 4 cards cleanly visible
            let x = 0;
            if (absRel <= 1) {
              x = sign * absRel * spreadX1;
            } else {
              const t = Math.min(1, absRel - 1);
              x = sign * (spreadX1 + t * (spreadX2 - spreadX1));
            }

            // Gentle Z depth and Y lift (never flips 180deg or goes edge-on)
            const focusFactor = Math.min(1, absRel);
            const z = 80 - absRel * 78;
            const y = absRel * (isMobile ? -8 : -6);
            const rotateY = -rel * (isMobile ? 11 : 13);
            const scale = Math.max(0.76, 1 - absRel * 0.14);
            // Spotlight focus: active card pops crisp; side cards dim deeply
            const opacity = 1 - focusFactor * 0.68; // 1.0 -> 0.32
            const brightness = 1 - focusFactor * 0.55; // 1.0 -> 0.45
            const grayscale = focusFactor * 70; // 0% -> 70%
            const zIndex = Math.round(50 - absRel * 12);
            const isFront = i === selectedIdx;

            return (
              <button
                key={itemKey}
                type="button"
                onClick={() => jumpToIndex(i)}
                aria-label={`${item.text} — ${item.subtext}`}
                aria-pressed={isFront}
                className={cn(
                  "absolute inset-0 rounded-2xl overflow-hidden bg-[#1F0206] border text-left focus:outline-none",
                  isDragging
                    ? "transition-none"
                    : "transition-[transform,opacity,filter,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isFront
                    ? "border-[#C8102E] shadow-[0_26px_90px_rgba(200,16,46,0.48)]"
                    : "border-[#F3EDE4]/15 shadow-[0_18px_46px_rgba(0,0,0,0.68)] hover:border-[#C8102E]/60"
                )}
                style={{
                  transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                  opacity,
                  filter: `brightness(${brightness.toFixed(3)}) grayscale(${grayscale.toFixed(1)}%)`,
                  zIndex,
                }}
              >
                <SafeImage
                  src={item.image}
                  alt={`${item.text} — ${item.subtext}`}
                  className="w-full h-full object-cover object-top"
                  fallbackTitle={item.text}
                  fallbackSubtitle={item.subtext}
                />

                {/* Dark crimson gradient footer */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(20,1,3,0.06) 0%, rgba(20,1,3,0.16) 50%, rgba(20,1,3,0.92) 100%)",
                  }}
                />

                {/* Tag badge */}
                <div className="absolute top-3 left-3">
                  <span className="inline-block font-oswald uppercase text-[9px] sm:text-[10px] tracking-[0.2em] px-2.5 py-0.5 rounded-full bg-black/80 border border-[#D4AF37]/55 text-[#D4AF37]">
                    {item.tag}
                  </span>
                </div>

                {/* Index badge */}
                <div className="absolute top-3 right-3">
                  <span className="font-oswald text-[10px] tracking-widest px-2 py-0.5 rounded-full bg-black/75 border border-white/15 text-[#D4AF37]/90">
                    0{i + 1}
                  </span>
                </div>

                {/* Clean French Editorial Caption */}
                <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-left">
                  <h3 className="font-oswald uppercase tracking-[0.06em] font-semibold text-lg sm:text-xl text-[#F5F0E6] leading-tight">
                    {item.text}
                  </h3>
                  <p className="font-sans italic text-xs sm:text-sm text-zinc-300 mt-0.5">
                    {item.subtext}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Active Caption Pill */}
      {activeItem && (
        <div className="relative z-20 mt-4 px-5 py-2.5 rounded-full bg-black/75 border border-[#D4AF37]/30 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
          <span className="font-oswald uppercase tracking-[0.12em] font-semibold text-[#F5F0E6] text-sm md:text-base">
            {activeItem.text}
          </span>
          <span className="text-[#D4AF37]/60">·</span>
          <span className="font-sans italic text-zinc-300 text-xs md:text-sm">
            {activeItem.subtext}
          </span>
        </div>
      )}

      {/* Quick 4-Supporter Selector Strip */}
      <div className="relative z-20 mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-4">
        {items.map((item, i) => {
          const isActive = i === selectedIdx;
          return (
            <button
              key={`thumb-${item.id}`}
              type="button"
              onClick={() => jumpToIndex(i)}
              className={cn(
                "flex items-center gap-2 pr-3 pl-1.5 py-1 rounded-full border transition-all duration-300",
                isActive
                  ? "bg-[#C8102E]/25 border-[#C8102E] text-white shadow-[0_0_20px_rgba(200,16,46,0.35)]"
                  : "bg-[#140103]/65 border-white/15 text-[#EDE4E4]/65 hover:border-[#F3EDE4]/40 hover:text-white"
              )}
            >
              <SafeImage
                src={item.image}
                alt={item.text}
                className="w-7 h-7 rounded-full object-cover object-top border border-white/20 shrink-0"
                fallbackTitle={item.text}
                fallbackSubtitle=""
              />
              <span className="font-oswald uppercase tracking-[0.1em] text-[11px] font-medium whitespace-nowrap">
                {item.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
