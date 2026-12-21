"use client";

import type { IndustryId } from "@/lib/data/industries";

export const INDUSTRY_EVENT = "fleetora:select-industry";

/** Switch the Industries section to a tab, optionally scrolling to it. */
export function selectIndustry(id: IndustryId, scroll = false) {
  window.dispatchEvent(new CustomEvent<IndustryId>(INDUSTRY_EVENT, { detail: id }));
  if (scroll) {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("solutions")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
}
