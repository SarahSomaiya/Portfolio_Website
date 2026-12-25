import React from "react";
import { motion } from "framer-motion";
import { ProjectWorldConfig } from "../projectsConfig";

interface ProjectCoverArtProps {
  project: ProjectWorldConfig;
  active: boolean;
  reducedMotion: boolean;
}

export const ProjectCoverArt: React.FC<ProjectCoverArtProps> = ({
  project,
  active,
  reducedMotion,
}) => {
  switch (project.id) {
    case "rl-traffic":
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#040914]">
          <svg viewBox="0 0 680 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id="rlCore" cx="50%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.32" />
                <stop offset="45%" stopColor="#1D4ED8" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#040914" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="680" height="300" fill="#040914" />
            <rect width="680" height="300" fill="url(#rlCore)" />

            {/* Aerial wireframe perspective intersection */}
            <g transform="translate(340, 150) rotate(-26) scale(1.15)">
              <g stroke="#1E3A5F" strokeWidth="0.8" opacity="0.55">
                {[-180, -120, -60, 60, 120, 180].map((v) => (
                  <React.Fragment key={v}>
                    <line x1="-320" y1={v} x2="320" y2={v} />
                    <line x1={v} y1="-220" x2={v} y2="220" />
                  </React.Fragment>
                ))}
              </g>
              {/* Roads */}
              <rect x="-340" y="-26" width="680" height="52" fill="#091528" stroke="#22D3EE" strokeOpacity="0.35" strokeWidth="0.9" />
              <rect x="-26" y="-220" width="52" height="440" fill="#091528" stroke="#3B82F6" strokeOpacity="0.35" strokeWidth="0.9" />
              {/* Lane centerlines */}
              <line x1="-340" y1="0" x2="340" y2="0" stroke="#22D3EE" strokeOpacity="0.45" strokeDasharray="10 8" strokeWidth="1.2" />
              <line x1="0" y1="-220" x2="0" y2="220" stroke="#60A5FA" strokeOpacity="0.45" strokeDasharray="10 8" strokeWidth="1.2" />

              {/* Vehicles & glowing light trails */}
              <rect x="-150" y="7" width="32" height="11" rx="3" fill="#22D3EE" />
              <line x1="-220" y1="12" x2="-150" y2="12" stroke="#22D3EE" strokeOpacity="0.55" strokeWidth="2.5" />
              <rect x="92" y="-18" width="32" height="11" rx="3" fill="#38BDF8" />
              <line x1="124" y1="-12" x2="210" y2="-12" stroke="#38BDF8" strokeOpacity="0.45" strokeWidth="2.5" />
              <rect x="-18" y="-110" width="11" height="28" rx="3" fill="#60A5FA" />
              <rect x="7" y="68" width="11" height="28" rx="3" fill="#22D3EE" />

              {/* Signal Nodes */}
              <circle cx="-32" cy="-32" r="5" fill="#22D3EE" />
              <circle cx="32" cy="32" r="5" fill="#22D3EE" />
              <circle cx="32" cy="-32" r="5" fill="#FB7185" />
              <circle cx="-32" cy="32" r="5" fill="#FB7185" />
            </g>

            {/* Neural Policy Decision Arcs */}
            <path d="M170 95 Q340 20 510 95" fill="none" stroke="#22D3EE" strokeOpacity="0.42" strokeWidth="1.2" />
            <path d="M210 190 Q340 70 470 190" fill="none" stroke="#3B82F6" strokeOpacity="0.35" strokeWidth="1" />
            <circle cx="340" cy="54" r="7" fill="#22D3EE" fillOpacity="0.28" stroke="#22D3EE" />
          </svg>
        </div>
      );

    case "ai-content":
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#070514]">
          <svg viewBox="0 0 680 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id="aiBrainGlow" cx="50%" cy="44%" r="52%">
                <stop offset="0%" stopColor="#A78BFA" stopOpacity="0.36" />
                <stop offset="48%" stopColor="#3B82F6" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#070514" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="680" height="300" fill="#070514" />
            <rect width="680" height="300" fill="url(#aiBrainGlow)" />

            {/* Synaptic Neural Mesh */}
            <g stroke="#8B5CF6" strokeOpacity="0.35" strokeWidth="1">
              <line x1="90" y1="60" x2="290" y2="128" />
              <line x1="115" y1="185" x2="290" y2="128" />
              <line x1="160" y1="115" x2="340" y2="130" />
              <line x1="390" y1="128" x2="545" y2="66" />
              <line x1="390" y1="128" x2="565" y2="142" />
              <line x1="390" y1="128" x2="530" y2="210" />
            </g>

            {/* Central Luminous Neural Core */}
            <g transform="translate(340, 128)">
              <circle r="48" fill="#A78BFA" fillOpacity="0.12" stroke="#A78BFA" strokeOpacity="0.65" strokeWidth="1.2" />
              <circle r="30" fill="#3B82F6" fillOpacity="0.16" stroke="#C4B5FD" strokeOpacity="0.6" strokeDasharray="4 4" />
              {[
                [-20, -14],
                [18, -16],
                [0, 0],
                [-16, 18],
                [22, 14],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="3.5" fill="#DDD6FE" />
              ))}
            </g>

            {/* Floating Document Sheets on Right */}
            {[
              { x: 525, y: 40, c: "#A78BFA" },
              { x: 550, y: 112, c: "#60A5FA" },
              { x: 515, y: 184, c: "#C084FC" },
            ].map((doc, i) => (
              <g key={i} transform={`translate(${doc.x}, ${doc.y})`}>
                <rect width="74" height="52" rx="6" fill="#0F0E24" stroke={doc.c} strokeOpacity="0.55" />
                <line x1="12" y1="16" x2="58" y2="16" stroke={doc.c} strokeOpacity="0.7" strokeWidth="2" />
                <line x1="12" y1="27" x2="46" y2="27" stroke="#64748B" strokeWidth="2" />
                <line x1="12" y1="38" x2="62" y2="38" stroke="#3B82F6" strokeOpacity="0.55" strokeWidth="2" />
              </g>
            ))}
          </svg>
        </div>
      );

    case "cv-forgery":
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#040B0B]">
          <svg viewBox="0 0 680 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id="forensicGlow" cx="55%" cy="46%" r="55%">
                <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.28" />
                <stop offset="55%" stopColor="#064E3B" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#040B0B" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="680" height="300" fill="#040B0B" />
            <rect width="680" height="300" fill="url(#forensicGlow)" />

            {/* Inspection Grid */}
            <g stroke="#14B8A6" strokeOpacity="0.12" strokeWidth="0.9">
              {[40, 80, 120, 160, 200, 240].map((y) => (
                <line key={y} x1="0" y1={y} x2="680" y2={y} />
              ))}
              {[85, 170, 255, 340, 425, 510, 595].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="300" />
              ))}
            </g>

            {/* Holographic Forensic Document Overlay */}
            <g transform="translate(340, 145) rotate(-7)">
              <rect x="-140" y="-92" width="280" height="184" rx="10" fill="#061616" fillOpacity="0.88" stroke="#34D399" strokeOpacity="0.7" strokeWidth="1.4" />
              <line x1="-112" y1="-56" x2="40" y2="-56" stroke="#5EEAD4" strokeWidth="3" strokeOpacity="0.75" />
              <line x1="-112" y1="-34" x2="95" y2="-34" stroke="#14B8A6" strokeWidth="2" strokeOpacity="0.45" />
              {/* Tamper Highlight Boxes */}
              <rect x="-112" y="-8" width="110" height="46" rx="4" fill="#FB7185" fillOpacity="0.14" stroke="#FB7185" strokeDasharray="4 3" />
              <rect x="18" y="-8" width="94" height="46" rx="4" fill="#34D399" fillOpacity="0.12" stroke="#34D399" strokeOpacity="0.7" />
              <circle cx="84" cy="58" r="18" fill="none" stroke="#2DD4BF" strokeWidth="1.4" />
            </g>
          </svg>

          {/* Animated Laser Scan Sweep */}
          {!reducedMotion && active && (
            <motion.div
              animate={{ y: [0, 240, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-emerald-400/75 to-transparent shadow-[0_0_12px_#34D399]"
            />
          )}
        </div>
      );

    case "image-caption":
      return (
        <div className="relative h-full w-full overflow-hidden bg-[#08060F]">
          <svg viewBox="0 0 680 300" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
            <defs>
              <radialGradient id="capGlow" cx="50%" cy="46%" r="54%">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.26" />
                <stop offset="46%" stopColor="#8B5CF6" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#08060F" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect width="680" height="300" fill="#08060F" />
            <rect width="680" height="300" fill="url(#capGlow)" />

            {/* Left Visual Feature Tiles */}
            {[
              { x: 64, y: 42, c: "#F59E0B" },
              { x: 84, y: 112, c: "#8B5CF6" },
              { x: 64, y: 182, c: "#3B82F6" },
            ].map((tile, i) => (
              <g key={i} transform={`translate(${tile.x}, ${tile.y})`}>
                <rect width="84" height="54" rx="8" fill="#131024" stroke={tile.c} strokeOpacity="0.55" />
                <circle cx="24" cy="24" r="9" fill={tile.c} fillOpacity="0.32" />
                <path d="M10 44 L34 26 L54 38 L74 20 L74 46 L10 46 Z" fill={tile.c} fillOpacity="0.22" />
              </g>
            ))}

            {/* Attention Filaments */}
            <g strokeWidth="1.3">
              <path d="M150 69 C220 69, 250 135, 310 135" fill="none" stroke="#F59E0B" strokeOpacity="0.6" />
              <path d="M170 139 C225 139, 250 135, 310 135" fill="none" stroke="#A78BFA" strokeOpacity="0.6" />
              <path d="M150 209 C220 209, 250 135, 310 135" fill="none" stroke="#38BDF8" strokeOpacity="0.55" />
              <path d="M370 135 C425 135, 450 82, 505 82" fill="none" stroke="#F59E0B" strokeOpacity="0.65" />
              <path d="M370 135 C425 135, 450 135, 505 135" fill="none" stroke="#8B5CF6" strokeOpacity="0.6" />
              <path d="M370 135 C425 135, 450 188, 505 188" fill="none" stroke="#38BDF8" strokeOpacity="0.6" />
            </g>

            {/* Central Attention Sphere */}
            <g transform="translate(340, 135)">
              <circle r="34" fill="#F59E0B" fillOpacity="0.14" stroke="#F59E0B" strokeOpacity="0.7" />
              <circle r="20" fill="none" stroke="#A78BFA" strokeDasharray="3 3" />
              <circle r="5" fill="#FDE68A" />
            </g>

            {/* Right Emerging Token Bars */}
            {[
              { y: 68, w: 112, c: "#F59E0B" },
              { y: 121, w: 94, c: "#A78BFA" },
              { y: 174, w: 120, c: "#38BDF8" },
            ].map((bar, i) => (
              <g key={i} transform={`translate(508, ${bar.y})`}>
                <rect width={bar.w} height="26" rx="6" fill="#131024" stroke={bar.c} strokeOpacity="0.55" />
                <line x1="12" y1="13" x2={bar.w - 16} y2="13" stroke={bar.c} strokeWidth="2.5" strokeOpacity="0.75" />
              </g>
            ))}
          </svg>
        </div>
      );
  }
};
