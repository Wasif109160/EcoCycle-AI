"use client";

import React from "react";
import { Recycle, Trees, Leaf, Users } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AnimatedNumber, GlassCard, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { BarSparkChart } from "@/components/charts/PremiumCharts";

export default function CommunityImpactPage() {
  const areaBars = [
    { label: "Dhanmondi", value: 3400 },
    { label: "Gulshan", value: 2800 },
    { label: "Mirpur", value: 3100 },
    { label: "Uttara", value: 1900 },
    { label: "Banani", value: 1200 },
  ];

  return (
    <AppShell
      title="Community Impact (Monthly Goal)"
      subtitle="Projected citizen recycling goals across Dhaka & Bangladesh"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <GlassCard>
            <Recycle className="w-5 h-5 text-emerald-600 mb-2" />
            <div className="text-3xl font-extrabold text-slate-900">
              <AnimatedNumber value={12400} suffix=" kg" />
            </div>
            <div className="text-xs font-medium text-slate-600 mt-1">Monthly Pilot Goal</div>
          </GlassCard>

          <GlassCard>
            <Trees className="w-5 h-5 text-teal-600 mb-2" />
            <div className="text-3xl font-extrabold text-slate-900">
              <AnimatedNumber value={1280} />
            </div>
            <div className="text-xs font-medium text-slate-600 mt-1">Projected Trees Saved</div>
          </GlassCard>

          <GlassCard>
            <Leaf className="w-5 h-5 text-emerald-700 mb-2" />
            <div className="text-3xl font-extrabold text-slate-900">
              <AnimatedNumber value={32} suffix=" tons" />
            </div>
            <div className="text-xs font-medium text-slate-600 mt-1">Target CO₂ Reduced</div>
          </GlassCard>

          <GlassCard>
            <Users className="w-5 h-5 text-sky-600 mb-2" />
            <div className="text-3xl font-extrabold text-slate-900">
              <AnimatedNumber value={18000} />
            </div>
            <div className="text-xs font-medium text-slate-600 mt-1">Target Households</div>
          </GlassCard>
        </div>

        <GlassCard className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <StatusBadge label="Community Pilot Vision" tone="emerald" />
            <h2 className="text-lg font-bold text-slate-900">Together for a Cleaner Dhaka</h2>
            <p className="text-xs text-slate-600 max-w-md">
              Connecting households, youth volunteers, and verified recyclers across neighborhoods.
            </p>
          </div>
          <div className="w-full sm:w-80 rounded-2xl overflow-hidden border border-white shadow-sm shrink-0">
            <EcoImage name="community" sizes="(max-width: 640px) 100vw, 320px" />
          </div>
        </GlassCard>

        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">Dhaka Neighborhood Targets</h2>
              <p className="text-xs text-slate-600">Projected monthly kilograms by area</p>
            </div>
            <StatusBadge label="Pilot Target" tone="cyan" />
          </div>
          <BarSparkChart data={areaBars} unit=" kg" />
        </GlassCard>
      </div>
    </AppShell>
  );
}
