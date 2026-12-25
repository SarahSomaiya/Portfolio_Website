import React from "react";
import {
  Bot,
  BrainCircuit,
  Briefcase,
  CalendarDays,
  CheckSquare,
  Clock,
  Code2,
  Compass,
  FolderCode,
  GraduationCap,
  Microscope,
  Settings,
  Terminal,
  User,
} from "lucide-react";
import { DesktopAppId } from "../types/workspace";

interface AppGlyphProps {
  id: DesktopAppId;
  className?: string;
}

export const AppGlyph: React.FC<AppGlyphProps> = ({ id, className = "h-5 w-5" }) => {
  switch (id) {
    case "about":
      return <User className={className} />;
    case "projects":
      return <FolderCode className={className} />;
    case "experience":
      return <Briefcase className={className} />;
    case "skills":
      return <BrainCircuit className={className} />;
    case "education":
      return <GraduationCap className={className} />;
    case "research":
      return <Microscope className={className} />;
    case "goals":
      return <Compass className={className} />;
    case "ai-assistant":
      return <Bot className={className} />;
    case "code-studio":
      return <Code2 className={className} />;
    case "terminal":
      return <Terminal className={className} />;
    case "calendar":
      return <CalendarDays className={className} />;
    case "clock":
      return <Clock className={className} />;
    case "tasks":
      return <CheckSquare className={className} />;
    case "settings":
      return <Settings className={className} />;
  }
};
