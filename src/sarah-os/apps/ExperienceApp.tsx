import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExperienceId, getExperience } from "./experience/experienceConfig";
import { ExperienceAtmosphere } from "./experience/components/ExperienceAtmosphere";
import { ExperienceHero } from "./experience/components/ExperienceHero";
import { CareerTimeline } from "./experience/components/CareerTimeline";
import { ExperienceDetailEnvironment } from "./experience/components/ExperienceDetailEnvironment";

interface ExperienceAppProps {
  reducedMotion?: boolean;
}

export const ExperienceApp: React.FC<ExperienceAppProps> = ({
  reducedMotion = false,
}) => {
  const [selectedId, setSelectedId] = useState<ExperienceId | null>(null);
  const [lastVisitedId, setLastVisitedId] = useState<ExperienceId | null>(null);
  const landingScrollRef = useRef<number>(0);
  const landingContainerRef = useRef<HTMLDivElement>(null);

  const handleSelectExperience = (id: ExperienceId) => {
    if (landingContainerRef.current) {
      landingScrollRef.current = landingContainerRef.current.scrollTop;
    }
    setLastVisitedId(id);
    setSelectedId(id);
  };

  const handleBackToTimeline = () => {
    setSelectedId(null);
    window.requestAnimationFrame(() => {
      if (landingContainerRef.current) {
        landingContainerRef.current.scrollTop = landingScrollRef.current;
      }
    });
  };

  const activeExperience = selectedId ? getExperience(selectedId) : null;

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#06040D]">
      <AnimatePresence mode="wait">
        {!activeExperience ? (
          <motion.div
            key="experience-landing"
            ref={landingContainerRef}
            initial={reducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.3 }}
            className="relative h-full w-full overflow-y-auto overflow-x-hidden"
          >
            <ExperienceAtmosphere reducedMotion={reducedMotion} />
            <div className="relative z-10 mx-auto max-w-5xl px-4 py-5 sm:px-8 sm:py-9">
              <ExperienceHero reducedMotion={reducedMotion} />
              <CareerTimeline
                onSelectExperience={handleSelectExperience}
                lastVisitedId={lastVisitedId}
                reducedMotion={reducedMotion}
              />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={`experience-detail-${activeExperience.id}`}
            initial={reducedMotion ? false : { opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            <ExperienceDetailEnvironment
              experience={activeExperience}
              onBack={handleBackToTimeline}
              onSelect={(id) => {
                setLastVisitedId(id);
                setSelectedId(id);
              }}
              reducedMotion={reducedMotion}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
