import React from "react";
import { AcademicEmblemKind } from "../educationConfig";

interface AcademicEmblemProps {
  kind: AcademicEmblemKind;
  className?: string;
}

export const AcademicEmblem: React.FC<AcademicEmblemProps> = ({
  kind,
  className = "h-14 w-14",
}) => {
  if (kind === "scholarship") {
    // Champagne gold academic crest & six-year continuity motif
    return (
      <svg
        viewBox="0 0 88 88"
        className={`${className} drop-shadow-[0_10px_22px_rgba(229,193,122,0.24)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="sch-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FAF0D7" />
            <stop offset="50%" stopColor="#E5C17A" />
            <stop offset="100%" stopColor="#A67C37" />
          </linearGradient>
        </defs>
        <circle cx="44" cy="44" r="39" fill="#E5C17A" fillOpacity="0.08" />
        <path
          d="M20 18H68V43C68 59 55 71 44 76C33 71 20 59 20 43V18Z"
          fill="#0B1325"
          stroke="url(#sch-gold)"
          strokeWidth="2"
        />
        <path
          d="M26 24H62V42C62 55 52 64 44 68C36 64 26 55 26 42V24Z"
          fill="none"
          stroke="#F5E6C4"
          strokeOpacity="0.32"
          strokeWidth="0.9"
        />
        <path
          d="M32 37C36.5 34.8 40.5 35.6 44 38.6C47.5 35.6 51.5 34.8 56 37V49C51.5 46.8 47.5 47.6 44 50.6C40.5 47.6 36.5 46.8 32 49V37Z"
          fill="#E5C17A"
          fillOpacity="0.2"
          stroke="#F5E6C4"
          strokeWidth="1.2"
        />
        <line x1="44" y1="30" x2="44" y2="52" stroke="#E5C17A" strokeWidth="1.2" strokeOpacity="0.7" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x={30.5 + i * 4.8}
            y={56}
            width="2.4"
            height="4.2"
            rx="1"
            fill="#E5C17A"
            fillOpacity="0.88"
          />
        ))}
      </svg>
    );
  }

  if (kind === "progression") {
    // Minimal compass meridian & laurel ascent emblem
    return (
      <svg
        viewBox="0 0 88 88"
        className={`${className} drop-shadow-[0_10px_22px_rgba(212,184,131,0.2)]`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="prog-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FAF0D7" />
            <stop offset="55%" stopColor="#D4B883" />
            <stop offset="100%" stopColor="#8F9E92" />
          </linearGradient>
        </defs>
        <circle cx="44" cy="44" r="36" fill="#0B1325" stroke="url(#prog-gold)" strokeWidth="1.6" strokeOpacity="0.75" />
        <circle cx="44" cy="44" r="28" fill="none" stroke="#E5C17A" strokeDasharray="2 4" strokeOpacity="0.45" />
        <path
          d="M27 57L38 44L47 49L61 31"
          fill="none"
          stroke="#E5C17A"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="53,31 61,31 61,39"
          fill="none"
          stroke="#FAF0D7"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="27" cy="57" r="2.8" fill="#9EC5B5" />
        <circle cx="47" cy="49" r="2.8" fill="#E5C17A" />
      </svg>
    );
  }

  // Dean's List antique champagne gold honour seal
  return (
    <svg
      viewBox="0 0 88 88"
      className={`${className} drop-shadow-[0_12px_24px_rgba(229,193,122,0.28)]`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="dean-gold" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#FFF7E2" />
          <stop offset="48%" stopColor="#E5C17A" />
          <stop offset="90%" stopColor="#9B7228" />
          <stop offset="100%" stopColor="#5C4012" />
        </radialGradient>
      </defs>
      <circle cx="44" cy="44" r="40" fill="#E5C17A" fillOpacity="0.1" />
      <polygon
        points="44,8 50,14 59,11 63,19 72,19 72,28 80,32 77,41 83,47 77,53 80,62 72,66 72,75 63,75 59,83 50,80 44,86 38,80 29,83 25,75 16,75 16,66 8,62 11,53 5,47 11,41 8,32 16,28 16,19 25,19 29,11 38,14"
        fill="url(#dean-gold)"
        stroke="#FAF0D7"
        strokeOpacity="0.7"
        strokeWidth="1.2"
      />
      <circle cx="44" cy="47" r="25" fill="#091122" stroke="#F5E6C4" strokeOpacity="0.65" strokeWidth="1.1" />
      <circle cx="44" cy="47" r="20" fill="none" stroke="#E5C17A" strokeDasharray="2 3" strokeOpacity="0.6" />
      <path
        d="M33 54C28.5 47.5 29 38.5 34.5 33.5M55 54C59.5 47.5 59 38.5 53.5 33.5"
        stroke="#E5C17A"
        strokeWidth="1.9"
        strokeLinecap="round"
        fill="none"
      />
      <polygon
        points="44,35 46.8,41 53.5,41.8 48.5,46.2 49.8,52.8 44,49.5 38.2,52.8 39.5,46.2 34.5,41.8 41.2,41"
        fill="#FAF0D7"
      />
    </svg>
  );
};
