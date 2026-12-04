"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Route, Sparkles, Clock, BatteryCharging, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, MapSkeleton, StatusBadge } from "@/components/ui/MotionPrimitives";

const LiveUberMap = dynamic(
  () => import("@/components/maps/LiveUberMap").then((m) => m.LiveUberMap),
  { ssr: false, loading: () => <MapSkeleton className="h-full" /> }
);

export default function RouteOptimizationPage() {
  const [optimized, setOptimized] = useState(true);

  const stops = [
    { stop: 1, name: "Farhana Rahman", addr: "Road 11, Banani, Dhaka", eta: "4 min", load: "18.5 kg", payout: "৳640" },
    { stop: 2, name: "GreenTech Office", addr: "Gulshan Avenue, Gulshan 2", eta: "11 min", load: "44.2 kg", payout: "৳3,450" },
    { stop: 3, name: "Tariqul Islam", addr: "Sector 7, Uttara, Dhaka", eta: "19 min", load: "32.0 kg", payout: "৳720" },
    { stop: 4, name: "Tejgaon Smart Hub", addr: "Tejgaon Industrial Area (Drop)", eta: "28 min", load: "Unload 94.7 kg", payout: "Digital Verify" },
  ];

  return (
    <AppShell
      title="AI Route Optimization (Dhaka)"
      subtitle="Traffic-aware multi-stop routing across Banani, Gulshan & Uttara"
      actions={
        <GradientButton size="sm" onClick={() => setOptimized(true)}>
          <Sparkles className="w-4 h-4" />
          {optimized ? "Optimal Route Active" : "Re-Optimize Route"}
        </GradientButton>
      }
    >
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 h-[460px] sm:h-[500px]">
          <LiveUberMap mode="recycler" />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <GlassCard>
              <div className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-emerald-600" /> Time Saved
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">26 mins</div>
            </GlassCard>
            <GlassCard>
              <div className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                <BatteryCharging className="w-3.5 h-3.5 text-sky-600" /> Fuel/Power Saved
              </div>
              <div className="text-2xl font-extrabold text-slate-900 mt-1">৳420</div>
            </GlassCard>
          </div>

          <GlassCard className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Route className="w-4 h-4 text-emerald-600" /> Sequenced Stop Manifest
              </h2>
              <StatusBadge label="96.4% Score" tone="emerald" />
            </div>

            <div className="space-y-2.5">
              {stops.map((s) => (
                <div
                  key={s.stop}
                  className="p-3.5 rounded-2xl bg-white/85 border border-slate-200/80 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-lg bg-emerald-100 border border-emerald-200 flex items-center justify-center text-xs font-extrabold text-emerald-800">
                      {s.stop}
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">{s.name}</div>
                      <div className="text-[11px] text-slate-600">
                        {s.addr} • {s.load}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-extrabold text-emerald-700">{s.payout}</div>
                    <div className="text-[11px] font-semibold text-sky-700">{s.eta}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-emerald-700">
              <CheckCircle2 className="w-4 h-4" />
              Turn-by-turn navigation synced to Driver App
            </div>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
