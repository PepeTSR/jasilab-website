import type { CvtSeasonId } from "./cvt-season";

/** Seasonal marketing copy — separate from core product narrative. */

export const cvtChristmasNotice = {
  kicker: "Season’s greetings",
  body: "Happy holidays from CVT. WhatsApp plate lookup and Get verified stay available — verification teams may run on reduced hours.",
  ctaLabel: "Verify a plate on WhatsApp",
} as const;

export const cvtChristmasHeroEyebrow = "For people who provide services · happy holidays";

export const cvtChristmasHomeCallout = {
  title: "More plates on the road this season",
  body: "Before you ride, check verification on WhatsApp. Portable standing doesn’t take a holiday — get verified when you’re ready.",
} as const;

export const cvtChristmasFooterLine = "Wishing you a safe and peaceful holiday season.";

/** Concept B — no clipart; star field + aurora; infrastructure tone */
export const cvtStarlitNotice = {
  kicker: "Open through the holidays",
  body: "WhatsApp plate lookup and Get verified stay available. Verification teams may run on reduced hours.",
  ctaLabel: "Message CVT on WhatsApp",
} as const;

/** Starlit keeps the default hero eyebrow — season shows in notice + atmosphere only */
export const cvtStarlitHeroEyebrow = null;

export const cvtStarlitHomeCallout = {
  title: "Verify before you travel",
  body: "More movement on Kampala roads means more reason to check a plate. One WhatsApp message. Clear verification status.",
} as const;

export const cvtStarlitFooterLine = "Light travels — so should standing you can prove.";

export function getSeasonNotice(season: CvtSeasonId) {
  if (season === "christmas") return cvtChristmasNotice;
  if (season === "starlit") return cvtStarlitNotice;
  return null;
}

export function getSeasonHeroEyebrow(season: CvtSeasonId): string | null {
  if (season === "christmas") return cvtChristmasHeroEyebrow;
  if (season === "starlit") return cvtStarlitHeroEyebrow;
  return null;
}

export const cvtStarlitDecorToggleLabel = "Plain site styling";

export function getSeasonHomeCallout(season: CvtSeasonId) {
  if (season === "christmas") return cvtChristmasHomeCallout;
  if (season === "starlit") return cvtStarlitHomeCallout;
  return null;
}

export function getSeasonFooterLine(season: CvtSeasonId): string | null {
  if (season === "christmas") return cvtChristmasFooterLine;
  if (season === "starlit") return cvtStarlitFooterLine;
  return null;
}