"use client";

import React from "react";
import { Trophy, Flame, Award, Sparkles, Crown } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, StatusBadge } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function RewardsLeaderboardPage() {
  const { t, formatNumber } = useLanguage();

  const badges = [
    { title: "Zero-Contamination Pro", desc: "10+ pickups above 98% Recycle Score", unlocked: true, tier: "Diamond" },
    { title: "E-Waste Guardian", desc: "Diverted 25kg+ of old laptops & batteries", unlocked: true, tier: "Emerald" },
    { title: "12-Week Eco Streak", desc: "Consistent weekly circular pickups", unlocked: true, tier: "Gold" },
    { title: "1-Ton Climate Hero", desc: "Prevent 1,000 kg CO₂ emissions", unlocked: false, tier: "78% Done" },
  ];

  const leaders = [
    { rank: 1, name: "Aria Rahman (You)", area: "Dhanmondi 27, Dhaka", kg: 412.6, score: "9,840 pts" },
    { rank: 2, name: "Zarif Chowdhury", area: "Gulshan 2, Dhaka", kg: 398.2, score: "9,410 pts" },
    { rank: 3, name: "Nadia Karim", area: "Banani, Dhaka", kg: 371.0, score: "8,920 pts" },
    { rank: 4, name: "Sajid Hasan", area: "Uttara Sec 7, Dhaka", kg: 344.5, score: "8,310 pts" },
  ];

  return (
    <AppShell title={t.customer.rewardsTitle} subtitle={t.customer.rewardsSub}>
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 space-y-5">
          <GlassCard className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-emerald-500 flex items-center justify-center text-white shrink-0 shadow-sm">
                <Crown className="w-7 h-7" />
              </div>
              <div>
                <div className="text-xs text-emerald-700 font-bold uppercase tracking-wider">
                  Bangladesh Eco Champion
                </div>
                <div className="text-xl font-extrabold text-slate-900">Dhaka Gold Tier • Level {formatNumber(14)}</div>
                <div className="text-xs text-slate-600 mt-0.5">
                  +{formatNumber(15)}% bonus multiplier active on all streams
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-sm font-bold shrink-0">
              <Flame className="w-4 h-4 text-amber-600" /> {formatNumber(12)} Week Streak
            </div>
          </GlassCard>

          <div className="grid sm:grid-cols-2 gap-4">
            {badges.map((b) => (
              <GlassCard key={b.title}>
                <div className="flex items-center justify-between mb-3">
                  <Award className={`w-6 h-6 ${b.unlocked ? "text-emerald-600" : "text-slate-400"}`} />
                  <StatusBadge label={b.tier} tone={b.unlocked ? "emerald" : "blue"} />
                </div>
                <h2 className="font-bold text-slate-900 text-base">{b.title}</h2>
                <p className="text-xs text-slate-600 mt-1">{b.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-600" /> Dhaka Leaderboard
              </h2>
              <span className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> Demo Season
              </span>
            </div>

            <div className="space-y-2.5">
              {leaders.map((l) => (
                <div
                  key={l.rank}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between ${
                    l.rank === 1
                      ? "bg-emerald-50 border-emerald-300"
                      : "bg-white/80 border-slate-200/80"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-xs font-extrabold text-slate-900">
                      #{formatNumber(l.rank)}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">{l.name}</div>
                      <div className="text-[11px] text-slate-600">
                        {l.area} • {formatNumber(l.kg)} kg recycled
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-emerald-700">{l.score}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
