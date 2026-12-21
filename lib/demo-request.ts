"use client";

/**
 * Lightweight bridge between CTAs anywhere on the page and the demo form.
 * CTAs call `requestDemo()`; the form listens for the event and preselects
 * the business type / fleet size. Cross-page links use `demoHref()` which
 * encodes the same values in the query string.
 */
import { demoHref, type DemoPrefill } from "./demo-href";

export type { DemoPrefill };
export const DEMO_EVENT = "fleetora:demo-prefill";

export function requestDemo(prefill: DemoPrefill = {}) {
  if (typeof window === "undefined") return;
  const onHome = window.location.pathname === "/" || window.location.pathname === "";
  if (!onHome) {
    window.location.href = demoHref(prefill);
    return;
  }
  window.history.replaceState(null, "", demoHref(prefill));
  window.dispatchEvent(new CustomEvent<DemoPrefill>(DEMO_EVENT, { detail: prefill }));
  const el = document.getElementById("book-demo");
  el?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  window.setTimeout(() => document.getElementById("fullName")?.focus({ preventScroll: true }), 600);
}
