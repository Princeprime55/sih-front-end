export function getAQICategory(aqi: number) {
  // Thresholds aligned approximately to common AQI categories
  // Colors are defined in globals.css as CSS variables
  if (aqi <= 50) {
    return { label: "Good", token: "var(--aqi-green)", textOn: "dark" as const }
  }
  if (aqi <= 100) {
    return { label: "Moderate", token: "var(--aqi-yellow)", textOn: "dark" as const }
  }
  if (aqi <= 200) {
    return { label: "Unhealthy (Sensitive)", token: "var(--aqi-orange)", textOn: "dark" as const }
  }
  if (aqi <= 300) {
    return { label: "Poor / Unhealthy", token: "var(--aqi-red)", textOn: "light" as const }
  }
  return { label: "Very Unhealthy", token: "var(--aqi-purple)", textOn: "light" as const }
}

export function formatPM(v?: number) {
  if (typeof v !== "number") return "—"
  return Math.round(v)
}
