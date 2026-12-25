import React, { useState } from "react";
import { motion } from "framer-motion";

interface ProfilePortraitProps {
  reducedMotion: boolean;
  size?: "md" | "sm";
  glowIntensity?: "login" | "granted";
}

export const ProfilePortrait: React.FC<ProfilePortraitProps> = ({
  reducedMotion,
  size = "md",
  glowIntensity = "login",
}) => {
  const [imgError, setImgError] = useState<boolean>(false);

  const dims =
    size === "sm"
      ? "h-[74px] w-[74px] sm:h-[82px] sm:w-[82px]"
      : "h-[92px] w-[92px] sm:h-[104px] sm:w-[104px]";

  const glowColor =
    glowIntensity === "granted"
      ? "rgba(87, 221, 187, 0.32)"
      : "rgba(185, 154, 255, 0.42)";

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
      className="relative inline-flex items-center justify-center"
    >
      {/* Subtle layered lavender atmospheric halo behind photograph */}
      <motion.div
        aria-hidden="true"
        animate={
          reducedMotion
            ? undefined
            : {
                opacity: [0.46, 0.82, 0.46],
                scale: [0.97, 1.04, 0.97],
              }
        }
        transition={{
          duration: 4.2,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -inset-4 rounded-full blur-xl"
        style={{
          background: `radial-gradient(circle, ${glowColor} 0%, rgba(139, 92, 246, 0.2) 48%, transparent 76%)`,
        }}
      />

      {/* Secondary tight lavender bloom hugging frame edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-full blur-[6px]"
        style={{
          background:
            "radial-gradient(circle, rgba(196, 167, 255, 0.26) 58%, transparent 75%)",
        }}
      />

      {/* Circular portrait frame preserving Sarah's natural photograph & soft violet rim */}
      <div
        className={`relative ${dims} overflow-hidden rounded-full border border-[#E4D9FF]/60 bg-[#120C24] shadow-[0_14px_38px_rgba(8,5,18,0.82),0_0_28px_rgba(185,154,255,0.28)] ring-1 ${
          glowIntensity === "granted" ? "ring-[#57DDBB]/45" : "ring-[#C4A7FF]/35"
        }`}
      >
        {!imgError ? (
          <img
            src="/images/sarah-profile.webp"
            alt="Sarah Somaiya"
            width={512}
            height={512}
            decoding="async"
            loading="eager"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center select-none"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-b from-[#B99AFF]/15 to-white/[0.02]">
            <span className="font-instrument text-xl font-semibold text-[#F4F0FF]">
              SS
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
