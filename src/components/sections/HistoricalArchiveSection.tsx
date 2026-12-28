import * as React from "react";
import { CardsRotateSlider } from "@/components/ui/CardsRotateSlider";
import { HISTORICAL_ARCHIVE_SLIDES } from "@/data/mcoData";

const HISTORICAL_ERAS = HISTORICAL_ARCHIVE_SLIDES.filter(
  (slide) => slide.category === "era"
);

export const HistoricalArchiveSection: React.FC = () => {
  return (
    <CardsRotateSlider
      id="archive"
      slides={HISTORICAL_ERAS}
      eyebrow="02 · 1970s – 2010s"
      titleAr="الأرشيف"
      titleAccentAr="التاريخي"
      subtitleFr="ARCHIVES HISTORIQUES · MC ORAN"
      descriptionAr="رحلة في الذاكرة عبر أجيال السبعينات والثمانينات والتسعينات والألفية."
      bgGradient="linear-gradient(180deg, #140103 0%, #3D050D 50%, #140103 100%)"
    />
  );
};
