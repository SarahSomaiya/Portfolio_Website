import React from "react";
import { AnimatePresence } from "framer-motion";
import { DesktopAppId } from "../types/workspace";
import { ApplicationWindow, WindowInstance } from "./ApplicationWindow";
import { AboutApp } from "../apps/AboutApp";
import { ProjectsApp } from "../apps/ProjectsApp";
import { ExperienceApp } from "../apps/ExperienceApp";
import { SkillsApp } from "../apps/SkillsApp";
import { EducationApp } from "../apps/EducationApp";
import { ResearchApp } from "../apps/ResearchApp";
import { GoalsApp } from "../apps/GoalsApp";
import { SettingsApp } from "../apps/SettingsApp";
import { AIAssistantApp } from "../apps/AIAssistantApp";
import { CodeStudioApp } from "../apps/CodeStudioApp";
import { TerminalApp } from "../apps/TerminalApp";
import { CalendarApp } from "../apps/CalendarApp";
import { ClockApp } from "../apps/ClockApp";
import { TaskScheduleApp } from "../apps/TaskScheduleApp";

interface WindowManagerProps {
  windows: WindowInstance[];
  focusedId: DesktopAppId | null;
  reducedMotion: boolean;
  onFocus: (id: DesktopAppId) => void;
  onClose: (id: DesktopAppId) => void;
  onMinimize: (id: DesktopAppId) => void;
  onToggleMaximize: (id: DesktopAppId) => void;
  onMove: (id: DesktopAppId, x: number, y: number) => void;
  onReplayOpening: () => void;
  onReplayDesktopIntro: () => void;
  onReplayTour: () => void;
}

export const WindowManager: React.FC<WindowManagerProps> = ({
  windows,
  focusedId,
  reducedMotion,
  onFocus,
  onClose,
  onMinimize,
  onToggleMaximize,
  onMove,
  onReplayOpening,
  onReplayDesktopIntro,
  onReplayTour,
}) => {
  const renderAppContent = (id: DesktopAppId) => {
    switch (id) {
      case "about":
        return <AboutApp reducedMotion={reducedMotion} />;
      case "projects":
        return <ProjectsApp reducedMotion={reducedMotion} />;
      case "experience":
        return <ExperienceApp reducedMotion={reducedMotion} />;
      case "skills":
        return <SkillsApp reducedMotion={reducedMotion} />;
      case "education":
        return <EducationApp reducedMotion={reducedMotion} />;
      case "research":
        return <ResearchApp reducedMotion={reducedMotion} />;
      case "goals":
        return <GoalsApp />;
      case "ai-assistant":
        return <AIAssistantApp reducedMotion={reducedMotion} />;
      case "code-studio":
        return <CodeStudioApp />;
      case "terminal":
        return <TerminalApp reducedMotion={reducedMotion} />;
      case "calendar":
        return <CalendarApp />;
      case "clock":
        return <ClockApp />;
      case "tasks":
        return <TaskScheduleApp />;
      case "settings":
        return (
          <SettingsApp
            onReplayOpening={onReplayOpening}
            onReplayDesktopIntro={onReplayDesktopIntro}
            onReplayTour={onReplayTour}
          />
        );
    }
  };

  return (
    <AnimatePresence>
      {windows.map((win) => (
        <ApplicationWindow
          key={win.id}
          win={win}
          focused={focusedId === win.id}
          reducedMotion={reducedMotion}
          onFocus={onFocus}
          onClose={onClose}
          onMinimize={onMinimize}
          onToggleMaximize={onToggleMaximize}
          onMove={onMove}
        >
          {renderAppContent(win.id)}
        </ApplicationWindow>
      ))}
    </AnimatePresence>
  );
};
