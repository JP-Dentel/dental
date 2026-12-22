import React from "react";
import { StageBackdrop, StagePalette, TOOTH_PATH, sparklePath } from "./shared";

export type SvgStepRenderer = (
  palette: StagePalette,
  uid: string
) => React.ReactNode;

export const KIDS_ILLUSTRATIONS: Record<
  string,
  readonly [SvgStepRenderer, SvgStepRenderer, SvgStepRenderer, SvgStepRenderer]
> = {
  /* 1. Pediatric Check-ups & Fluoride Care */
  "pediatric-checkups-fluoride-care": [
    // 01: Tooth with magnifying glass
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path
          d={TOOTH_PATH}
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M 80 68 Q 88 61 95 66"
          fill="none"
          stroke={p.tint}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <g className="jp-svg-tilt">
          <circle
            cx="118"
            cy="96"
            r="24"
            fill={p.bgSoft}
            fillOpacity="0.82"
            stroke={p.accent}
            strokeWidth="5.5"
          />
          <path
            d="M 106 86 A 14 14 0 0 1 124 81"
            fill="none"
            stroke="#ffffff"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line
            x1="135"
            y1="114"
            x2="152"
            y2="133"
            stroke={p.deep}
            strokeWidth="9"
            strokeLinecap="round"
          />
        </g>
      </svg>
    ),
    // 02: Toothbrush and toothpaste
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Toothpaste tube */}
        <g transform="rotate(-18 118 108)">
          <rect
            x="98"
            y="72"
            width="38"
            height="64"
            rx="7"
            fill="#ffffff"
            stroke={p.accent}
            strokeWidth="2.6"
          />
          <rect x="100" y="88" width="34" height="28" fill={p.accent} opacity="0.88" />
          <path
            d="M 117 95 v 14 M 110 102 h 14"
            stroke="#ffffff"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <rect
            x="108"
            y="136"
            width="18"
            height="10"
            rx="3"
            fill={p.accent}
          />
          <path
            d="M 101 72 L 105 63 H 129 L 133 72 Z"
            fill={p.bg}
            stroke={p.accent}
            strokeWidth="2.2"
          />
        </g>
        {/* Toothbrush */}
        <g transform="rotate(32 84 106)">
          <rect
            x="76"
            y="72"
            width="14"
            height="84"
            rx="7"
            fill={p.accent}
          />
          <rect
            x="73"
            y="50"
            width="20"
            height="30"
            rx="9"
            fill="#ffffff"
            stroke={p.accent}
            strokeWidth="2.5"
          />
          <line x1="93" y1="57" x2="108" y2="57" stroke="#7AC9B8" strokeWidth="4" strokeLinecap="round" />
          <line x1="93" y1="64" x2="108" y2="64" stroke="#7AC9B8" strokeWidth="4" strokeLinecap="round" />
          <line x1="93" y1="71" x2="108" y2="71" stroke="#7AC9B8" strokeWidth="4" strokeLinecap="round" />
        </g>
      </svg>
    ),
    // 03: Tooth inside protective shield with fluoride droplet
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Shield */}
        <path
          d="M 100 44 L 142 61 V 98 C 142 125 123 145 100 155 C 77 145 58 125 58 98 V 61 L 100 44 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M 100 53 L 133 66 V 97 C 133 119 118 136 100 144 C 82 136 67 119 67 97 V 66 L 100 53 Z"
          fill={p.tint}
          opacity="0.7"
        />
        {/* Inner tooth */}
        <path
          d="M 100 77 C 90 71 78 75 79 89 C 80 100 85 122 92 122 C 96 122 97 110 100 110 C 103 110 104 122 108 122 C 115 122 120 100 121 89 C 122 75 110 71 100 77 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Fluoride droplet */}
        <path
          d="M 148 40 C 148 40 160 55 160 63 A 12 12 0 0 1 136 63 C 136 55 148 40 148 40 Z"
          fill="#8BC8F2"
          stroke={p.accent}
          strokeWidth="2.2"
          className="jp-svg-pulse"
        />
      </svg>
    ),
    // 04: Follow-up calendar with green checkmark
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <g transform="rotate(-5 96 102)">
          <rect
            x="52"
            y="60"
            width="92"
            height="82"
            rx="12"
            fill="#ffffff"
            stroke={p.accent}
            strokeWidth="2.6"
          />
          <path
            d="M 52 72 A 12 12 0 0 1 64 60 H 132 A 12 12 0 0 1 144 72 V 86 H 52 Z"
            fill={p.accent}
          />
          <rect x="70" y="48" width="9" height="19" rx="4.5" fill={p.tint} stroke={p.accent} strokeWidth="2" />
          <rect x="117" y="48" width="9" height="19" rx="4.5" fill={p.tint} stroke={p.accent} strokeWidth="2" />
          {/* Calendar grid dots */}
          {[98, 114, 130].map((y) =>
            [68, 86, 104, 122].map((x) => (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width="9"
                height="7"
                rx="2"
                fill={p.bg}
              />
            ))
          )}
        </g>
        {/* Mint green check badge */}
        <circle
          cx="138"
          cy="128"
          r="21"
          fill="#5DB79A"
          stroke="#ffffff"
          strokeWidth="3.5"
        />
        <path
          d="M 129 128 L 135.5 134.5 L 148 121"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  ],

  /* 2. Pit & Fissure Sealants */
  "pit-and-fissure-sealants": [
    // 01: Molar with visible dental grooves & explorer
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Molar */}
        <path
          d="M 100 62 C 80 50 58 60 60 85 C 62 106 72 138 84 138 C 92 138 93 118 100 118 C 107 118 108 138 116 138 C 128 138 138 106 140 85 C 142 60 120 50 100 62 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Deep grooves on occlusal surface */}
        <path
          d="M 76 74 Q 100 84 124 74 M 100 68 V 90 M 85 83 L 94 78 M 115 83 L 106 78"
          fill="none"
          stroke={p.accent}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Examination explorer tip */}
        <path
          d="M 150 48 L 122 72 L 114 73"
          fill="none"
          stroke={p.deep}
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    // 02: Professional tooth cleaning brush & bubbles
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path
          d="M 96 66 C 78 55 58 64 60 86 C 62 106 70 135 82 135 C 89 135 90 117 96 117 C 102 117 103 135 110 135 C 122 135 130 106 132 86 C 134 64 114 55 96 66 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Rotary brush head */}
        <g className="jp-svg-tilt">
          <rect x="122" y="48" width="38" height="10" rx="5" transform="rotate(-28 122 48)" fill={p.deep} />
          <path
            d="M 102 68 L 120 58 L 125 69 L 106 79 Z"
            fill={p.bg}
            stroke={p.accent}
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <line x1="99" y1="73" x2="91" y2="75" stroke={p.accent} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="103" y1="79" x2="95" y2="83" stroke={p.accent} strokeWidth="2.2" strokeLinecap="round" />
        </g>
        {/* Clean water droplets/bubbles */}
        <circle cx="72" cy="56" r="5" fill={p.tint} stroke={p.accent} strokeWidth="1.8" className="jp-svg-pulse" />
        <circle cx="58" cy="68" r="3.5" fill={p.tint} stroke={p.accent} strokeWidth="1.6" />
      </svg>
    ),
    // 03: Dental sealant applicator & light beam
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path
          d="M 100 72 C 83 62 64 70 66 91 C 68 109 76 136 87 136 C 94 136 95 119 100 119 C 105 119 106 136 113 136 C 124 136 132 109 134 91 C 136 70 117 62 100 72 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Sealant resin coat along grooves */}
        <path
          d="M 79 81 Q 100 90 121 81"
          fill="none"
          stroke="#7EC4F2"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Applicator syringe */}
        <g transform="rotate(-32 126 52)">
          <rect x="116" y="28" width="14" height="36" rx="4" fill={p.tint} stroke={p.accent} strokeWidth="2.4" />
          <path d="M 121 64 L 123 76 L 125 64 Z" fill={p.accent} />
          <line x1="123" y1="18" x2="123" y2="28" stroke={p.deep} strokeWidth="3.5" strokeLinecap="round" />
        </g>
        {/* Gentle setting light glow */}
        <path
          d="M 94 64 L 106 64 L 114 80 L 86 80 Z"
          fill="#7EC4F2"
          opacity="0.32"
          className="jp-svg-pulse"
        />
      </svg>
    ),
    // 04: Protected and sealed molar
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path
          d={TOOTH_PATH}
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Smooth sealed crown cap */}
        <path
          d="M 70 67 Q 84 53 100 58 Q 116 53 130 67 Q 100 78 70 67 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.2"
        />
        {/* Happy eyes & smile */}
        <circle cx="88" cy="88" r="2.6" fill={p.deep} />
        <circle cx="112" cy="88" r="2.6" fill={p.deep} />
        <path
          d="M 92 96 Q 100 103 108 96"
          fill="none"
          stroke={p.deep}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="136" cy="126" r="16" fill={p.accent} stroke="#ffffff" strokeWidth="3" />
        <path
          d="M 129 126 L 134 131 L 143 121"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  ],

  /* 3. Pediatric Fillings & Crowns */
  "pediatric-fillings-and-crowns": [
    // 01: Tooth cavity examination
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path
          d={TOOTH_PATH}
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Tiny cavity area */}
        <ellipse
          cx="112"
          cy="76"
          rx="10"
          ry="7"
          fill={p.bg}
          stroke={p.deep}
          strokeWidth="2"
          strokeDasharray="3 2"
        />
        {/* Dental mouth mirror */}
        <g className="jp-svg-tilt">
          <circle cx="134" cy="100" r="16" fill={p.bgSoft} stroke={p.accent} strokeWidth="3.4" />
          <line x1="145" y1="112" x2="160" y2="132" stroke={p.deep} strokeWidth="5.5" strokeLinecap="round" />
        </g>
      </svg>
    ),
    // 02: Clear parent options (filling vs crown comparison)
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Option card left: tooth-colored filling */}
        <rect
          x="48"
          y="64"
          width="46"
          height="68"
          rx="12"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.4"
        />
        <path
          d="M 71 78 C 63 73 55 77 56 88 C 57 98 61 114 66 114 C 69 114 70 105 71 105 C 72 105 73 114 76 114 C 81 114 85 98 86 88 C 87 77 79 73 71 78 Z"
          fill={p.bgSoft}
          stroke={p.accent}
          strokeWidth="2"
        />
        <circle cx="77" cy="86" r="5" fill={p.accent} opacity="0.55" />

        {/* Option card right: protective crown */}
        <rect
          x="106"
          y="64"
          width="46"
          height="68"
          rx="12"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.4"
        />
        <path
          d="M 114 106 L 117 82 L 124 91 L 129 78 L 134 91 L 141 82 L 144 106 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <rect x="114" y="109" width="30" height="6" rx="3" fill={p.accent} />
      </svg>
    ),
    // 03: Dental filling restoration
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path
          d={TOOTH_PATH}
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Smooth composite restoration patch */}
        <path
          d="M 88 58 Q 102 52 117 62 Q 124 72 112 78 Q 96 81 88 70 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.4"
        />
        {/* Light wand curing */}
        <g transform="rotate(24 134 62)">
          <rect x="128" y="34" width="12" height="32" rx="5" fill={p.deep} />
          <path d="M 129 66 L 139 66 L 144 76 L 124 76 Z" fill={p.accent} opacity="0.55" />
        </g>
        <path d={sparklePath(74, 72, 7)} fill={p.accent} className="jp-svg-sparkle" />
      </svg>
    ),
    // 04: Pediatric dental crown & care
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path
          d={TOOTH_PATH}
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Crown cap sitting neatly */}
        <path
          d="M 73 72 L 77 45 L 90 56 L 100 40 L 110 56 L 123 45 L 127 72 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <circle cx="100" cy="40" r="3.5" fill={p.accent} />
        <circle cx="77" cy="45" r="3" fill={p.accent} />
        <circle cx="123" cy="45" r="3" fill={p.accent} />
        <path
          d="M 90 96 Q 100 105 110 96"
          fill="none"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  ],

  /* 4. Baby Tooth Pulp Therapy */
  "baby-tooth-pulp-therapy": [
    // 01: Baby tooth cross-section & X-ray check
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Tooth outer */}
        <path
          d={TOOTH_PATH}
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Inner pulp chamber */}
        <path
          d="M 100 72 C 90 68 80 73 81 84 C 82 95 85 122 88 124 C 91 124 94 102 100 102 C 106 102 109 124 112 124 C 115 122 118 95 119 84 C 120 73 110 68 100 72 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2"
        />
        {/* Mini X-ray badge */}
        <rect
          x="124"
          y="48"
          width="32"
          height="38"
          rx="6"
          fill={p.deep}
          stroke="#ffffff"
          strokeWidth="2.5"
        />
        <path
          d="M 140 57 C 135 54 130 57 131 64 C 131 70 134 78 137 78 C 139 78 139 72 140 72 C 141 72 141 78 143 78 C 146 78 149 70 149 64 C 150 57 145 54 140 57 Z"
          fill="#ffffff"
          opacity="0.88"
        />
      </svg>
    ),
    // 02: Dental pulp walkthrough chart
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect
          x="56"
          y="54"
          width="88"
          height="94"
          rx="14"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.6"
        />
        <rect x="78" y="46" width="44" height="14" rx="7" fill={p.accent} />
        <path
          d="M 100 75 C 91 70 80 74 81 85 C 82 95 86 116 92 116 C 96 116 97 104 100 104 C 103 104 104 116 108 116 C 114 116 118 95 119 85 C 120 74 109 70 100 75 Z"
          fill={p.bgSoft}
          stroke={p.accent}
          strokeWidth="2.2"
        />
        <line x1="70" y1="128" x2="130" y2="128" stroke={p.bg} strokeWidth="5" strokeLinecap="round" />
        <line x1="78" y1="138" x2="122" y2="138" stroke={p.bg} strokeWidth="5" strokeLinecap="round" />
      </svg>
    ),
    // 03: Gentle pulp treatment & clean sealing
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path
          d={TOOTH_PATH}
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Clean sealed canals */}
        <path
          d="M 90 80 Q 86 104 86 125 M 110 80 Q 114 104 114 125"
          fill="none"
          stroke={p.accent}
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <rect
          x="84"
          y="64"
          width="32"
          height="16"
          rx="6"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.2"
        />
        <path d={sparklePath(100, 72, 6)} fill={p.deep} className="jp-svg-sparkle" />
      </svg>
    ),
    // 04: Protective restoration & permanent tooth bud underneath
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Restored milk molar */}
        <path
          d="M 100 50 C 86 42 70 48 71 66 C 72 80 78 106 88 106 C 94 106 95 92 100 92 C 105 92 106 106 112 106 C 122 106 128 80 129 66 C 130 48 114 42 100 50 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <path d="M 74 62 Q 100 72 126 62" fill="none" stroke={p.accent} strokeWidth="4" strokeLinecap="round" />
        {/* Developing permanent bud below */}
        <path
          d="M 100 112 C 92 107 84 112 85 123 C 86 132 90 144 95 144 C 98 144 98 136 100 136 C 102 136 102 144 105 144 C 110 144 114 132 115 123 C 116 112 108 107 100 112 Z"
          fill={p.tint}
          stroke={p.accent}
          strokeWidth="2.2"
          strokeDasharray="3 2"
        />
      </svg>
    ),
  ],

  /* 5. Space Maintainers & Growth Guidance */
  "space-maintainers-growth-guidance": [
    // 01: Missing baby tooth and surrounding teeth
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Gum line */}
        <path d="M 44 118 Q 100 130 156 118" fill="none" stroke={p.accent} strokeWidth="3.5" strokeLinecap="round" />
        {/* Left tooth */}
        <rect x="52" y="72" width="28" height="44" rx="10" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        {/* Right tooth */}
        <rect x="120" y="72" width="28" height="44" rx="10" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        {/* Dashed gap indicator */}
        <rect
          x="87"
          y="76"
          width="26"
          height="38"
          rx="8"
          fill={p.bgSoft}
          stroke={p.accent}
          strokeWidth="2.2"
          strokeDasharray="4 3"
        />
        <path
          d="M 86 60 H 114 M 91 56 L 86 60 L 91 64 M 109 56 L 114 60 L 109 64"
          fill="none"
          stroke={p.deep}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    // 02: Dental arch & space measurement
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* U-shaped arch */}
        <path
          d="M 60 124 C 60 72 140 72 140 124"
          fill="none"
          stroke={p.accent}
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.24"
        />
        <path
          d="M 60 124 C 60 72 140 72 140 124"
          fill="none"
          stroke={p.accent}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* Teeth beads along arch */}
        {[
          [60, 118],
          [65, 98],
          [78, 82],
          [100, 74],
          [122, 82],
          [135, 98],
          [140, 118],
        ].map(([cx, cy], idx) => (
          <circle
            key={idx}
            cx={cx}
            cy={cy}
            r="8"
            fill={idx === 2 ? p.bg : "#ffffff"}
            stroke={p.accent}
            strokeWidth="2.2"
          />
        ))}
        {/* Ruler bar */}
        <rect x="68" y="130" width="64" height="14" rx="4" fill="#ffffff" stroke={p.accent} strokeWidth="2.2" />
        <path d="M 80 130 v 6 M 92 130 v 8 M 104 130 v 6 M 116 130 v 8" stroke={p.accent} strokeWidth="2" />
      </svg>
    ),
    // 03: Space maintainer band-and-loop appliance
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect x="52" y="72" width="32" height="48" rx="10" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        <rect x="122" y="72" width="28" height="48" rx="10" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        {/* Band on left tooth */}
        <rect x="51" y="88" width="34" height="16" rx="4" fill={p.bg} stroke={p.deep} strokeWidth="2.6" />
        {/* Smooth loop holding space */}
        <path
          d="M 85 92 H 116 A 6 6 0 0 1 116 104 H 85"
          fill="none"
          stroke={p.deep}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
    ),
    // 04: Developing permanent tooth emerging into space
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect x="48" y="78" width="26" height="46" rx="9" fill="#ffffff" stroke={p.accent} strokeWidth="2.4" />
        <rect x="126" y="78" width="26" height="46" rx="9" fill="#ffffff" stroke={p.accent} strokeWidth="2.4" />
        {/* Emerging permanent tooth */}
        <path
          d="M 100 66 C 90 60 80 65 81 79 C 82 91 87 116 93 116 C 97 116 98 104 100 104 C 102 104 103 116 107 116 C 113 116 118 91 119 79 C 120 65 110 60 100 66 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Upward growth arrow */}
        <path
          d="M 100 138 V 122 M 94 128 L 100 122 L 106 128"
          fill="none"
          stroke={p.deep}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="jp-svg-pulse"
        />
      </svg>
    ),
  ],

  /* 6. Oral Habit Guidance & Appliances */
  "habit-breaking-appliances": [
    // 01: Oral habit assessment
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Upper & lower teeth profile */}
        <path
          d="M 60 82 Q 100 72 140 82"
          fill="none"
          stroke={p.accent}
          strokeWidth="3"
          strokeLinecap="round"
        />
        <rect x="74" y="82" width="16" height="22" rx="5" fill="#ffffff" stroke={p.accent} strokeWidth="2.4" />
        <rect x="92" y="80" width="16" height="24" rx="5" fill="#ffffff" stroke={p.accent} strokeWidth="2.4" />
        <rect x="110" y="82" width="16" height="22" rx="5" fill="#ffffff" stroke={p.accent} strokeWidth="2.4" />
        {/* Gentle focus ring */}
        <circle
          cx="100"
          cy="98"
          r="26"
          fill="none"
          stroke={p.deep}
          strokeWidth="2.4"
          strokeDasharray="5 4"
        />
        <path
          d="M 74 128 Q 100 116 126 128"
          fill="none"
          stroke={p.accent}
          strokeWidth="3"
          strokeLinecap="round"
        />
      </svg>
    ),
    // 02: Positive coaching star chart
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect
          x="56"
          y="58"
          width="88"
          height="84"
          rx="14"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.6"
        />
        {/* Star reward */}
        <path
          d="M 100 72 L 106 85 L 120 87 L 110 97 L 112 111 L 100 104 L 88 111 L 90 97 L 80 87 L 94 85 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M 74 125 H 126"
          stroke={p.bg}
          strokeWidth="6"
          strokeLinecap="round"
        />
      </svg>
    ),
    // 03: Habit correction appliance
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Arch ring with gentle reminder wire */}
        <path
          d="M 62 120 C 62 66 138 66 138 120"
          fill="none"
          stroke={p.accent}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Side bands */}
        <rect x="52" y="110" width="20" height="20" rx="6" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        <rect x="128" y="110" width="20" height="20" rx="6" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        {/* Smooth reminder loops */}
        <path
          d="M 84 82 Q 92 98 100 82 Q 108 98 116 82"
          fill="none"
          stroke={p.deep}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    ),
    // 04: Improved oral habits & balanced smile progress
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <circle cx="100" cy="96" r="40" fill="#ffffff" stroke={p.accent} strokeWidth="2.8" />
        <circle cx="86" cy="86" r="3" fill={p.deep} />
        <circle cx="114" cy="86" r="3" fill={p.deep} />
        <path
          d="M 80 100 Q 100 120 120 100"
          fill="none"
          stroke={p.accent}
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path d={sparklePath(62, 62, 7)} fill={p.accent} className="jp-svg-sparkle" />
        <path d={sparklePath(140, 126, 7)} fill={p.accent} className="jp-svg-sparkle" />
      </svg>
    ),
  ],

  /* 7. Tongue-Tie Assessment & Release */
  "laser-tongue-lip-tie-release": [
    // 01: Tongue function assessment
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Smile mouth outline */}
        <path
          d="M 56 96 Q 100 62 144 96 Q 100 144 56 96 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Tongue lift */}
        <path
          d="M 76 112 Q 100 84 124 112 Q 100 130 76 112 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.4"
        />
        {/* Mobility arc arrow */}
        <path
          d="M 100 104 V 84 M 95 90 L 100 84 L 105 90"
          fill="none"
          stroke={p.deep}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    // 02: Transparent consultation & treatment plan
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Two overlapping dialogue bubbles */}
        <path
          d="M 54 68 H 116 A 12 12 0 0 1 128 80 V 108 A 12 12 0 0 1 116 120 H 84 L 68 134 V 120 H 54 A 12 12 0 0 1 42 108 V 80 A 12 12 0 0 1 54 68 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <line x1="60" y1="88" x2="108" y2="88" stroke={p.bg} strokeWidth="5" strokeLinecap="round" />
        <line x1="60" y1="101" x2="96" y2="101" stroke={p.bg} strokeWidth="5" strokeLinecap="round" />
        {/* Heart badge */}
        <circle cx="136" cy="116" r="20" fill={p.bg} stroke={p.accent} strokeWidth="2.6" />
        <path
          d="M 136 124 C 136 124 126 117 126 111 A 5 5 0 0 1 136 109 A 5 5 0 0 1 146 111 C 146 117 136 124 136 124 Z"
          fill={p.accent}
        />
      </svg>
    ),
    // 03: Quick soft-tissue laser release
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Laser handpiece */}
        <g transform="rotate(-35 120 74)">
          <rect x="110" y="34" width="16" height="54" rx="8" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
          <path d="M 114 88 L 118 102 L 122 88 Z" fill={p.deep} />
        </g>
        {/* Gentle pinpoint laser beam */}
        <line
          x1="96"
          y1="94"
          x2="80"
          y2="118"
          stroke={p.accent}
          strokeWidth="3.5"
          strokeDasharray="4 4"
          strokeLinecap="round"
          className="jp-svg-pulse"
        />
        <circle cx="77" cy="122" r="9" fill={p.bg} stroke={p.accent} strokeWidth="2.4" className="jp-svg-pulse" />
        <path d={sparklePath(77, 122, 5)} fill={p.deep} />
      </svg>
    ),
    // 04: Recovery & follow-up guidance
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path
          d="M 56 96 C 56 68 144 68 144 96 C 144 132 100 144 100 144 C 100 144 56 132 56 96 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
        />
        <path
          d="M 80 100 Q 100 118 120 100"
          fill="none"
          stroke={p.accent}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <circle cx="136" cy="124" r="15" fill={p.accent} stroke="#ffffff" strokeWidth="3" />
        <path
          d="M 130 124 L 134 128 L 142 119"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  ],

  /* 8. Behaviour Support, Sedation & Special Care Dentistry */
  "sedation-special-needs-dentistry": [
    // 01: Child comfort & sensory planning
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect
          x="58"
          y="56"
          width="84"
          height="90"
          rx="14"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.6"
        />
        <rect x="82" y="48" width="36" height="14" rx="7" fill={p.accent} />
        {/* Heart icon */}
        <path
          d="M 100 96 C 100 96 86 87 86 78 A 7.5 7.5 0 0 1 100 75 A 7.5 7.5 0 0 1 114 78 C 114 87 100 96 100 96 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.2"
        />
        <line x1="74" y1="114" x2="126" y2="114" stroke={p.bg} strokeWidth="5.5" strokeLinecap="round" />
        <line x1="74" y1="128" x2="114" y2="128" stroke={p.bg} strokeWidth="5.5" strokeLinecap="round" />
      </svg>
    ),
    // 02: Sensory-calm approach (headphones + calm tooth)
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Headphone arc */}
        <path
          d="M 56 102 A 44 44 0 0 1 144 102"
          fill="none"
          stroke={p.accent}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <rect x="48" y="96" width="14" height="30" rx="7" fill={p.deep} />
        <rect x="138" y="96" width="14" height="30" rx="7" fill={p.deep} />
        {/* Calm smiling tooth inside */}
        <path
          d="M 100 76 C 89 70 76 75 77 90 C 78 102 84 126 91 126 C 95 126 96 114 100 114 C 104 114 105 126 109 126 C 116 126 122 102 123 90 C 124 75 111 70 100 76 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.5"
        />
        <path d="M 92 98 Q 100 104 108 98" fill="none" stroke={p.deep} strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
    // 03: Clinical monitoring & gentle support
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect
          x="52"
          y="64"
          width="96"
          height="68"
          rx="14"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
        />
        <rect x="62" y="74" width="76" height="44" rx="8" fill={p.bgSoft} />
        {/* Calm pulse wave */}
        <path
          d="M 66 98 H 82 L 90 82 L 99 110 L 107 90 L 114 98 H 134"
          fill="none"
          stroke={p.accent}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="jp-svg-pulse"
        />
        <path d="M 84 142 H 116" stroke={p.accent} strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
    // 04: Comfortable recovery & supportive trust
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path
          d={TOOTH_PATH}
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle cx="88" cy="84" r="2.8" fill={p.deep} />
        <circle cx="112" cy="84" r="2.8" fill={p.deep} />
        <path
          d="M 90 95 Q 100 105 110 95"
          fill="none"
          stroke={p.deep}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M 134 114 C 134 114 124 107 124 101 A 5 5 0 0 1 134 99 A 5 5 0 0 1 144 101 C 144 107 134 114 134 114 Z"
          fill={p.accent}
          className="jp-svg-pulse"
        />
      </svg>
    ),
  ],
};
