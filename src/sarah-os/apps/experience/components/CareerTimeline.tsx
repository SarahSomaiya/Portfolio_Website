import React from "react";
import { EXPERIENCES, ExperienceId } from "../experienceConfig";
import { ExperienceCard } from "./ExperienceCard";

interface CareerTimelineProps {
  onSelectExperience: (id: ExperienceId) => void;
  lastVisitedId: ExperienceId | null;
  reducedMotion: boolean;
}

export const CareerTimeline: React.FC<CareerTimelineProps> = ({
  onSelectExperience,
  lastVisitedId,
  reducedMotion,
}) => {
  return (
    <section aria-label="Career Journey Timeline" className="relative mt-7">
      {/* Glowing vertical spine on desktop */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute left-4 top-6 bottom-6 w-px bg-gradient-to-b from-violet-400/70 via-blue-400/50 to-teal-400/60"
      />

      <div className="space-y-5">
        {EXPERIENCES.map((exp, idx) => (
          <ExperienceCard
            key={exp.id}
            exp={exp}
            index={idx}
            isLastVisited={lastVisitedId === exp.id}
            onSelect={onSelectExperience}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </section>
  );
};
