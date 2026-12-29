import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Users } from "lucide-react";
import { CircularGallery } from "@/components/ui/circular-gallery";
import { SUPPORTERS } from "@/data/mcoData";

gsap.registerPlugin(ScrollTrigger);

export const SupportersSection: React.FC = () => {
  const triggerRef = React.useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = React.useState(0);

  React.useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: triggerRef.current,
        start: "top top",
        end: "+=200%",
        scrub: 0.6,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          setScrollProgress(self.progress);
        },
      });
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={triggerRef}
      id="supporters"
      className="relative w-full h-[100svh] min-h-[100svh] overflow-hidden flex flex-col justify-between py-8 sm:py-10 md:py-12"
      style={{
        background:
          "linear-gradient(180deg, #1F0206 0%, #2B0308 35%, #4A0610 75%, #140103 100%)",
      }}
    >
      {/* Top Heading */}
      <div dir="rtl" className="relative z-20 max-w-5xl mx-auto w-full px-6 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#D4AF37]/40 bg-black/55 md:backdrop-blur-md mb-3">
          <Users className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="font-oswald uppercase tracking-[0.24em] text-[11px] text-[#D4AF37]">
            05 · VISAGES D&apos;ORAN
          </span>
        </div>
        <h2 className="font-arabic font-black text-3xl sm:text-4xl md:text-5xl text-[#F5F0E6]">
          وجوه وهران وأوفياء <span className="text-[#D4AF37]">الحمراوة</span>
        </h2>
        <p className="font-arabic text-sm md:text-base text-zinc-300 mt-2 max-w-xl mx-auto">
          فنانون، أساتذة، وأبناء وهران الأوفياء — مرّر أو اسحب لاستعراض الوجوه التي تحمل حب
          المولودية في كل مجلس.
        </p>
      </div>

      {/* Circular 3D Gallery driven smoothly by GSAP ScrollTrigger progress */}
      <div className="relative z-10 flex-1 w-full flex items-center justify-center min-h-[420px]">
        <CircularGallery items={SUPPORTERS} progress={scrollProgress} />
      </div>

      {/* Bottom Scroll Progress Indicator */}
      <div className="relative z-20 max-w-md mx-auto w-full px-6 flex items-center gap-3">
        <span className="font-oswald text-[11px] tracking-widest text-[#D4AF37]">01</span>
        <div className="flex-1 h-[2px] bg-[#F5F0E6]/15 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#D4AF37] gpu transition-[transform] duration-75 origin-left"
            style={{
              transform: `scaleX(${Math.max(0.08, scrollProgress)})`,
            }}
          />
        </div>
        <span className="font-oswald text-[11px] tracking-widest text-zinc-300/70">
          {String(SUPPORTERS.length).padStart(2, "0")}
        </span>
      </div>
    </section>
  );
};
