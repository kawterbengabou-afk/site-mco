import * as React from "react";
import { ChevronLeft, ChevronRight, Sparkles, HeartHandshake } from "lucide-react";
import { cn } from "@/lib/utils";
import { SafeImage } from "@/components/ui/safe-media";
import type { ArchiveSlide } from "@/data/mcoData";

export interface CurvedLensCarouselProps {
  slides: ArchiveSlide[];
  className?: string;
  stageBg?: string;
  inkColor?: string;
  /** Optional external 0..1 progress from GSAP ScrollTrigger */
  scrollProgress?: number;
  initialIndex?: number;
  onActiveChange?: (slide: ArchiveSlide, index: number) => void;
}

/**
 * CurvedLensCarousel — 3D cylindrical curved stage adapted for MC Oran
 * Stage background: #1F0206 | Ink: #f3ede4
 * Strictly GPU-accelerated (transform, opacity).
 */
export const CurvedLensCarousel: React.FC<CurvedLensCarouselProps> = ({
  slides,
  className,
  stageBg = "#1F0206",
  inkColor = "#f3ede4",
  scrollProgress,
  initialIndex = 0,
  onActiveChange,
}) => {
  const count = slides.length;
  const [activeIndex, setActiveIndex] = React.useState(initialIndex);
  const [dragOffset, setDragOffset] = React.useState(0);
  const [isDragging, setIsDragging] = React.useState(false);
  const dragStartX = React.useRef<number | null>(null);
  const [viewportWidth, setViewportWidth] = React.useState(1280);

  React.useEffect(() => {
    const update = () => setViewportWidth(window.innerWidth);
    update();
    window.addEventListener("resize", update, { passive: true });
    return () => window.removeEventListener("resize", update);
  }, []);

  // Optionally sync active index softly from external scroll progress if not dragging
  React.useEffect(() => {
    if (typeof scrollProgress !== "number" || isDragging || count <= 1) return;
    const clamped = Math.max(0, Math.min(1, scrollProgress));
    const idx = Math.min(count - 1, Math.round(clamped * (count - 1)));
    setActiveIndex(idx);
  }, [scrollProgress, count, isDragging]);

  React.useEffect(() => {
    if (slides[activeIndex]) {
      onActiveChange?.(slides[activeIndex], activeIndex);
    }
  }, [activeIndex, slides, onActiveChange]);

  const stepBy = React.useCallback(
    (delta: number) => {
      if (count === 0) return;
      setActiveIndex((prev) => (prev + delta + count) % count);
    },
    [count]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartX.current === null) return;
    setDragOffset(e.clientX - dragStartX.current);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    const threshold = 55;
    if (dragOffset < -threshold) {
      stepBy(1);
    } else if (dragOffset > threshold) {
      stepBy(-1);
    }
    setIsDragging(false);
    setDragOffset(0);
    dragStartX.current = null;
  };

  const isMobile = viewportWidth < 768;
  const cardWidth = isMobile ? Math.min(280, viewportWidth - 64) : 340;
  const spacing = isMobile ? 255 : 335;
  const radius = isMobile ? 640 : 960;

  const activeSlide = slides[activeIndex];

  return (
    <div
      className={cn("relative w-full overflow-hidden select-none rounded-3xl", className)}
      style={{
        backgroundColor: stageBg,
        color: inkColor,
      }}
    >
      {/* Ambient radial crimson aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 44%, rgba(200,16,46,0.22) 0%, rgba(74,6,16,0.14) 36%, rgba(31,2,6,0.92) 78%)",
        }}
      />

      {/* Curved Top/Bottom Vignette (Lens feel) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 z-20"
        style={{
          background: `linear-gradient(180deg, ${stageBg} 0%, transparent 100%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 z-20"
        style={{
          background: `linear-gradient(0deg, ${stageBg} 0%, transparent 100%)`,
        }}
      />

      {/* 3D Curved Stage */}
      <div
        className="lens-stage relative w-full h-[460px] md:h-[540px] flex items-center justify-center cursor-grab active:cursor-grabbing z-10"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") stepBy(1);
          if (e.key === "ArrowLeft") stepBy(-1);
        }}
        tabIndex={0}
        role="region"
        aria-label="أرشيف مولودية وهران ثلاثي الأبعاد"
      >
        {slides.map((slide, idx) => {
          // Shortest signed circular distance
          let rel = idx - activeIndex;
          if (rel > count / 2) rel -= count;
          if (rel < -count / 2) rel += count;

          // Apply continuous drag feedback in slide units
          const dragUnit = dragOffset / spacing;
          const pos = rel + dragUnit;
          const absPos = Math.abs(pos);

          // Skip rendering far off-axis cards for rock-solid 60fps
          if (absPos > 3.6) return null;

          // Cylindrical curve math
          const theta = pos * (isMobile ? 0.36 : 0.31);
          const x = Math.sin(theta) * radius;
          const z = (Math.cos(theta) - 1) * radius * 0.95;
          const rotateY = -theta * (180 / Math.PI) * 0.92;
          const scale = Math.max(0.76, 1 - absPos * 0.08);
          const opacity = Math.max(0, 1 - Math.max(0, absPos - 0.5) * 0.34);
          const isCenter = Math.abs(rel) === 0;
          const isBelaili = slide.category === "belaili";
          const isTribute = slide.isTributeSlot;

          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => {
                if (Math.abs(dragOffset) < 10) setActiveIndex(idx);
              }}
              className={cn(
                "lens-card absolute rounded-2xl overflow-hidden text-left focus:outline-none",
                isDragging ? "transition-none" : "transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isCenter
                  ? isBelaili
                    ? "ring-2 ring-[#C8102E] shadow-[0_24px_80px_rgba(200,16,46,0.45)]"
                    : "ring-1 ring-[#F3EDE4]/45 shadow-[0_24px_70px_rgba(0,0,0,0.75)]"
                  : "ring-1 ring-white/10"
              )}
              style={{
                width: `${cardWidth}px`,
                height: isMobile ? "380px" : "440px",
                transform: `translate3d(${x.toFixed(1)}px, 0, ${z.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                opacity,
                zIndex: Math.round(100 - absPos * 10),
                pointerEvents: absPos < 2.6 ? "auto" : "none",
              }}
              aria-label={`${slide.titleAr} (${slide.year})`}
              aria-pressed={isCenter}
            >
              <SafeImage
                src={slide.src}
                alt={slide.alt}
                className="w-full h-full object-cover object-top"
                fallbackTitle={slide.titleAr}
                fallbackSubtitle={slide.year}
              />

              {/* Rich dark crimson gradient scrim */}
              <div
                className="absolute inset-0"
                style={{
                  background: isBelaili
                    ? "linear-gradient(180deg, rgba(20,1,3,0.12) 0%, rgba(20,1,3,0.28) 45%, rgba(20,1,3,0.92) 100%)"
                    : "linear-gradient(180deg, rgba(20,1,3,0.08) 0%, rgba(20,1,3,0.25) 50%, rgba(20,1,3,0.92) 100%)",
                }}
              />

              {/* Top badge row */}
              <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2">
                <span className="font-display tracking-widest text-xs md:text-sm px-2.5 py-1 rounded-full bg-[#140103]/75 backdrop-blur-md border border-white/15 text-white">
                  {slide.year}
                </span>

                {isBelaili && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-arabic font-bold px-2.5 py-1 rounded-full bg-[#C8102E] text-white shadow-lg">
                    <Sparkles className="w-3 h-3" />
                    نجم الباهية
                  </span>
                )}

                {isTribute && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-arabic font-bold px-2.5 py-1 rounded-full bg-[#F3EDE4] text-[#1F0206] shadow-lg">
                    <HeartHandshake className="w-3 h-3" />
                    مكان مخصص للجد
                  </span>
                )}
              </div>

              {/* Bottom caption inside card */}
              <div dir="rtl" className="absolute bottom-0 inset-x-0 p-5 text-right">
                <p
                  dir="ltr"
                  className="font-oswald uppercase tracking-[0.18em] text-[10px] text-[#F3EDE4]/70 mb-1"
                >
                  {slide.titleFr}
                </p>
                <h3 className="font-arabic font-extrabold text-xl md:text-2xl text-white leading-snug">
                  {slide.titleAr}
                </h3>
                <p className="font-arabic text-xs md:text-sm text-[#EDE4E4]/85 mt-1.5 leading-relaxed line-clamp-2">
                  {slide.captionAr}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Bottom Controls & Active Info Bar */}
      <div className="relative z-30 flex flex-col md:flex-row items-center justify-between gap-4 px-5 md:px-8 pb-6 pt-2">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="الصورة السابقة"
            className="w-10 h-10 rounded-full border border-[#F3EDE4]/25 bg-[#140103]/70 hover:bg-[#C8102E] hover:border-[#C8102E] text-[#F3EDE4] flex items-center justify-center transition-colors duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="الصورة التالية"
            className="w-10 h-10 rounded-full border border-[#F3EDE4]/25 bg-[#140103]/70 hover:bg-[#C8102E] hover:border-[#C8102E] text-[#F3EDE4] flex items-center justify-center transition-colors duration-200"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <span className="font-oswald text-sm tracking-widest text-[#F3EDE4]/80 ml-1">
            {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </span>
        </div>

        {/* Dot indicator strip */}
        <div className="flex items-center gap-1.5 flex-wrap justify-center">
          {slides.map((s, i) => (
            <button
              key={`dot-${s.id}`}
              type="button"
              onClick={() => setActiveIndex(i)}
              aria-label={`الانتقال إلى ${s.titleAr}`}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === activeIndex
                  ? "w-7 bg-[#C8102E]"
                  : "w-1.5 bg-[#F3EDE4]/30 hover:bg-[#F3EDE4]/60"
              )}
            />
          ))}
        </div>

        {/* Active subtle tag */}
        <div dir="rtl" className="text-center md:text-right min-w-[160px]">
          {activeSlide && (
            <span className="font-arabic text-xs text-[#F3EDE4]/75">
              {activeSlide.isTributeSlot
                ? "استبدل ملف الصورة لاحقاً بصورة الجد"
                : activeSlide.titleAr}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
