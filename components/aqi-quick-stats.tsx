"use client"

import { formatPM } from "@/lib/aqi-utils"

export function AQIQuickStats({
  pm25,
  pm10,
  isLoading,
}: {
  pm25?: number
  pm10?: number
  isLoading?: boolean
}) {
  const v25 = typeof pm25 === "number" ? pm25 : 0
  const v10 = typeof pm10 === "number" ? pm10 : 0

  return (
    <div className="rounded-xl bg-card shadow-sm p-4">
      <p className="text-sm text-muted-foreground mb-3">Pollutants Levels</p>

      <div className="grid grid-cols-1 gap-4">
        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm">PM2.5</span>
            <span className="text-sm text-muted-foreground">{isLoading ? "—" : formatPM(v25)} µg/m³</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[var(--muted)]">
            <div
              className="h-2 rounded-full"
              style={{
                width: `${Math.min(100, (v25 / 300) * 100)}%`,
                backgroundColor: "var(--aqi-orange)",
              }}
              aria-label="PM2.5 indicator"
            />
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm">PM10</span>
            <span className="text-sm text-muted-foreground">{isLoading ? "—" : formatPM(v10)} µg/m³</span>
          </div>
          <div className="h-2 w-full rounded-full bg-[var(--muted)]">
            <div
              className="h-2 rounded-full"
              style={{
                width: `${Math.min(100, (v10 / 400) * 100)}%`,
                backgroundColor: "var(--aqi-red)",
              }}
              aria-label="PM10 indicator"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
