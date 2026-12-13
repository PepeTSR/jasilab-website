import { isCvtRootSite } from "./site";

/** Seasonal overlays on superhuman — opt-in via PUBLIC_CVT_SEASON at build/dev time. */
export type CvtSeasonId = "" | "christmas" | "starlit";

const seasonEnv = (import.meta.env.PUBLIC_CVT_SEASON ?? "").toLowerCase();

export function getActiveCvtSeason(): CvtSeasonId {
  if (!isCvtRootSite) return "";
  if (seasonEnv === "off" || seasonEnv === "none") return "";
  if (seasonEnv === "christmas" || seasonEnv === "christmas-classic") return "christmas";
  if (seasonEnv === "starlit" || seasonEnv === "luminous") return "starlit";
  return "";
}

export const activeCvtSeason = getActiveCvtSeason();
export const isCvtSeasonActive = activeCvtSeason !== "";

export function cvtSeasonLayoutClass(): string {
  return activeCvtSeason ? `theme-superhuman--season-${activeCvtSeason}` : "";
}

/** @deprecated use isCvtSeasonActive / activeCvtSeason */
export const isChristmasSeason = activeCvtSeason === "christmas";

export const isStarlitSeason = activeCvtSeason === "starlit";