"use client";

import React, { useState } from "react";
import { Leaf, Trees, Zap, Car } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard } from "@/components/ui/MotionPrimitives";
import { InteractiveAreaChart } from "@/components/charts/PremiumCharts";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function CarbonCalculatorPage() {
  const { t, formatNumber } = useLanguage();
  const [petKg, setPetKg] = useState(18);
  const [aluKg, setAluKg] = useState(8);
  const [ewasteKg, setEwasteKg] = useState(5);

  const totalCo2 = petKg * 2.3 + aluKg * 9.1 + ewasteKg * 8.4;
  const trees = Math.round(totalCo2 / 21);
  const evKm = Math.round(totalCo2 * 6.2);
  const kwh = Math.round(totalCo2 * 2.4);

  const trend = [
    { label: "Jul", value: 110 },
    { label: "Aug", value: 145 },
    { label: "Sep", value: 162 },
    { label: "Oct", value: 198 },
    { label: "Nov", value: Math.round(totalCo2) },
  ];

  return (
    <AppShell title={t.customer.carbonTitle} subtitle={t.customer.carbonSub}>
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <GlassCard className="space-y-5">
            <h2 className="text-sm font-bold text-slate-900">Simulate Monthly Recycling</h2>

            {[
              { id: "pet-slider", label: "PET Plastic #1", val: petKg, set: setPetKg, max: 50, factor: "2.3 kg CO₂e/kg" },
              { id: "alu-slider", label: "Aluminum Cans", val: aluKg, set: setAluKg, max: 30, factor: "9.1 kg CO₂e/kg" },
              { id: "ewaste-slider", label: "E-Waste & Li-Ion", val: ewasteKg, set: setEwasteKg, max: 20, factor: "8.4 kg CO₂e/kg" },
            ].map((s) => (
              <div key={s.id}>
                <div className="flex justify-between text-xs mb-1.5">
                  <label htmlFor={s.id} className="text-slate-800 font-semibold">{s.label}</label>
                  <span className="text-emerald-700 font-bold">
                    {formatNumber(s.val)} kg ({s.factor})
                  </span>
                </div>
                <input
                  id={s.id}
                  type="range"
                  min={0}
                  max={s.max}
                  value={s.val}
                  onChange={(e) => s.set(Number(e.target.value))}
                  className="w-full accent-emerald-600 cursor-pointer"
                />
              </div>
            ))}

            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
              <div className="text-xs font-medium text-emerald-900">Total Monthly Carbon Offset</div>
              <div className="text-3xl font-extrabold text-emerald-700 mt-1">
                {formatNumber(totalCo2.toFixed(1))} kg CO₂e
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <div className="grid sm:grid-cols-3 gap-4">
            <GlassCard>
              <Trees className="w-6 h-6 text-emerald-600 mb-2" aria-hidden="true" />
              <div className="text-2xl font-extrabold text-slate-900">{formatNumber(trees)}</div>
              <div className="text-xs font-medium text-slate-600">Mature Trees Equivalent</div>
            </GlassCard>
            <GlassCard>
              <Car className="w-6 h-6 text-sky-600 mb-2" aria-hidden="true" />
              <div className="text-2xl font-extrabold text-slate-900">{formatNumber(evKm)} km</div>
              <div className="text-xs font-medium text-slate-600">Gas Car Miles Avoided</div>
            </GlassCard>
            <GlassCard>
              <Zap className="w-6 h-6 text-amber-600 mb-2" aria-hidden="true" />
              <div className="text-2xl font-extrabold text-slate-900">{formatNumber(kwh)} kWh</div>
              <div className="text-xs font-medium text-slate-600">Clean Home Energy Saved</div>
            </GlassCard>
          </div>

          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Leaf className="w-4 h-4 text-emerald-600" /> Carbon Offset Trajectory
              </h2>
            </div>
            <InteractiveAreaChart data={trend} unit=" kg CO₂e" />
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
