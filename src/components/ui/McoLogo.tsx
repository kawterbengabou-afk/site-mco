import * as React from "react";
import { cn } from "@/lib/utils";

interface McoLogoProps {
  className?: string;
  alt?: string;
  loading?: "eager" | "lazy";
}

/**
 * Renders the official MC Oran crest image directly.
 */
export const McoLogo: React.FC<McoLogoProps> = ({
  className,
  alt = "MC Oran Logo",
  loading = "eager",
}) => (
  <img
    src="/assets/mco_logo.png"
    alt={alt}
    loading={loading}
    decoding="async"
    className={cn("object-contain shrink-0", className)}
  />
);
