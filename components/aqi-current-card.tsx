"use client"

import { getAQICategory } from "@/lib/aqi-utils"

export function AQICurrentCard({
  aqi,
  isLoading,
}: {
  aqi?: number
  isLoading?: boolean
}) {
  const displayAqi = typeof aqi === "number" ? aqi : 0
  const category = getAQICategory(displayAqi)

  const bgVar = category.token // CSS var string like var(--aqi-red)
  const textOn = category.textOn // "light" | "dark"

  return (
    <div className="rounded-xl shadow-sm p-4 transition-colors" style={{ backgroundColor: bgVar }} aria-live="polite">
      <p className={`text-sm mb-1 ${textOn === "light" ? "text-white/90" : "text-foreground/80"}`}>Current AQI</p>
      <div className="flex items-end justify-between">
        <div>
          <div className={`text-4xl font-bold leading-none ${textOn === "light" ? "text-white" : "text-foreground"}`}>
            {isLoading ? "—" : displayAqi}
          </div>
          <div className={`mt-1 text-sm ${textOn === "light" ? "text-white/90" : "text-foreground/80"}`}>
            {isLoading ? "Loading..." : category.label}
          </div>
        </div>
        <span
          className={`px-2 py-1 rounded-md text-xs font-medium border ${
            textOn === "light" ? "text-white/90 border-white/30" : "text-foreground/80 border-foreground/15"
          }`}
          aria-label={`AQI category: ${category.label}`}
        >
          {category.label}
        </span>
      </div>
    </div>
  )
}
