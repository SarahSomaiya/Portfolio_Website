import React from "react";
import { motion } from "framer-motion";

interface ResearchTitleRevealProps {
  title: string;
  baseDelay?: number;
  reducedMotion?: boolean;
  className?: string;
}

/**
 * Staggered editorial word-by-word title reveal tuned to read quickly (~1.0s)
 * without slowing down visitors or breaking screen readers.
 */
export const ResearchTitleReveal: React.FC<ResearchTitleRevealProps> = ({
  title,
  baseDelay = 0.25,
  reducedMotion = false,
  className = "",
}) => {
  const words = title.split(" ");

  if (reducedMotion) {
    return <h3 className={className}>{title}</h3>;
  }

  return (
    <h3 className={className} aria-label={title}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          aria-hidden="true"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.34,
            delay: baseDelay + Math.min(idx * 0.045, 0.72),
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block mr-[0.26em]"
        >
          {word}
        </motion.span>
      ))}
    </h3>
  );
};
