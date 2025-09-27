"use client"

import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts"

type DayPoint = { date: string; value: number }

export function PMTrendChart({
  data,
  lineColor,
  yLabel,
}: {
  data: DayPoint[]
  lineColor: string
  yLabel: string
}) {
  const series = (data?.length ? data : []).map((d) => ({
    ...d,
    d: d.date.slice(5), // show MM-DD for compactness
  }))

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={series}>
          <CartesianGrid stroke="var(--color-input)" strokeDasharray="3 3" />
          <XAxis dataKey="d" />
          <YAxis />
          <Tooltip
            contentStyle={{
              background: "var(--color-popover)",
              border: `1px solid var(--color-border)`,
              borderRadius: "8px",
            }}
            labelStyle={{ color: "var(--color-foreground)" }}
            itemStyle={{ color: "var(--color-foreground)" }}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={lineColor}
            strokeWidth={2}
            dot={{ r: 3 }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
      <span className="sr-only">{yLabel}</span>
    </div>
  )
}
