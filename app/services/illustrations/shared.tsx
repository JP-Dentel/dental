import React from "react";

export type StageIndex = 0 | 1 | 2 | 3;

export interface StagePalette {
  bg: string;
  bgSoft: string;
  accent: string;
  deep: string;
  tint: string;
}

export const STAGE_PALETTES: readonly [
  StagePalette,
  StagePalette,
  StagePalette,
  StagePalette,
] = [
  {
    bg: "#B6E5DC",
    bgSoft: "#E6F7F4",
    accent: "#218F86",
    deep: "#15635D",
    tint: "#D4F1EB",
  },
  {
    bg: "#F6D9E7",
    bgSoft: "#FDF1F7",
    accent: "#BC7297",
    deep: "#8E4D6E",
    tint: "#FBEAF2",
  },
  {
    bg: "#CDE4FA",
    bgSoft: "#EEF6FE",
    accent: "#478EC3",
    deep: "#2D6794",
    tint: "#E1F0FD",
  },
  {
    bg: "#E3D9F6",
    bgSoft: "#F5F0FC",
    accent: "#9876C3",
    deep: "#6D4D99",
    tint: "#EFE8FA",
  },
];

export function getStagePalette(stageIndex: number): StagePalette {
  return STAGE_PALETTES[stageIndex % 4] as StagePalette;
}

/** Smooth four-point sparkle path centered at (cx, cy). */
export function sparklePath(cx: number, cy: number, r: number): string {
  const ir = r * 0.28;
  return [
    `M ${cx} ${cy - r}`,
    `Q ${cx + ir * 0.3} ${cy - ir * 0.3} ${cx + r} ${cy}`,
    `Q ${cx + ir * 0.3} ${cy + ir * 0.3} ${cx} ${cy + r}`,
    `Q ${cx - ir * 0.3} ${cy + ir * 0.3} ${cx - r} ${cy}`,
    `Q ${cx - ir * 0.3} ${cy - ir * 0.3} ${cx} ${cy - r} Z`,
  ].join(" ");
}

/** Standard stylized molar silhouette centered around (cx, cy) scaled by s. */
export const TOOTH_PATH =
  "M 100 54 C 84 44 63 51 64 74 C 65 93 74 134 86 135 C 93 135 94 114 100 114 C 106 114 107 135 114 135 C 126 134 135 93 136 74 C 137 51 116 44 100 54 Z";

export function StageBackdrop({
  palette,
  uid,
  sparklePos = { x: 162, y: 42 },
  dotA = { x: 31, y: 54 },
  dotB = { x: 169, y: 138 },
}: {
  palette: StagePalette;
  uid: string;
  sparklePos?: { x: number; y: number };
  dotA?: { x: number; y: number };
  dotB?: { x: number; y: number };
}) {
  const gradId = `${uid}-bg`;
  return (
    <>
      <defs>
        <radialGradient id={gradId} cx="42%" cy="35%" r="68%">
          <stop offset="0%" stopColor={palette.bgSoft} />
          <stop offset="62%" stopColor={palette.bg} />
          <stop offset="100%" stopColor={palette.bg} stopOpacity="0.88" />
        </radialGradient>
      </defs>

      {/* Main soft pastel circle */}
      <circle cx="100" cy="102" r="72" fill={`url(#${gradId})`} />

      {/* Outer concentric curved accent arcs */}
      <path
        d="M 42 54 A 78 78 0 0 1 164 56"
        fill="none"
        stroke={palette.accent}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.48"
      />
      <path
        d="M 24 116 A 78 78 0 0 0 156 156"
        fill="none"
        stroke={palette.accent}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.42"
      />

      {/* Soft ground shadow */}
      <ellipse
        cx="100"
        cy="158"
        rx="42"
        ry="6.5"
        fill={palette.accent}
        opacity="0.16"
      />

      {/* Floating decorative dots */}
      <circle
        cx={dotA.x}
        cy={dotA.y}
        r="4.5"
        fill={palette.accent}
        opacity="0.58"
        className="jp-svg-dot"
      />
      <circle
        cx={dotB.x}
        cy={dotB.y}
        r="3.5"
        fill={palette.accent}
        opacity="0.52"
        className="jp-svg-dot-alt"
      />

      {/* Sparkle accent */}
      <path
        d={sparklePath(sparklePos.x, sparklePos.y, 10.5)}
        fill={palette.accent}
        opacity="0.88"
        className="jp-svg-sparkle"
      />
    </>
  );
}
