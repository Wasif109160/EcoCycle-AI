"use client";

import React, { useState } from "react";
import { BrainCircuit, Zap, Sliders } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, StatusBadge } from "@/components/ui/MotionPrimitives";
import { InteractiveAreaChart } from "@/components/charts/PremiumCharts";

export default function AIDemandPricingPage() {
  const [surgeCap, setSurgeCap] = useState(1.8);

  const demandForecast = [
    { label: "8 AM", value: 142 },
    { label: "10 AM", value: 268 },
    { label: "12 PM", value: 394 },
    { label: "2 PM", value: 488 },
    { label: "4 PM", value: 546 },
    { label: "6 PM", value: 432 },
    { label: "8 PM", value: 288 },
  ];

  return (
    <AppShell
      title="AI Demand Prediction & Dynamic BDT Pricing"
      subtitle="Dhaka neighborhood supply forecasting & sample BDT/kg commodity pricing"
    >
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <BrainCircuit className="w-5 h-5 text-sky-600" /> 12-Hour Dhaka Pickup Demand
                </h2>
                <p className="text-xs text-slate-600">Dhaka Metro • Demo Forecast Model</p>
              </div>
              <StatusBadge label="AI Model Demo" tone="emerald" pulse />
            </div>
            <InteractiveAreaChart data={demandForecast} unit=" req/hr" />
          </GlassCard>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between">
              <label htmlFor="surge-cap-slider" className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-emerald-600" /> Surge Ceiling Control
              </label>
              <span className="text-sm font-extrabold text-emerald-700">{surgeCap.toFixed(2)}x</span>
            </div>
            <input
              id="surge-cap-slider"
              type="range"
              min={1.1}
              max={2.5}
              step={0.05}
              value={surgeCap}
              onChange={(e) => setSurgeCap(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
            <p className="text-xs text-slate-600">
              Automatically boosts recycler &amp; customer payouts in high-demand Dhaka zones.
            </p>
          </GlassCard>

          <GlassCard className="space-y-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-600" /> Sample BDT/kg Index
            </h2>
            {[
              { name: "PET Plastic", price: "৳22/kg", delta: "+8.5%" },
              { name: "Aluminum Cans", price: "৳120/kg", delta: "+11.4%" },
              { name: "E-Waste / Laptops", price: "৳240/kg", delta: "+14.2%" },
            ].map((c) => (
              <div
                key={c.name}
                className="p-3 rounded-2xl bg-white/85 border border-slate-200 flex items-center justify-between text-xs"
              >
                <span className="text-slate-900 font-semibold">{c.name}</span>
                <span>
                  <strong className="text-slate-900 mr-2">{c.price}</strong>
                  <span className="text-emerald-700 font-bold">{c.delta}</span>
                </span>
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
