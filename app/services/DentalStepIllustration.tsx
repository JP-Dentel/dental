"use client";

import { useId } from "react";
import { ADULT_ILLUSTRATIONS } from "./illustrations/adult";
import { KIDS_ILLUSTRATIONS, type SvgStepRenderer } from "./illustrations/kids";
import { getStagePalette } from "./illustrations/shared";

export const SERVICE_STEP_ILLUSTRATIONS: Record<
  string,
  readonly [SvgStepRenderer, SvgStepRenderer, SvgStepRenderer, SvgStepRenderer]
> = {
  ...KIDS_ILLUSTRATIONS,
  ...ADULT_ILLUSTRATIONS,
};

function resolveServiceSlug(slug?: string, title?: string): string {
  if (slug && SERVICE_STEP_ILLUSTRATIONS[slug]) {
    return slug;
  }

  const normalized = (title ?? "").toLowerCase();
  if (normalized.includes("pediatric") && normalized.includes("fluoride")) {
    return "pediatric-checkups-fluoride-care";
  }
  if (normalized.includes("sealant")) return "pit-and-fissure-sealants";
  if (normalized.includes("pediatric") && normalized.includes("filling")) {
    return "pediatric-fillings-and-crowns";
  }
  if (/pulpotomy|pulpectomy|pulp therapy/.test(normalized)) {
    return "baby-tooth-pulp-therapy";
  }
  if (/space[\s-]+maintainer/.test(normalized)) {
    return "space-maintainers-growth-guidance";
  }
  if (/habit/.test(normalized)) return "habit-breaking-appliances";
  if (/tongue[\s-]*tie|lip[\s-]*tie/.test(normalized)) {
    return "laser-tongue-lip-tie-release";
  }
  if (/sedation|behaviour|behavior|special/.test(normalized)) {
    return "sedation-special-needs-dentistry";
  }
  if (/preventive/.test(normalized)) {
    return "general-and-preventive-dentistry";
  }
  if (/restorative/.test(normalized)) return "restorative-dentistry";
  if (/root[\s-]+canal/.test(normalized)) return "root-canal-treatment";
  if (/crown|bridge/.test(normalized)) return "crowns-and-bridges";
  if (/orthodontic|aligner|braces/.test(normalized)) {
    return "orthodontics-and-aligners";
  }
  if (/cosmetic|smile makeover/.test(normalized)) {
    return "smile-makeover-and-cosmetic-dentistry";
  }
  if (/implant/.test(normalized)) return "dental-implants";
  if (/denture|prosthodontic/.test(normalized)) {
    return "dentures-and-removable-prosthodontics";
  }

  return "pediatric-checkups-fluoride-care";
}

export interface DentalStepIllustrationProps {
  slug?: string;
  serviceTitle?: string;
  stepIndex: number;
}

export default function DentalStepIllustration({
  slug,
  serviceTitle,
  stepIndex,
}: DentalStepIllustrationProps) {
  const rawId = useId();
  const uid = `jp-svg-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const resolvedSlug = resolveServiceSlug(slug, serviceTitle);
  const steps = SERVICE_STEP_ILLUSTRATIONS[resolvedSlug];
  const palette = getStagePalette(stepIndex);
  const renderSvg = steps[stepIndex % steps.length];

  return (
    <div className="jp-expect-art" aria-hidden="true">
      {renderSvg(palette, uid)}
    </div>
  );
}
