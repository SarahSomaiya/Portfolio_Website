import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

interface WelcomeToastProps {
  visible: boolean;
  onDismiss: () => void;
  reducedMotion: boolean;
}

export const WelcomeToast: React.FC<WelcomeToastProps> = ({
  visible,
  onDismiss,
  reducedMotion,
}) => {
  useEffect(() => {
    if (!visible) return;
    const id = window.setTimeout(onDismiss, 6500);
    return () => window.clearTimeout(id);
  }, [visible, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          role="status"
          aria-live="polite"
          initial={reducedMotion ? false : { opacity: 0, y: -12, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.3 }}
          className="fixed right-4 top-12 z-40 w-[calc(100vw-2rem)] max-w-xs rounded-2xl border border-cyan-400/25 bg-[#080D17]/90 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.7)] backdrop-blur-xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="font-space text-[11px] font-semibold tracking-[0.04em] text-cyan-300">
              <span>Welcome to SARAH PORTFOLIO</span>
            </div>
            <button
              type="button"
              onClick={onDismiss}
              aria-label="Dismiss welcome notification"
              className="rounded p-0.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="mt-2 font-jakarta text-sm font-medium text-white">
            Your personal engineering workspace.
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            Explore my work, experience, research and interests.
          </p>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};
