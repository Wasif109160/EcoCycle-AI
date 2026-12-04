"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Globe2, Truck, Recycle, ShieldAlert, Leaf, ArrowUpRight, Trash2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AnimatedNumber, GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { DHAKA_ZONES, SMART_BINS } from "@/data/mockData";

export default function AdminDhakaHeatmapPage() {
  const [selectedZone, setSelectedZone] = useState(DHAKA_ZONES[3]);

  const zoneColors = {
    high: { dot: "bg-rose-500", halo: "bg-rose-400/30", label: "High Waste (Red)", tone: "rose" as const },
    medium: { dot: "bg-amber-500", halo: "bg-amber-400/25", label: "Medium (Yellow)", tone: "amber" as const },
    low: { dot: "bg-emerald-500", halo: "bg-emerald-400/25", label: "Optimal (Green)", tone: "emerald" as const },
  };

  return (
    <AppShell
      title="Dhaka Waste Heat Map & Smart Bins"
      subtitle="Live Red / Yellow / Green waste density across Dhaka & AI Smart Bin fill predictions"
      actions={
        <Link href="/admin/esg">
          <GradientButton size="sm">
            Sustainability Dashboard <ArrowUpRight className="w-3.5 h-3.5" />
          </GradientButton>
        </Link>
      }
    >
      <div className="space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>Active Recyclers (BD)</span>
              <Truck className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={355} suffix="+" />
            </div>
            <div className="text-xs font-semibold text-emerald-700 mt-1">Target: 64 districts</div>
          </GlassCard>

          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>Dhaka Daily Volume</span>
              <Recycle className="w-4 h-4 text-sky-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={335.0} decimals={1} suffix=" t" />
            </div>
            <div className="text-xs font-semibold text-sky-700 mt-1">84.2% recovery rate</div>
          </GlassCard>

          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>CO₂ Reduced Today</span>
              <Leaf className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={412.8} decimals={1} suffix=" t" />
            </div>
            <div className="text-xs font-medium text-slate-600 mt-1">Demo Green Ledger</div>
          </GlassCard>

          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>Smart Bin Alerts</span>
              <ShieldAlert className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-extrabold text-amber-700 mt-2">2 Urgent</div>
            <div className="text-xs font-medium text-slate-600 mt-1">87%+ Fill Predicted</div>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7">
            <GlassCard className="p-0 overflow-hidden h-[380px] sm:h-[470px] relative bg-slate-100">
              <div className="absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2">
                <StatusBadge label="Dhaka Waste Heat Map" tone="emerald" pulse />
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 border border-slate-200 text-[11px] font-semibold shadow-xs">
                  <span className="flex items-center gap-1 text-rose-700">
                    <span className="w-2 h-2 rounded-full bg-rose-500" /> High
                  </span>
                  <span className="flex items-center gap-1 text-amber-700">
                    <span className="w-2 h-2 rounded-full bg-amber-500" /> Medium
                  </span>
                  <span className="flex items-center gap-1 text-emerald-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" /> Optimal
                  </span>
                </div>
              </div>

              {/* Stylized Light Dhaka Metro Map */}
              <svg viewBox="0 0 800 470" className="w-full h-full">
                <rect width="800" height="470" fill="#F1F5F9" />
                <path
                  d="M 40 390 Q 240 430 420 410 T 760 440 L 760 470 L 40 470 Z"
                  fill="#BAE6FD"
                />
                <path
                  d="M 280 35 L 510 40 L 610 155 L 590 340 L 420 405 L 220 375 L 170 210 Z"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeWidth="2"
                />
                <g stroke="#E2E8F0" strokeWidth="2.5" strokeDasharray="5 4" fill="none">
                  <line x1="380" y1="50" x2="380" y2="390" />
                  <line x1="200" y1="220" x2="580" y2="220" />
                  <line x1="250" y1="120" x2="540" y2="320" />
                </g>
              </svg>

              {DHAKA_ZONES.map((zone) => {
                const style = zoneColors[zone.level];
                const active = selectedZone.id === zone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZone(zone)}
                    style={{ left: `${zone.xPct}%`, top: `${zone.yPct}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10"
                  >
                    <span className={`absolute -inset-7 rounded-full ${style.halo} blur-xl`} />
                    <span className="relative flex h-4 w-4 mx-auto">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${style.dot} opacity-75`} />
                      <span className={`relative inline-flex rounded-full h-4 w-4 border-2 border-white ${style.dot}`} />
                    </span>
                    <div
                      className={`mt-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap border shadow-sm ${
                        active
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white/95 text-slate-900 border-slate-200"
                      }`}
                    >
                      {zone.name} • {zone.tonsPerDay}t
                    </div>
                  </button>
                );
              })}
            </GlassCard>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <GlassCard className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Globe2 className="w-5 h-5 text-sky-600" />
                  <h2 className="text-lg font-bold text-slate-900">{selectedZone.name}</h2>
                </div>
                <StatusBadge
                  label={zoneColors[selectedZone.level].label}
                  tone={zoneColors[selectedZone.level].tone}
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-2xl bg-white/85 border border-slate-200">
                  <div className="text-[11px] text-slate-600">Daily Waste</div>
                  <div className="text-base font-extrabold text-slate-900 mt-0.5">
                    {selectedZone.tonsPerDay} t
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200">
                  <div className="text-[11px] text-amber-800">Smart Bin Fill</div>
                  <div className="text-base font-extrabold text-amber-800 mt-0.5">
                    {selectedZone.binFillPct}% Full
                  </div>
                </div>
                <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                  <div className="text-[11px] text-emerald-800">Active Vans</div>
                  <div className="text-base font-extrabold text-emerald-700 mt-0.5">
                    {selectedZone.activeVans}
                  </div>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-9 h-9 bg-white rounded-xl p-1 border border-slate-100 shrink-0">
                    <EcoImage name="smart-bin" sizes="36px" />
                  </div>
                  <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    <Trash2 className="w-4 h-4 text-emerald-600" /> Street Smart Bin Fill Level
                  </h2>
                </div>
                <span className="text-[11px] font-bold text-sky-700">AI Predicts</span>
              </div>
              <div className="space-y-2.5">
                {SMART_BINS.slice(0, 3).map((bin) => (
                  <div
                    key={bin.id}
                    className="p-3 rounded-2xl bg-white/85 border border-slate-200/80 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">{bin.location}</span>
                      <span
                        className={`font-extrabold ${
                          bin.fillPct >= 85 ? "text-rose-600" : "text-emerald-700"
                        }`}
                      >
                        {bin.fillPct}% Full
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          bin.fillPct >= 85
                            ? "bg-gradient-to-r from-amber-500 to-rose-500"
                            : "bg-gradient-to-r from-emerald-500 to-teal-500"
                        }`}
                        style={{ width: `${bin.fillPct}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-600">
                      <span>{bin.material}</span>
                      <span className={bin.fillPct >= 85 ? "text-amber-800 font-bold" : ""}>
                        {bin.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
