"use client";

import React from "react";
import { DollarSign, TrendingUp, Zap, Wallet } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AnimatedNumber, GlassCard, GradientButton } from "@/components/ui/MotionPrimitives";
import { BarSparkChart } from "@/components/charts/PremiumCharts";

export default function RecyclerEarningsPage() {
  const dailyIncome = [
    { label: "Sat", value: 3800 },
    { label: "Sun", value: 4200 },
    { label: "Mon", value: 4650 },
    { label: "Tue", value: 3950 },
    { label: "Wed", value: 5120 },
    { label: "Thu", value: 5480 },
    { label: "Fri", value: 4850 },
  ];

  return (
    <AppShell
      title="Recycler Income & Analytics"
      subtitle="Transparent BDT base pay, surge multipliers & simulated bKash settlement"
      actions={
        <GradientButton size="sm">
          <Wallet className="w-4 h-4" /> Simulated Cashout (৳32,050)
        </GradientButton>
      }
    >
      <div className="space-y-5">
        <div className="grid sm:grid-cols-3 gap-4">
          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>Weekly Gross Income</span>
              <DollarSign className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={32050} prefix="৳" />
            </div>
            <div className="text-xs font-semibold text-emerald-700 mt-1">+18.4% vs last week</div>
          </GlassCard>

          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>AI Surge Bonuses</span>
              <Zap className="w-4 h-4 text-sky-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={5840} prefix="৳" />
            </div>
            <div className="text-xs font-semibold text-sky-700 mt-1">18.2% of total earnings</div>
          </GlassCard>

          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex items-center justify-between">
              <span>Daily Average</span>
              <TrendingUp className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={4578} prefix="৳" suffix="/day" />
            </div>
            <div className="text-xs font-medium text-slate-600 mt-1">Top 5% Dhaka Partner</div>
          </GlassCard>
        </div>

        <GlassCard>
          <h2 className="text-base font-bold text-slate-900 mb-1">7-Day Earnings Breakdown (BDT)</h2>
          <p className="text-xs text-slate-600 mb-4">Hover bars to inspect daily payout</p>
          <BarSparkChart data={dailyIncome} unit=" ৳" />
        </GlassCard>
      </div>
    </AppShell>
  );
}
