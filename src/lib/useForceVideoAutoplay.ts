import * as React from "react";

/**
 * Forces immediate muted inline autoplay on iOS Safari, Android Chrome, and
 * WebView browsers without showing any native play button overlay.
 */
export function useForceVideoAutoplay(
  videoRef: React.RefObject<HTMLVideoElement | null>
) {
  React.useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Enforce muted & inline attributes both via properties and DOM attributes
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "true");
    video.setAttribute("x5-playsinline", "true");

    const attemptPlay = () => {
      if (!video) return;
      video.muted = true;
      video.defaultMuted = true;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Silently ignore autoplay blocks; retry on first user gesture
        });
      }
    };

    // Attempt immediately on mount
    attemptPlay();

    // Retry on first touch or scroll for strict mobile Safari policies
    const onFirstInteraction = () => {
      attemptPlay();
    };

    window.addEventListener("touchstart", onFirstInteraction, {
      once: true,
      passive: true,
    });
    window.addEventListener("scroll", onFirstInteraction, {
      once: true,
      passive: true,
    });

    return () => {
      window.removeEventListener("touchstart", onFirstInteraction);
      window.removeEventListener("scroll", onFirstInteraction);
    };
  }, [videoRef]);
}
