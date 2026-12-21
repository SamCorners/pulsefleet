export type DemoPrefill = { industry?: string; fleetSize?: string };

/** Link to the demo form with the business type / fleet size preselected. */
export function demoHref(prefill: DemoPrefill = {}) {
  const params = new URLSearchParams();
  if (prefill.industry) params.set("industry", prefill.industry);
  if (prefill.fleetSize) params.set("fleet", prefill.fleetSize);
  const q = params.toString();
  return `/${q ? `?${q}` : ""}#book-demo`;
}
