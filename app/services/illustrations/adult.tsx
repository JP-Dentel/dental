import React from "react";
import type { SvgStepRenderer } from "./kids";
import { StageBackdrop, TOOTH_PATH, sparklePath } from "./shared";

export const ADULT_ILLUSTRATIONS: Record<
  string,
  readonly [SvgStepRenderer, SvgStepRenderer, SvgStepRenderer, SvgStepRenderer]
> = {
  /* 9. General & Preventive Dentistry */
  "general-and-preventive-dentistry": [
    // 01: Comprehensive Exam — Dental examination mirror & tooth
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
        <g className="jp-svg-tilt">
          <circle cx="132" cy="84" r="19" fill={p.bgSoft} stroke={p.accent} strokeWidth="3.5" />
          <path d="M 122 76 A 11 11 0 0 1 138 73" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="145" y1="98" x2="162" y2="128" stroke={p.deep} strokeWidth="6" strokeLinecap="round" />
        </g>
      </svg>
    ),
    // 02: Ultrasonic Cleaning — Ultrasonic scaler & clean sparkles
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
        {/* Ultrasonic scaler wand */}
        <g transform="rotate(28 134 68)">
          <rect x="128" y="34" width="10" height="44" rx="5" fill={p.deep} />
          <path d="M 131 78 L 126 98 L 136 78 Z" fill={p.accent} />
        </g>
        {/* Mist arcs */}
        <path
          d="M 110 86 Q 100 80 96 90 M 115 95 Q 104 92 100 100"
          fill="none"
          stroke={p.accent}
          strokeWidth="2.2"
          strokeLinecap="round"
          className="jp-svg-pulse"
        />
        <path d={sparklePath(74, 70, 8)} fill={p.accent} className="jp-svg-sparkle" />
      </svg>
    ),
    // 03: Preventive Care Plan — Shielded enamel & daily care checklist
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect
          x="56"
          y="56"
          width="88"
          height="92"
          rx="14"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.6"
        />
        <path
          d="M 72 80 L 77 85 L 86 75 M 72 102 L 77 107 L 86 97 M 72 124 L 77 129 L 86 119"
          fill="none"
          stroke={p.accent}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="96" y1="80" x2="128" y2="80" stroke={p.bg} strokeWidth="6" strokeLinecap="round" />
        <line x1="96" y1="102" x2="128" y2="102" stroke={p.bg} strokeWidth="6" strokeLinecap="round" />
        <line x1="96" y1="124" x2="122" y2="124" stroke={p.bg} strokeWidth="6" strokeLinecap="round" />
      </svg>
    ),
    // 04: Routine check-up calendar
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect x="54" y="60" width="92" height="82" rx="12" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        <path d="M 54 72 A 12 12 0 0 1 66 60 H 134 A 12 12 0 0 1 146 72 V 84 H 54 Z" fill={p.accent} />
        <circle cx="100" cy="112" r="18" fill={p.bg} stroke={p.accent} strokeWidth="2.2" />
        <path d="M 93 112 L 98 117 L 108 106" fill="none" stroke={p.deep} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  ],

  /* 10. Restorative Dentistry */
  "restorative-dentistry": [
    // 01: Tooth Evaluation — Damaged tooth assessment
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
        {/* Chipped / decayed corner */}
        <path
          d="M 106 54 L 116 66 L 128 60 L 134 72"
          fill="none"
          stroke={p.deep}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="118" cy="70" r="16" fill="none" stroke={p.accent} strokeWidth="2.4" strokeDasharray="4 3" />
      </svg>
    ),
    // 02: Shade & Option Review — Shade guide fan + tooth
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <g transform="rotate(-16 96 126)">
          <rect x="78" y="60" width="22" height="58" rx="8" fill={p.bgSoft} stroke={p.accent} strokeWidth="2.3" />
        </g>
        <rect x="89" y="54" width="22" height="62" rx="8" fill="#ffffff" stroke={p.accent} strokeWidth="2.5" />
        <g transform="rotate(16 104 126)">
          <rect x="100" y="60" width="22" height="58" rx="8" fill={p.bg} stroke={p.accent} strokeWidth="2.3" />
        </g>
        <circle cx="100" cy="126" r="10" fill={p.accent} />
        <circle cx="100" cy="126" r="4" fill="#ffffff" />
      </svg>
    ),
    // 03: Precision Restoration — Composite restoration & curing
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
          d="M 102 55 C 115 50 130 56 134 70 Q 116 79 102 68 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.2"
        />
        <path d={sparklePath(122, 62, 8)} fill={p.deep} className="jp-svg-sparkle" />
      </svg>
    ),
    // 04: Restored tooth and bite assessment
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect x="64" y="56" width="32" height="36" rx="10" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        <rect x="104" y="56" width="32" height="36" rx="10" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        <rect x="64" y="106" width="32" height="36" rx="10" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        <rect x="104" y="106" width="32" height="36" rx="10" fill={p.bgSoft} stroke={p.accent} strokeWidth="2.6" />
        <line x1="56" y1="99" x2="144" y2="99" stroke={p.accent} strokeWidth="2.5" strokeDasharray="4 3" />
      </svg>
    ),
  ],

  /* 11. Root Canal Treatment */
  "root-canal-treatment": [
    // 01: Digital Diagnosis — Root cross-section & digital X-ray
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
        {/* Highlighted root canals */}
        <path
          d="M 100 68 C 90 68 83 74 84 85 L 86 126 M 100 68 C 110 68 117 74 116 85 L 114 126"
          fill="none"
          stroke={p.accent}
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <circle cx="86" cy="128" r="5" fill={p.bg} stroke={p.deep} strokeWidth="2" className="jp-svg-pulse" />
      </svg>
    ),
    // 02: Comfortable Cleaning — Rotary file disinfecting canals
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
          d="M 88 86 L 86 126 M 112 86 L 114 126"
          fill="none"
          stroke={p.bg}
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Fine rotary endodontic instrument */}
        <rect x="95" y="34" width="10" height="22" rx="4" fill={p.deep} />
        <path
          d="M 100 56 L 91 120"
          fill="none"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray="3 2"
        />
      </svg>
    ),
    // 03: Sealing & Crown Shield — Biocompatible seal + protective crown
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
        {/* Sealed canals */}
        <path
          d="M 89 82 L 86 128 M 111 82 L 114 128"
          fill="none"
          stroke={p.accent}
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Protective crown cap */}
        <path
          d="M 65 70 C 66 52 84 46 100 54 C 116 46 134 52 135 70 Q 100 80 65 70 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.6"
        />
      </svg>
    ),
    // 04: Protective final restoration
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path d={TOOTH_PATH} fill="#ffffff" stroke={p.accent} strokeWidth="2.8" strokeLinejoin="round" />
        <circle cx="136" cy="124" r="16" fill={p.accent} stroke="#ffffff" strokeWidth="3" />
        <path d="M 129 124 L 134 129 L 143 119" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  ],

  /* 12. Crowns & Bridges */
  "crowns-and-bridges": [
    // 01: Assessment & Shade Check — Prepared tooth & ceramic shade
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Prepared core tooth */}
        <path
          d="M 78 134 L 82 78 C 82 68 118 68 118 78 L 122 134 C 112 134 108 118 100 118 C 92 118 88 134 78 134 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Shade tab */}
        <rect x="128" y="54" width="22" height="34" rx="8" fill={p.bgSoft} stroke={p.accent} strokeWidth="2.4" />
        <line x1="139" y1="88" x2="139" y2="112" stroke={p.deep} strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
    // 02: Precision Impressions — Dental impression tray & arch mold
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Impression tray arch */}
        <path
          d="M 56 108 C 56 58 144 58 144 108 C 144 120 132 126 124 120 C 116 114 118 86 100 86 C 82 86 84 114 76 120 C 68 126 56 120 56 108 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M 68 104 C 68 70 132 70 132 104"
          fill="none"
          stroke={p.bg}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <rect x="93" y="114" width="14" height="32" rx="6" fill={p.deep} />
      </svg>
    ),
    // 03: Custom Bonding — Ceramic crown lowering onto tooth
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Tooth base */}
        <path
          d="M 78 138 L 82 98 H 118 L 122 138 C 112 138 108 122 100 122 C 92 122 88 138 78 138 Z"
          fill={p.bgSoft}
          stroke={p.accent}
          strokeWidth="2.5"
        />
        {/* Ceramic crown floating slightly above */}
        <path
          d="M 100 54 C 82 44 64 52 67 74 L 72 86 H 128 L 133 74 C 136 52 118 44 100 54 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path d={sparklePath(72, 54, 6.5)} fill={p.accent} className="jp-svg-sparkle" />
      </svg>
    ),
    // 04: Dental bridge restoration
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Connected 3-unit bridge */}
        <rect x="46" y="72" width="32" height="44" rx="10" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        <rect x="84" y="70" width="32" height="42" rx="10" fill={p.bg} stroke={p.accent} strokeWidth="2.6" />
        <rect x="122" y="72" width="32" height="44" rx="10" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        <line x1="78" y1="86" x2="84" y2="86" stroke={p.deep} strokeWidth="4" />
        <line x1="116" y1="86" x2="122" y2="86" stroke={p.deep} strokeWidth="4" />
      </svg>
    ),
  ],

  /* 13. Orthodontics & Aligners */
  "orthodontics-and-aligners": [
    // 01: Smile & Bite Evaluation — Dental arch & symmetry axes
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path
          d="M 56 112 Q 100 66 144 112"
          fill="none"
          stroke={p.accent}
          strokeWidth="3"
          strokeLinecap="round"
        />
        {[64, 82, 100, 118, 136].map((cx, i) => (
          <rect
            key={cx}
            x={cx - 8}
            y={i === 2 ? 72 : i === 1 || i === 3 ? 78 : 88}
            width="16"
            height="24"
            rx="6"
            fill="#ffffff"
            stroke={p.accent}
            strokeWidth="2.4"
          />
        ))}
        {/* Alignment crosshair */}
        <line x1="100" y1="54" x2="100" y2="136" stroke={p.deep} strokeWidth="1.8" strokeDasharray="4 3" />
        <line x1="56" y1="98" x2="144" y2="98" stroke={p.deep} strokeWidth="1.8" strokeDasharray="4 3" />
      </svg>
    ),
    // 02: Customized Alignment Plan — Tooth movement guide arrows
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <g transform="rotate(-12 72 96)">
          <rect x="60" y="78" width="24" height="36" rx="8" fill={p.bgSoft} stroke={p.accent} strokeWidth="2.4" strokeDasharray="3 2" />
        </g>
        <path
          d="M 88 96 H 112 M 106 90 L 112 96 L 106 102"
          fill="none"
          stroke={p.deep}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="118" y="76" width="24" height="38" rx="8" fill="#ffffff" stroke={p.accent} strokeWidth="2.8" />
        <path d="M 60 132 H 140" stroke={p.bg} strokeWidth="6" strokeLinecap="round" />
      </svg>
    ),
    // 03: Steady Progress Checks — Transparent clear aligner tray
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Teeth */}
        {[66, 84, 100, 116, 134].map((cx) => (
          <rect
            key={cx}
            x={cx - 8}
            y="84"
            width="16"
            height="28"
            rx="6"
            fill="#ffffff"
            stroke={p.accent}
            strokeWidth="2.2"
          />
        ))}
        {/* Clear aligner overlay */}
        <rect
          x="52"
          y="78"
          width="96"
          height="40"
          rx="16"
          fill={p.bgSoft}
          fillOpacity="0.45"
          stroke={p.accent}
          strokeWidth="3"
        />
        <path d="M 64 85 H 124" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.9" />
      </svg>
    ),
    // 04: Alignment progress assessment — Retainer & aligned arch progress
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path d="M 60 112 Q 100 76 140 112" fill="none" stroke={p.bg} strokeWidth="14" strokeLinecap="round" />
        <path d="M 60 112 Q 100 76 140 112" fill="none" stroke={p.deep} strokeWidth="3" strokeLinecap="round" />
        <circle cx="136" cy="126" r="16" fill={p.accent} stroke="#ffffff" strokeWidth="3" />
        <path d="M 129 126 L 134 131 L 143 121" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  ],

  /* 14. Smile Makeover & Cosmetic Dentistry */
  "smile-makeover-and-cosmetic-dentistry": [
    // 01: Aesthetic Consultation — Smile assessment frame
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Viewfinder corners */}
        <path
          d="M 54 78 V 64 H 68 M 132 64 H 146 V 78 M 54 122 V 136 H 68 M 132 136 H 146 V 122"
          fill="none"
          stroke={p.accent}
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Radiant smile curve */}
        <path
          d="M 66 96 Q 100 132 134 96 Q 100 84 66 96 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <line x1="88" y1="92" x2="88" y2="111" stroke={p.bg} strokeWidth="2" />
        <line x1="100" y1="91" x2="100" y2="113" stroke={p.bg} strokeWidth="2" />
        <line x1="112" y1="92" x2="112" y2="111" stroke={p.bg} strokeWidth="2" />
      </svg>
    ),
    // 02: Shade & Shape Design — Dental shade palette & veneer proportion
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect x="54" y="68" width="26" height="58" rx="9" fill="#ffffff" stroke={p.accent} strokeWidth="2.5" />
        <rect x="87" y="62" width="26" height="64" rx="9" fill={p.bgSoft} stroke={p.accent} strokeWidth="2.5" />
        <rect x="120" y="68" width="26" height="58" rx="9" fill={p.bg} stroke={p.accent} strokeWidth="2.5" />
        <path d={sparklePath(100, 48, 7)} fill={p.accent} className="jp-svg-sparkle" />
      </svg>
    ),
    // 03: Refined Smile Finish — Cosmetic porcelain veneer & sparkle brilliance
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
        {/* Porcelain veneer shell glow */}
        <path
          d="M 76 62 C 88 53 112 53 124 62 C 127 78 122 98 100 100 C 78 98 73 78 76 62 Z"
          fill={p.bgSoft}
          stroke={p.accent}
          strokeWidth="2"
        />
        <path d={sparklePath(100, 76, 9)} fill={p.accent} className="jp-svg-sparkle" />
        <path d={sparklePath(66, 62, 6)} fill={p.deep} className="jp-svg-sparkle" />
      </svg>
    ),
    // 04: Final smile review — Hand mirror reflecting radiant smile
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect x="94" y="124" width="12" height="28" rx="6" fill={p.deep} />
        <circle cx="100" cy="88" r="38" fill="#ffffff" stroke={p.accent} strokeWidth="4" />
        <circle cx="100" cy="88" r="31" fill={p.bgSoft} />
        <path d="M 80 90 Q 100 112 120 90" fill="none" stroke={p.accent} strokeWidth="4" strokeLinecap="round" />
        <path d={sparklePath(142, 64, 7)} fill={p.accent} className="jp-svg-sparkle" />
      </svg>
    ),
  ],

  /* 15. Dental Implants */
  "dental-implants": [
    // 01: Implant Evaluation — Jawbone & gum assessment cross-section
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Jawbone & gum cross-section */}
        <path
          d="M 52 94 Q 100 84 148 94 V 134 Q 100 142 52 134 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        {/* Bone trabecular pattern */}
        <path d="M 66 112 H 134" stroke={p.bg} strokeWidth="8" strokeLinecap="round" />
        {/* Measurement arrows */}
        <path
          d="M 100 58 V 86 M 94 64 L 100 58 L 106 64 M 94 80 L 100 86 L 106 80"
          fill="none"
          stroke={p.deep}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    // 02: Precision Placement Plan — Implant placement guide
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Neighboring teeth */}
        <rect x="50" y="76" width="24" height="44" rx="9" fill="#ffffff" stroke={p.accent} strokeWidth="2.4" />
        <rect x="126" y="76" width="24" height="44" rx="9" fill="#ffffff" stroke={p.accent} strokeWidth="2.4" />
        {/* Implant guide outline */}
        <rect
          x="90"
          y="78"
          width="20"
          height="54"
          rx="6"
          fill={p.bgSoft}
          stroke={p.accent}
          strokeWidth="2.4"
          strokeDasharray="4 3"
        />
        <line x1="100" y1="50" x2="100" y2="142" stroke={p.deep} strokeWidth="2" strokeDasharray="4 3" />
      </svg>
    ),
    // 03: Healing & Final Crown — Titanium threaded implant & ceramic crown
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Ceramic crown */}
        <path
          d="M 100 50 C 84 42 70 49 72 68 L 78 82 H 122 L 128 68 C 130 49 116 42 100 50 Z"
          fill="#ffffff"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        {/* Abutment collar */}
        <rect x="88" y="82" width="24" height="10" rx="3" fill={p.bg} stroke={p.deep} strokeWidth="2.2" />
        {/* Titanium screw root */}
        <path
          d="M 90 92 H 110 L 106 138 H 94 L 90 92 Z"
          fill={p.bgSoft}
          stroke={p.deep}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <line x1="90" y1="104" x2="110" y2="102" stroke={p.deep} strokeWidth="2.4" />
        <line x1="91" y1="115" x2="109" y2="113" stroke={p.deep} strokeWidth="2.4" />
        <line x1="92" y1="126" x2="108" y2="124" stroke={p.deep} strokeWidth="2.4" />
      </svg>
    ),
    // 04: Implant-supported dental crown
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect x="50" y="70" width="24" height="44" rx="9" fill="#ffffff" stroke={p.accent} strokeWidth="2.4" />
        <rect x="86" y="66" width="28" height="48" rx="10" fill={p.bgSoft} stroke={p.accent} strokeWidth="2.8" />
        <rect x="126" y="70" width="24" height="44" rx="9" fill="#ffffff" stroke={p.accent} strokeWidth="2.4" />
        <path d={sparklePath(100, 52, 7)} fill={p.accent} className="jp-svg-sparkle" />
      </svg>
    ),
  ],

  /* 16. Dentures & Removable Prosthodontics */
  "dentures-and-removable-prosthodontics": [
    // 01: Arch & Tissue Exam — Oral & gum arch assessment
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Soft curved gum ridge */}
        <path
          d="M 54 114 C 54 62 146 62 146 114 C 146 126 130 132 122 122 C 114 112 118 86 100 86 C 82 86 86 112 78 122 C 70 132 54 126 54 114 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <circle cx="100" cy="70" r="14" fill="#ffffff" fillOpacity="0.85" stroke={p.deep} strokeWidth="2.4" />
        <line x1="110" y1="80" x2="122" y2="92" stroke={p.deep} strokeWidth="4" strokeLinecap="round" />
      </svg>
    ),
    // 02: Custom Impressions — Bite record & tooth shade measurement
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <rect x="52" y="64" width="96" height="68" rx="16" fill="#ffffff" stroke={p.accent} strokeWidth="2.6" />
        <path
          d="M 68 98 C 68 78 132 78 132 98"
          fill="none"
          stroke={p.accent}
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.3"
        />
        <path
          d="M 68 98 C 68 78 132 78 132 98"
          fill="none"
          stroke={p.accent}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <line x1="72" y1="116" x2="128" y2="116" stroke={p.bg} strokeWidth="5" strokeLinecap="round" />
      </svg>
    ),
    // 03: Fitting & Adjustments — Removable denture arch & comfort fit
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        {/* Pink/tinted denture base */}
        <path
          d="M 52 94 Q 100 66 148 94 V 108 Q 100 84 52 108 Z"
          fill={p.bg}
          stroke={p.accent}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        {/* Natural denture teeth row */}
        {[64, 79, 93, 107, 121, 136].map((cx) => (
          <rect
            key={cx}
            x={cx - 6.5}
            y="96"
            width="13"
            height="22"
            rx="5"
            fill="#ffffff"
            stroke={p.accent}
            strokeWidth="2.2"
          />
        ))}
        {/* Comfort check badge */}
        <circle cx="138" cy="132" r="14" fill={p.accent} stroke="#ffffff" strokeWidth="2.8" />
        <path d="M 132 132 L 136 136 L 144 127" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    // 04: Denture adjustment and comfort assessment — Balanced upper & lower denture smile
    (p, uid) => (
      <svg viewBox="0 0 200 200" className="jp-expect-svg" aria-hidden="true">
        <StageBackdrop palette={p} uid={uid} />
        <path d="M 56 84 Q 100 66 144 84 V 96 H 56 Z" fill={p.bg} stroke={p.accent} strokeWidth="2.4" strokeLinejoin="round" />
        <rect x="64" y="88" width="72" height="14" rx="5" fill="#ffffff" stroke={p.accent} strokeWidth="2.2" />
        <rect x="64" y="106" width="72" height="14" rx="5" fill="#ffffff" stroke={p.accent} strokeWidth="2.2" />
        <path d="M 56 120 H 144 V 130 Q 100 144 56 130 Z" fill={p.bg} stroke={p.accent} strokeWidth="2.4" strokeLinejoin="round" />
        <path d={sparklePath(140, 64, 7)} fill={p.accent} className="jp-svg-sparkle" />
      </svg>
    ),
  ],
};
