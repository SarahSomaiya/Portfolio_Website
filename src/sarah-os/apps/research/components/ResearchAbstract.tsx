import React from "react";
import { motion } from "framer-motion";

interface ResearchAbstractProps {
  abstract: string;
  delay?: number;
  reducedMotion?: boolean;
  className?: string;
}

export const ResearchAbstract: React.FC<ResearchAbstractProps> = ({
  abstract,
  delay = 0.65,
  reducedMotion = false,
  className = "",
}) => {
  return (
    <motion.p
      initial={reducedMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {abstract}
    </motion.p>
  );
};
