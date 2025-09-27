"use client"; // must be first, no blank lines or comments above

import { Suspense } from "react";
import { AQICurrentCard } from "@/components/aqi-current-card";
import { AQIPredictionCard } from "@/components/aqi-prediction-card";
import { AQIQuickStats } from "@/components/aqi-quick-stats";
import { PMTrendChart } from "@/components/pm-trend-chart";
import { useAqiData } from "@/lib/use-aqi-data";

export default function Page() {
  const { data, isLoading } = useAqiData();

  return (
    <main className="min-h-dvh bg-[var(--dashboard-bg)]">
      <header className="w-full border-b border-[var(--color-border)] bg-card">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl md:text-2xl font-semibold text-pretty">
            Delhi Air Quality Dashboard
          </h1>
          <p className="text-sm text-muted-foreground">
            Updated: {data?.updated || "27 Sep 2025, 9:00 IST"}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-6">
        {/* Top 3 cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Suspense fallback={<div className="h-40 rounded-xl bg-card shadow-sm" />}>
            <AQICurrentCard aqi={data?.currentAQI} isLoading={isLoading} />
          </Suspense>
          <Suspense fallback={<div className="h-40 rounded-xl bg-card shadow-sm" />}>
            <AQIPredictionCard forecast={data?.forecastAQI || []} isLoading={isLoading} />
          </Suspense>
          <Suspense fallback={<div className="h-40 rounded-xl bg-card shadow-sm" />}>
            <AQIQuickStats pm25={data?.pm25} pm10={data?.pm10} isLoading={isLoading} />
          </Suspense>
        </div>

        {/* Trend charts */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-xl bg-card shadow-sm p-4">
            <h2 className="text-base font-medium mb-3">PM2.5 Trend (3 days)</h2>
            <PMTrendChart
              data={data?.pm25_7d?.slice(-3) || []}
              lineColor="var(--aqi-orange)"
              yLabel="PM2.5 (µg/m³)"
            />
          </section>

          <section className="rounded-xl bg-card shadow-sm p-4">
            <h2 className="text-base font-medium mb-3">PM10 Trend (3 days)</h2>
            <PMTrendChart
              data={data?.pm10_7d?.slice(-3) || []}
              lineColor="var(--aqi-red)"
              yLabel="PM10 (µg/m³)"
            />
          </section>
        </div>

        {/* Forecast charts */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="rounded-xl bg-card shadow-sm p-4">
            <h2 className="text-base font-medium mb-3">PM2.5 Forecast (next 3 days)</h2>
            <PMTrendChart
              data={data?.pm25_3d_forecast || []}
              lineColor="var(--aqi-orange)"
              yLabel="PM2.5 (µg/m³)"
            />
          </section>

          <section className="rounded-xl bg-card shadow-sm p-4">
            <h2 className="text-base font-medium mb-3">PM10 Forecast (next 3 days)</h2>
            <PMTrendChart
              data={data?.pm10_3d_forecast || []}
              lineColor="var(--aqi-red)"
              yLabel="PM10 (µg/m³)"
            />
          </section>
        </div>
      </div>
    </main>
  );
}
