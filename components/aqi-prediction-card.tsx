"use client"

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from "recharts"

type Point = { time: string; value: number }

export function AQIPredictionCard({
  forecast,
  isLoading,
}: {
  forecast: Point[]
  isLoading?: boolean
}) {
  const data = (forecast?.length ? forecast : []).map((d) => ({
    ...d,
    // Shorten time label for compact chart
    t: d.time.replace(":00", ""),
  }))

  const avg = data.length > 0 ? Math.round(data.reduce((s, p) => s + p.value, 0) / data.length) : undefined

  return (
    <div
      className="rounded-xl shadow-sm p-4 text-white"
      style={{
        background: "linear-gradient(135deg, #EDE7F6 0%, #C5A7E6 40%, #8E63CC 75%, #6A1B9A 100%)",
      }}
      aria-live="polite"
    >
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm/none opacity-90 flex items-center gap-2">
          {/* simple clock icon */}
          <svg
            aria-hidden="true"
            className="size-4 opacity-90"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          Predicted AQI (next 24h)
        </p>
        {/* optional badge for context */}
        <span className="text-[11px] px-2 py-0.5 rounded-md border border-white/30 opacity-90">forecast</span>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div>
          <div className="text-4xl font-bold leading-none">{isLoading ? "—" : (avg ?? "—")}</div>
          <div className="mt-1 text-xs opacity-90">avg next 24h</div>
        </div>

        <div className="h-16 w-2/3">
          {isLoading ? (
            <div className="h-full w-full rounded-md bg-white/15" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                {/* hide grid/axes for sparkline look */}
                <XAxis dataKey="t" hide />
                <YAxis hide />
                {/* remove tooltip for clean sparkline */}
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="rgba(255,255,255,0.9)"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  )
}
