import * as React from "react";
import { cn } from "@/lib/utils";

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackTitle?: string;
  fallbackSubtitle?: string;
}

export const SafeImage = React.forwardRef<HTMLImageElement, SafeImageProps>(
  (
    {
      src,
      alt,
      className,
      fallbackTitle = "MC ORAN",
      fallbackSubtitle = "الحمراوة",
      onError,
      ...props
    },
    ref
  ) => {
    const [failed, setFailed] = React.useState(false);

    React.useEffect(() => {
      setFailed(false);
    }, [src]);

    if (failed || !src) {
      return (
        <div
          className={cn(
            "flex flex-col items-center justify-center bg-gradient-to-br from-[#2B0308] via-[#1F0206] to-[#4A0610] text-center p-6 select-none border border-[#C8102E]/30",
            className
          )}
          role="img"
          aria-label={alt || fallbackTitle}
        >
          <div className="w-14 h-14 rounded-full border border-[#C8102E]/60 flex items-center justify-center mb-3 bg-[#C8102E]/10">
            <span className="font-display text-sm tracking-widest text-white">MCO</span>
          </div>
          <p className="font-arabic font-bold text-white text-sm">{fallbackTitle}</p>
          <p className="font-arabic text-xs text-[#F3EDE4]/70 mt-1">{fallbackSubtitle}</p>
        </div>
      );
    }

    return (
      <img
        ref={ref}
        src={src}
        alt={alt}
        className={className}
        loading="lazy"
        decoding="async"
        onError={(e) => {
          setFailed(true);
          onError?.(e);
        }}
        {...props}
      />
    );
  }
);

SafeImage.displayName = "SafeImage";
