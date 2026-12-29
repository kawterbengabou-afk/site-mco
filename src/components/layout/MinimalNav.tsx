import * as React from "react";
import { cn } from "@/lib/utils";
import { McoLogo } from "@/components/ui/McoLogo";

interface MinimalNavProps {
  onNavigate?: (id: string) => void;
}

const NAV_ITEMS = [
  { id: "hero", label: "Accueil" },
  { id: "archive", label: "Archives" },
  { id: "squad", label: "Effectif" },
  { id: "belaili", label: "Belaili" },
  { id: "supporters", label: "Supporters" },
  { id: "crackage", label: "31 Déc" },
];

export const MinimalNav: React.FC<MinimalNavProps> = ({ onNavigate }) => {
  const [scrolled, setScrolled] = React.useState(false);
  const progressRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const updateScroll = () => {
      const y = window.scrollY;
      // Transition cleanly from transparent to crimson glass after scrolling past the Hero
      setScrolled(y > 80);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
      }
    };

    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300 px-4 sm:px-6 md:px-10 py-3",
        scrolled
          ? "bg-black/30 backdrop-blur-sm md:backdrop-blur-md border-b border-white/10"
          : "bg-transparent border-b border-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <a
          href="#hero"
          onClick={(e) => handleClick(e, "hero")}
          className="flex items-center gap-2.5 group shrink-0"
          aria-label="MC Oran — Accueil"
        >
          <McoLogo
            alt="Logo officiel MC Oran"
            className="w-9 h-9 md:w-10 md:h-10 text-2xl drop-shadow-[0_4px_14px_rgba(200,16,46,0.5)] transition-transform duration-300 group-hover:scale-105"
            loading="eager"
          />
        </a>

        <nav className="flex items-center gap-3 sm:gap-5 md:gap-7 overflow-x-auto no-scrollbar">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleClick(e, item.id)}
              className="font-oswald uppercase text-[10px] sm:text-xs tracking-[0.18em] text-[#F5F0E6]/85 hover:text-[#D4AF37] transition-colors whitespace-nowrap relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1.5px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <span className="hidden lg:inline-flex items-center gap-1.5 font-oswald uppercase text-[10px] tracking-[0.26em] text-[#D4AF37] border border-[#D4AF37]/35 rounded-full px-3 py-1 bg-black/50 shrink-0">
          31 · 12 · 2026
        </span>
      </div>

      {/* Razor-thin global scroll progress bar along bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-transparent overflow-hidden"
      >
        <div
          ref={progressRef}
          className="h-full w-full bg-[#D4AF37] origin-left will-change-transform"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </header>
  );
};
