import React from "react";

interface SectionWaveProps {
  topBg: string;
  bottomBg: string;
  flip?: boolean;
}

export default function SectionWave({
  topBg,
  bottomBg,
  flip = false,
}: SectionWaveProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative w-full overflow-hidden select-none"
      style={{
        backgroundColor: topBg,
        height: "clamp(44px, 5.2vw, 72px)",
        marginTop: "-2px",
        marginBottom: "-2px",
        lineHeight: 0,
        zIndex: 2,
      }}
    >
      <svg
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        fill="none"
        className="block h-full w-full"
        style={flip ? { transform: "scaleX(-1)" } : undefined}
      >
        <path
          d="M0 54C75 28 138 78 215 92C308 108 386 44 484 54C578 64 646 98 738 82C830 66 894 26 988 38C1074 49 1138 96 1236 86C1324 77 1386 38 1440 52V122H0V54Z"
          fill={bottomBg}
        />
        <ellipse cx="145" cy="40" rx="22" ry="11" fill={bottomBg} />
        <circle cx="520" cy="42" r="9" fill={bottomBg} />
        <ellipse cx="892" cy="70" rx="18" ry="8" fill={bottomBg} />
        <circle cx="1292" cy="42" r="10" fill={bottomBg} />
      </svg>
    </div>
  );
}
