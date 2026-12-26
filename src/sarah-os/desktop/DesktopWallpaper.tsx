import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

interface DesktopWallpaperProps {
  reducedMotion: boolean;
  liveWallpaper?: boolean;
}

const WALLPAPER_CROP_CLASS =
  "absolute inset-0 h-full w-full object-cover object-[74%_45%] sm:object-[68%_48%] lg:object-center select-none";

export const DesktopWallpaper: React.FC<DesktopWallpaperProps> = ({
  reducedMotion,
  liveWallpaper = true,
}) => {
  const [imgError, setImgError] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);
  const [videoReady, setVideoReady] = useState<boolean>(false);
  const [parallax, setParallax] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const videoRef = useRef<HTMLVideoElement>(null);

  const useVideo = liveWallpaper && !reducedMotion && !videoError;

  useEffect(() => {
    const isTouchOrSmall =
      window.innerWidth < 768 || window.matchMedia("(hover: none)").matches;
    if (reducedMotion || isTouchOrSmall) {
      setParallax({ x: 0, y: 0 });
      return;
    }

    const handlePointerMove = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      setParallax({
        x: Math.round(-nx * 14 * 10) / 10,
        y: Math.round(-ny * 8 * 10) / 10,
      });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [reducedMotion]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    if (!useVideo) {
      vid.pause();
      return;
    }

    vid.muted = true;
    const playPromise = vid.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Fallback smoothly to static image if browser blocks playback
        setVideoError(true);
      });
    }
  }, [useVideo]);

  const sharedAnimate = reducedMotion
    ? { opacity: 1, x: 0, y: 0, scale: 1 }
    : {
        x: parallax.x,
        y: parallax.y,
        scale: 1.022,
        opacity: 1,
      };

  const sharedTransition = {
    x: { type: "spring" as const, stiffness: 55, damping: 24, mass: 0.8 },
    y: { type: "spring" as const, stiffness: 55, damping: 24, mass: 0.8 },
    scale: { duration: 0.6 },
    opacity: { duration: 0.55 },
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden bg-[#181B22]"
    >
      {/* Warm dusk sky fallback gradient (only visible while image/video load or if unavailable) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #273D52 0%, #5F5858 46%, #B47952 72%, #23201E 100%)",
        }}
      />

      {/* Static Golden Gate Bridge Coastal Sunset Photograph (instant poster & fallback) */}
      {!imgError && (
        <motion.img
          src="/images/golden-gate-sunset-wallpaper.jpg"
          alt=""
          decoding="async"
          loading="eager"
          onError={() => setImgError(true)}
          animate={sharedAnimate}
          transition={sharedTransition}
          className={WALLPAPER_CROP_CLASS}
        />
      )}

      {/* Seamless Looping Live Golden Gate Ocean Sunset Video */}
      {useVideo && (
        <motion.video
          ref={videoRef}
          src="/videos/golden-gate-sunset-live.mp4"
          poster="/images/golden-gate-sunset-wallpaper.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          onPlaying={() => setVideoReady(true)}
          onError={() => setVideoError(true)}
          initial={{ opacity: 0 }}
          animate={
            reducedMotion
              ? { opacity: 0, x: 0, y: 0, scale: 1 }
              : {
                  x: parallax.x,
                  y: parallax.y,
                  scale: 1.022,
                  opacity: videoReady ? 1 : 0,
                }
          }
          transition={sharedTransition}
          className={WALLPAPER_CROP_CLASS}
        />
      )}

      {/* Subtle featherlight edge grounding only (preserves natural golden-hour scenery) */}
      <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-black/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/45 to-transparent" />
    </div>
  );
};
