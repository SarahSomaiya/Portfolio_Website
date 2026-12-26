import React from "react";
import { motion } from "framer-motion";
import { OpeningPhase } from "./MacBookHardware";

interface MacBookFallbackProps {
  phase: OpeningPhase;
  onInitialize: () => void;
  reducedMotion: boolean;
}

const BOOT_MESSAGES = [
  "Initializing SARAH PORTFOLIO...",
  "Loading personal workspace...",
  "Initializing AI environment...",
  "Loading user profile...",
  "Workspace ready.",
] as const;

export const MacBookFallback: React.FC<MacBookFallbackProps> = ({
  phase,
  onInitialize,
  reducedMotion,
}) => {
  const isClosed = phase === "closed" || phase === "activating";

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden px-4 sm:px-6">
      {isClosed ? (
        <motion.button
          type="button"
          onClick={onInitialize}
          aria-label="Initialize workspace"
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={
            reducedMotion
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, -7, 0] }
          }
          transition={
            reducedMotion
              ? { duration: 0.3 }
              : {
                  opacity: { duration: 0.5 },
                  y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                }
          }
          className="group relative flex w-full max-w-md flex-col items-center focus:outline-none"
        >
          {/* Floating 2.5D Silver Laptop with Purple Rim Highlights */}
          <div className="relative z-10 h-40 sm:h-44 w-full rounded-[22px] border border-[#C4A7FF]/40 bg-gradient-to-br from-[#F5F1FF] via-[#C7CBD5] to-[#8B5CF6]/55 p-[1.5px] shadow-[0_28px_70px_rgba(139,92,246,0.28)] transition-transform duration-500 group-hover:-translate-y-1.5">
            <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[20.5px] bg-gradient-to-b from-[#D2D6E0] via-[#B4BAC8] to-[#8D92A6]">
              {/* Custom SARAH PORTFOLIO Geometric Ring Emblem */}
              <div className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#F5F1FF]/80 bg-[#8B5CF6]/25 shadow-[0_0_24px_rgba(196,167,255,0.65)]">
                <span className="h-4 w-4 rounded-full bg-[#F5F1FF] shadow-[0_0_14px_#C4A7FF]" />
              </div>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-4 bg-gradient-to-t from-[#17102B]/35 to-transparent" />
            </div>
          </div>

          {/* Sleek lower unibody lip */}
          <div className="relative z-10 -mt-1 h-3 w-[96%] rounded-b-xl bg-gradient-to-r from-[#6D6885] via-[#E2DFEF] to-[#6D6885] shadow-xl" />

          {/* Orbital Rings Platform underneath fallback laptop */}
          <div aria-hidden="true" className="relative -mt-2 flex items-center justify-center">
            <motion.div
              animate={reducedMotion ? undefined : { opacity: [0.55, 0.9, 0.55] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="h-9 sm:h-10 w-60 sm:w-72 rounded-full border border-[#C4A7FF]/45 bg-[#17102B]/55 shadow-[0_0_45px_rgba(139,92,246,0.35)] [transform:rotateX(65deg)]"
            />
            <motion.div
              animate={reducedMotion ? undefined : { opacity: [0.35, 0.72, 0.35] }}
              transition={{ duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              className="absolute h-14 sm:h-16 w-72 sm:w-96 rounded-full border border-[#8B5CF6]/30 [transform:rotateX(68deg)]"
            />
          </div>
        </motion.button>
      ) : (
        <div className="relative flex h-56 sm:h-64 w-full max-w-lg flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#8B5CF6]/40 bg-[#0A0716] px-5 sm:px-6 shadow-[0_0_65px_rgba(139,92,246,0.28)]">
          <p className="font-satisfy text-2xl sm:text-3xl text-[#F5F1FF]">
            Sarah Portfolio
          </p>
          <p className="mt-2 font-nunito text-[13px] font-medium text-[#C4A7FF]">
            {phase === "keyboard-sweep"
              ? "Illuminating workspace..."
              : BOOT_MESSAGES[phase === "booting" ? 2 : 4]}
          </p>

          {/* Left-to-right keyboard sweep bar in 2D fallback */}
          <div className="mt-5 h-1.5 w-full max-w-[256px] overflow-hidden rounded-full bg-white/10">
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: reducedMotion ? 0.1 : 1.15, ease: "easeInOut" }}
              className="h-full w-full bg-gradient-to-r from-[#8B5CF6] via-[#C4A7FF] to-[#D946EF]"
            />
          </div>
        </div>
      )}
    </div>
  );
};
