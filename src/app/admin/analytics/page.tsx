"use client";

import React from "react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, StatusBadge } from "@/components/ui/MotionPrimitives";
import { BarSparkChart, RingDonutChart } from "@/components/charts/PremiumCharts";
import { CITY_METRICS } from "@/data/mockData";

export default function CityWasteAnalyticsPage() {
  const composition = [
    { label: "PET & Plastic", value: 38, color: "#10B981" },
    { label: "Cardboard/Paper", value: 29, color: "#0EA5E9" },
    { label: "Metals", value: 19, color: "#14B8A6" },
    { label: "E-Waste", value: 14, color: "#F59E0B" },
  ];

  const cityBars = CITY_METRICS.map((c) => ({
    label: c.city.slice(0, 3),
    value: Math.round(c.dailyTons),
  }));

  return (
    <AppShell
      title="Bangladesh City & Waste Analytics"
      subtitle="Division-wise recovery yields, landfill diversion rates & daily tonnage targets"
    >
      <div className="space-y-5">
        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-5">
            <GlassCard className="flex flex-col sm:flex-row items-center gap-6 h-full">
              <RingDonutChart
                segments={composition}
                centerValue="640.5 t"
                centerLabel="Daily Volume"
              />
              <div className="space-y-2.5 flex-1 w-full">
                <h2 className="text-sm font-bold text-slate-900">Material Composition</h2>
                {composition.map((seg) => (
                  <div key={seg.label} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span
                        className="w-2.5 h-2.5 rounded-full"
                        style={{ backgroundColor: seg.color }}
                      />
                      {seg.label}
                    </span>
                    <span className="font-bold text-slate-900">{seg.value}%</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          <div className="lg:col-span-7">
            <GlassCard>
              <h2 className="text-sm font-bold text-slate-900 mb-1">Daily Tons by Major City</h2>
              <p className="text-xs text-slate-600 mb-3">Demo recovery volume</p>
              <BarSparkChart data={cityBars} unit=" t" />
            </GlassCard>
          </div>
        </div>

        <GlassCard className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  <th className="py-3.5 px-5">City / Division</th>
                  <th className="py-3.5 px-5">Active Recyclers</th>
                  <th className="py-3.5 px-5">Daily Tons</th>
                  <th className="py-3.5 px-5">Diversion Rate</th>
                  <th className="py-3.5 px-5">CO₂ Reduced</th>
                  <th className="py-3.5 px-5">MoM Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-sm">
                {CITY_METRICS.map((c) => (
                  <tr key={c.city} className="hover:bg-emerald-50/40">
                    <td className="py-4 px-5 font-bold text-slate-900">{c.city}</td>
                    <td className="py-4 px-5 text-slate-700">{c.activeRecyclers} Partners</td>
                    <td className="py-4 px-5 text-slate-900 font-semibold">{c.dailyTons} t</td>
                    <td className="py-4 px-5 text-emerald-700 font-bold">{c.diversionRate}%</td>
                    <td className="py-4 px-5 text-sky-700 font-semibold">{c.carbonOffsetTons} t</td>
                    <td className="py-4 px-5">
                      <StatusBadge label={`+${c.growthPct}%`} tone="emerald" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}
