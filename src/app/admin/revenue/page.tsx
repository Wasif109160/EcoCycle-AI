"use client";

import React from "react";
import { TrendingUp, DollarSign, Users, CreditCard } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AnimatedNumber, GlassCard } from "@/components/ui/MotionPrimitives";
import { InteractiveAreaChart, BarSparkChart } from "@/components/charts/PremiumCharts";

export default function RevenueSubscriptionsPage() {
  const mrrData = [
    { label: "Jun", value: 42 },
    { label: "Jul", value: 54 },
    { label: "Aug", value: 68 },
    { label: "Sep", value: 79 },
    { label: "Oct", value: 94 },
    { label: "Nov", value: 118 },
  ];

  const tierMix = [
    { label: "EcoPro", value: 24 },
    { label: "Apartments", value: 48 },
    { label: "Corporate", value: 32 },
    { label: "Resale", value: 14 },
  ];

  return (
    <AppShell
      title="Revenue & Subscription Analytics"
      subtitle="Projected BDT recurring revenue, apartment society plans & recycling margins"
    >
      <div className="space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex justify-between">
              <span>Monthly Revenue (Target)</span>
              <DollarSign className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={1.18} decimals={2} prefix="৳" suffix=" Cr" />
            </div>
            <div className="text-xs font-semibold text-emerald-700 mt-1">+25.5% MoM (Demo)</div>
          </GlassCard>

          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex justify-between">
              <span>Annual Run Rate</span>
              <TrendingUp className="w-4 h-4 text-sky-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={14.16} decimals={2} prefix="৳" suffix=" Cr" />
            </div>
            <div className="text-xs font-semibold text-sky-700 mt-1">134% Net Retention</div>
          </GlassCard>

          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex justify-between">
              <span>Target Apartments</span>
              <Users className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={420} suffix="+" />
            </div>
            <div className="text-xs text-slate-600 mt-1">Dhaka &amp; Chattogram</div>
          </GlassCard>

          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex justify-between">
              <span>Gross Margin</span>
              <CreditCard className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">78.4%</div>
            <div className="text-xs font-semibold text-emerald-700 mt-1">AI routing boosted +4.2%</div>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7">
            <GlassCard>
              <h2 className="text-sm font-bold text-slate-900 mb-1">Monthly Revenue (BDT Lakh)</h2>
              <p className="text-xs text-slate-600 mb-3">Demo projection across 64 districts</p>
              <InteractiveAreaChart data={mrrData} unit="L BDT" />
            </GlassCard>
          </div>
          <div className="lg:col-span-5">
            <GlassCard>
              <h2 className="text-sm font-bold text-slate-900 mb-1">Revenue by Segment (BDT Lakh)</h2>
              <p className="text-xs text-slate-600 mb-3">Apartment Societies lead growth</p>
              <BarSparkChart data={tierMix} unit="L" />
            </GlassCard>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
