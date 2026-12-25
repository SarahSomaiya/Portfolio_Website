import React from "react";
import { motion } from "framer-motion";

interface PaperOpeningAnimationProps {
  delay?: number;
  reducedMotion?: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Slides a physical archival paper sheet into place from depth with a gentle unfolding tilt.
 */
export const PaperOpeningAnimation: React.FC<PaperOpeningAnimationProps> = ({
  delay = 0,
  reducedMotion = false,
  children,
  className = "",
}) => {
  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 36,
        scale: 0.92,
        rotateX: 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        rotateX: 0,
      }}
      transition={{
        duration: 0.78,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ transformPerspective: 1200, transformOrigin: "center top" }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
