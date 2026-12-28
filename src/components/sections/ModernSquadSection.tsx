import * as React from "react";
import { CardsRotateSlider } from "@/components/ui/CardsRotateSlider";
import { MODERN_SQUAD_SLIDES } from "@/data/mcoData";

const MODERN_TEAM_SLIDES = MODERN_SQUAD_SLIDES.filter(
  (slide) => slide.category === "squad"
);

export const ModernSquadSection: React.FC = () => {
  return (
    <CardsRotateSlider
      id="squad"
      slides={MODERN_TEAM_SLIDES}
      eyebrow="03 · 2024 – 2026"
      titleAr="الفريق"
      titleAccentAr="الحديث"
      subtitleFr="EFFECTIF ACTUEL · MC ORAN"
      descriptionAr="تشكيلات 2024 و2025 و2026 بالقميصين الأحمر والأبيض وروح المجموعة."
      bgGradient="linear-gradient(180deg, #140103 0%, #3D050D 55%, #140103 100%)"
    />
  );
};
