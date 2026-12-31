import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { McoLogo } from "@/components/ui/McoLogo";
import { CRACKAGE_LINES } from "@/data/mcoData";
import { useForceVideoAutoplay } from "@/lib/useForceVideoAutoplay";

gsap.registerPlugin(ScrollTrigger);

export const ClimaxCrackageSection: React.FC = () => {
  const sectionRef = React.useRef<HTMLElement>(null);
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const targetTimeRef = React.useRef(0);
  const [progress, setProgress] = React.useState(0);
  const [videoFailed, setVideoFailed] = React.useState(false);

  useForceVideoAutoplay(videoRef);

  // Smooth rAF loop to seek video currentTime gently without stutter
  React.useEffect(() => {
    let rafId = 0;

    const tick = () => {
      const video = videoRef.current;
      if (video && video.readyState >= 2 && Number.isFinite(video.duration) && video.duration > 0) {
        const current = video.currentTime;
        const target = targetTimeRef.current;
        const diff = target - current;
        if (Math.abs(diff) > 0.015) {
          video.currentTime = current + diff * 0.18;
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  React.useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "+=320%",
        scrub: 0.4,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = self.progress;
          setProgress(p);
          const video = videoRef.current;
          if (video && Number.isFinite(video.duration) && video.duration > 0) {
            targetTimeRef.current = Math.min(video.duration - 0.05, Math.max(0, p * video.duration));
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const showCredit = progress > 0.84;

  return (
    <section
      ref={sectionRef}
      id="crackage"
      className="relative w-full h-[100svh] min-h-[100svh] overflow-hidden bg-[#140103]"
    >
      {/* Scrubbed Crackage Video */}
      <div className="absolute inset-0">
        {!videoFailed ? (
          <video
            ref={videoRef}
            className="w-full h-full object-cover pointer-events-none select-none"
            src="/assets/crackage_31dec.mp4"
            poster="/assets/poster_crackage.jpg"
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
            src="/assets/poster_crackage.jpg"
            alt="كراكاج 31 ديسمبر وهران — مولودية وهران"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        )}

        {/* Deep cinematic crimson-black vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(20,1,3,0.18) 0%, rgba(20,1,3,0.62) 64%, rgba(20,1,3,0.92) 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-32"
          style={{
            background: "linear-gradient(180deg, #140103 0%, transparent 100%)",
          }}
        />
      </div>

      {/* Top Subtle Climax Indicator */}
      <div className="absolute top-8 inset-x-0 z-20 flex items-center justify-between px-6 md:px-12">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          <span className="font-oswald uppercase tracking-[0.28em] text-[11px] text-[#F5F0E6]/90">
            04 · CRACKAGE · <span className="text-[#D4AF37]">31 DÉC</span>
          </span>
        </div>
        <span className="font-display text-sm tracking-widest text-[#D4AF37]">
          {Math.round(progress * 100)}%
        </span>
      </div>

      {/* Sequential Arabic Lines Tied to Scroll Progress */}
      <div className="relative z-20 h-full flex items-center justify-center px-6 text-center pointer-events-none">
        {CRACKAGE_LINES.map((line) => {
          const span = line.end - line.start;
          const local = (progress - line.start) / span;
          const isVisible = local >= -0.05 && local <= 1.08;
          // Smooth fade in / hold / fade out (keep final line visible at end)
          let opacity = 0;
          if (line.id === "line-4") {
            opacity = local < 0 ? 0 : Math.min(1, local * 2.6);
          } else if (local >= 0 && local <= 1) {
            if (local < 0.22) opacity = local / 0.22;
            else if (local > 0.78) opacity = (1 - local) / 0.22;
            else opacity = 1;
          }
          const translateY = (1 - Math.max(0, Math.min(1, local))) * 26 - (local > 0.78 && line.id !== "line-4" ? (local - 0.78) * 60 : 0);

          if (!isVisible && opacity <= 0.01) return null;

          return (
            <div
              key={line.id}
              dir="rtl"
              className="absolute max-w-4xl px-4 gpu"
              style={{
                opacity,
                transform: `translate3d(0, ${translateY.toFixed(1)}px, 0)`,
              }}
            >
              {line.tag && (
                <span
                  dir="ltr"
                  className="inline-block font-oswald uppercase tracking-[0.32em] text-xs md:text-sm px-4 py-1 rounded-full bg-black/70 border border-[#D4AF37]/60 text-[#D4AF37] mb-6 shadow-[0_0_24px_rgba(212,175,55,0.28)]"
                >
                  {line.tag}
                </span>
              )}
              <h2
                className={
                  line.id === "line-4"
                    ? "font-arabic font-black text-3xl sm:text-5xl md:text-6xl leading-relaxed md:leading-loose text-transparent bg-clip-text bg-gradient-to-b from-[#F5F0E6] via-[#EAE2D3] to-zinc-400 drop-shadow-[0_4px_16px_rgba(220,38,38,0.45)]"
                    : "font-arabic font-black text-3xl sm:text-5xl md:text-6xl leading-relaxed text-transparent bg-clip-text bg-gradient-to-b from-[#F5F0E6] via-[#EAE2D3] to-zinc-400 drop-shadow-[0_4px_12px_rgba(220,38,38,0.4)]"
                }
              >
                {line.ar}
              </h2>
              {line.sub && (
                <p
                  dir={line.subDir ?? "auto"}
                  className={
                    line.subDir === "ltr"
                      ? line.id === "line-4"
                        ? "font-oswald uppercase tracking-[0.2em] text-base sm:text-xl md:text-2xl text-[#D4AF37] mt-6 drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)]"
                        : "font-oswald uppercase tracking-[0.18em] text-base sm:text-xl md:text-2xl text-zinc-300 mt-5 drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]"
                      : "font-arabic text-base sm:text-lg md:text-xl text-zinc-300 mt-5 leading-relaxed drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]"
                  }
                >
                  {line.sub}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Progress Line & Final Minimal Credit */}
      <div className="absolute bottom-8 inset-x-0 z-20 px-6 md:px-12 flex flex-col items-center gap-4">
        <div
          className="transition-all duration-700 ease-out text-center flex flex-col items-center"
          style={{
            opacity: showCredit ? 1 : 0,
            transform: `translate3d(0, ${showCredit ? 0 : 14}px, 0)`,
          }}
        >
          <McoLogo
            alt="Logo officiel MC Oran"
            className="w-11 h-11 text-3xl mb-2.5 drop-shadow-[0_6px_18px_rgba(200,16,46,0.55)]"
            loading="lazy"
          />
          <p className="font-oswald uppercase tracking-[0.38em] text-[11px] text-[#D4AF37]/85">
            MC ORAN · 1946 · 1917 · 2026
          </p>
          <p className="font-oswald uppercase tracking-[0.26em] text-xs text-zinc-300 mt-1.5">
            <a
              href="https://www.instagram.com/kaouther_marketing_/"
              target="_blank"
              rel="noopener noreferrer"
              className="pointer-events-auto text-[#F5F0E6]/90 hover:text-[#D4AF37] font-semibold transition-colors duration-300"
            >
              CRAFTED BY KAOUTHER MARKETING
            </a>
          </p>
        </div>

        <div className="w-full max-w-xl h-[2px] bg-white/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#D4AF37] origin-left gpu"
            style={{ transform: `scaleX(${Math.max(0.01, progress)})` }}
          />
        </div>
      </div>
    </section>
  );
};
