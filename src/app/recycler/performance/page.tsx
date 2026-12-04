"use client";

import React from "react";
import { Star, BatteryCharging, ShieldCheck, Fuel, Truck } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { RingDonutChart } from "@/components/charts/PremiumCharts";

export default function RecyclerVehicleHealthPage() {
  const segments = [
    { label: "On-Time", value: 98, color: "#10B981" },
    { label: "Dhaka Traffic", value: 2, color: "#0EA5E9" },
  ];

  return (
    <AppShell
      title="Recycler Vehicle Health & Performance"
      subtitle="Battery Health, Vehicle Fuel Level, Electric Van Status & driver quality metrics"
    >
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-4">
          <GlassCard className="flex flex-col items-center text-center py-8">
            <RingDonutChart segments={segments} centerValue="98.4%" centerLabel="On-Time SLA" size={170} />
            <div className="w-28 mt-4 bg-white rounded-2xl p-2 border border-slate-100 shadow-xs">
              <EcoImage name="electric-van" sizes="112px" />
            </div>
            <div className="mt-4 font-bold text-lg text-slate-900">Tanvir Ahmed</div>
            <div className="text-xs text-slate-600">Gold Fleet Partner • Dhaka Zone 1</div>
            <div className="mt-3">
              <StatusBadge label="4.96 ★ Customer Rating" tone="emerald" />
            </div>
          </GlassCard>
        </div>

        <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
          <GlassCard>
            <BatteryCharging className="w-5 h-5 text-emerald-600 mb-3" />
            <div className="text-xs font-medium text-slate-600">Battery Health</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">94% • Optimal</div>
            <p className="text-xs font-semibold text-emerald-700 mt-1">Electric Van Status: 168 km range left</p>
          </GlassCard>

          <GlassCard>
            <Fuel className="w-5 h-5 text-sky-600 mb-3" />
            <div className="text-xs font-medium text-slate-600">Vehicle Fuel Level (Hybrid Backup)</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">82% Full</div>
            <p className="text-xs font-semibold text-sky-700 mt-1">CNG/Hybrid reserve ready for outer Dhaka</p>
          </GlassCard>

          <GlassCard>
            <Truck className="w-5 h-5 text-emerald-600 mb-3" />
            <div className="text-xs font-medium text-slate-600">Recycler Vehicle Health</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">All Systems Normal</div>
            <p className="text-xs text-slate-600 mt-1">Cargo Load: 412 / 1,200 kg • Tire PSI OK</p>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            </div>
            <div className="text-xs font-medium text-slate-600">Acceptance &amp; Verification Rate</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">99.1% Match</div>
            <p className="text-xs font-semibold text-emerald-700 mt-1">Zero disputed weights in 90 days</p>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
