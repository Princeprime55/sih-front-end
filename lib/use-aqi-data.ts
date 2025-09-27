"use client"

import useSWR from "swr"

type ForecastPt = { time: string; value: number }
type DayPt = { date: string; value: number }

export type AQIData = {
  updated?: string
  currentAQI: number
  pm25: number
  pm10: number
  forecastAQI: ForecastPt[]
  pm25_7d: DayPt[]
  pm10_7d: DayPt[]
  pm25_3d_forecast?: DayPt[]
  pm10_3d_forecast?: DayPt[]
}

const fetcher = async (url: string) => {
  const res = await fetch(url, { cache: "no-store" })
  if (!res.ok) throw new Error("Failed to load")
  return res.json()
}

function nextDateStr(baseISO?: string, offsetDays = 1): string {
  const base = baseISO ? new Date(baseISO) : new Date()
  if (Number.isNaN(base.getTime())) {
    const today = new Date()
    today.setDate(today.getDate() + offsetDays)
    return today.toISOString().slice(0, 10)
  }
  const d = new Date(base)
  d.setDate(d.getDate() + offsetDays)
  return d.toISOString().slice(0, 10)
}

const placeholder: AQIData = {
  updated: "27 Sep 2025, 9:00 IST",
  currentAQI: 285,
  pm25: 180,
  pm10: 240,
  forecastAQI: Array.from({ length: 24 }, (_, i) => ({
    time: `${String(i).padStart(2, "0")}:00`,
    value: 220 + Math.round(20 * Math.sin(i / 3)) + (i % 5),
  })),
  pm25_7d: [
    { date: "2025-09-21", value: 150 },
    { date: "2025-09-22", value: 165 },
    { date: "2025-09-23", value: 172 },
    { date: "2025-09-24", value: 160 },
    { date: "2025-09-25", value: 180 },
    { date: "2025-09-26", value: 190 },
    { date: "2025-09-27", value: 175 },
  ],
  pm10_7d: [
    { date: "2025-09-21", value: 210 },
    { date: "2025-09-22", value: 230 },
    { date: "2025-09-23", value: 225 },
    { date: "2025-09-24", value: 240 },
    { date: "2025-09-25", value: 255 },
    { date: "2025-09-26", value: 245 },
    { date: "2025-09-27", value: 235 },
  ],
  pm25_3d_forecast: [
    { date: nextDateStr("2025-09-27", 1), value: 185 },
    { date: nextDateStr("2025-09-27", 2), value: 190 },
    { date: nextDateStr("2025-09-27", 3), value: 195 },
  ],
  pm10_3d_forecast: [
    { date: nextDateStr("2025-09-27", 1), value: 245 },
    { date: nextDateStr("2025-09-27", 2), value: 252 },
    { date: nextDateStr("2025-09-27", 3), value: 258 },
  ],
}

export function useAqiData() {
  const { data, error, isLoading } = useSWR<AQIData>("/aqi_latest.json", fetcher, {
    keepPreviousData: true,
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  })

  const base = data || placeholder
  const lastPm25Date = base.pm25_7d?.[base.pm25_7d.length - 1]?.date
  const lastPm10Date = base.pm10_7d?.[base.pm10_7d.length - 1]?.date

  const genForecast = (startISO: string | undefined, seed: number): DayPt[] => [
    { date: nextDateStr(startISO, 1), value: Math.round(seed * 1.02) },
    { date: nextDateStr(startISO, 2), value: Math.round(seed * 1.05) },
    { date: nextDateStr(startISO, 3), value: Math.round(seed * 1.04) },
  ]

  const augmented: AQIData = {
    ...placeholder,
    ...base,
    pm25_3d_forecast:
      base.pm25_3d_forecast && base.pm25_3d_forecast.length > 0
        ? base.pm25_3d_forecast
        : genForecast(lastPm25Date, typeof base.pm25 === "number" ? base.pm25 : 150),
    pm10_3d_forecast:
      base.pm10_3d_forecast && base.pm10_3d_forecast.length > 0
        ? base.pm10_3d_forecast
        : genForecast(lastPm10Date, typeof base.pm10 === "number" ? base.pm10 : 220),
  }

  return {
    data: augmented,
    isLoading: isLoading && !data,
    error,
  }
}
