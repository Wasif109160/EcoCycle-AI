"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Trash2, Sparkles, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, MapSkeleton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { SMART_BINS } from "@/data/mockData";

const LiveUberMap = dynamic(
  () => import("@/components/maps/LiveUberMap").then((m) => m.LiveUberMap),
  { ssr: false, loading: () => <MapSkeleton className="h-full" /> }
);

export default function SmartHubsPage() {
  return (
    <AppShell
      title="Street Smart Bins & Dhaka Drop-off Hubs"
      subtitle="AI predicts bin fill levels in real time and recommends instant recycler dispatch"
      actions={
        <Link href="/recycler">
          <GradientButton size="sm">
            Dispatch Van <ArrowRight className="w-3.5 h-3.5" />
          </GradientButton>
        </Link>
      }
    >
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 h-[480px]">
          <LiveUberMap mode="hubs" />
        </div>
        <div className="lg:col-span-5 space-y-4">
          <GlassCard glow="cyan" className="flex items-center gap-4 py-3">
            <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200/80 p-1.5 shadow-sm shrink-0 flex items-center justify-center">
              <EcoImage name="smart-bin" sizes="64px" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">IoT Smart Bin Network</div>
              <div className="text-xs text-slate-600">
                Real-time fill sensors trigger pickup alerts at 85%+ capacity.
              </div>
            </div>
          </GlassCard>
          {SMART_BINS.map((bin) => (
            <GlassCard
              key={bin.id}
              glow={bin.fillPct >= 85 ? "emerald" : "none"}
              className="space-y-3"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold text-slate-900 flex items-center gap-2 text-sm">
                    <Trash2 className="w-4 h-4 text-emerald-600" />
                    {bin.location}
                  </div>
                  <div className="text-xs text-slate-500 mt-0.5">
                    {bin.id} • {bin.material}
                  </div>
                </div>
                <StatusBadge
                  label={bin.status}
                  tone={bin.fillPct >= 85 ? "amber" : "emerald"}
                  pulse={bin.fillPct >= 85}
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-600 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-teal-600" /> AI Predicts
                  </span>
                  <span className="text-emerald-700 font-bold">{bin.fillPct}% Full</span>
                </div>
                <div className="h-2 rounded-full bg-slate-200/80 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      bin.fillPct >= 85
                        ? "bg-gradient-to-r from-amber-500 to-rose-500"
                        : "bg-gradient-to-r from-emerald-500 to-teal-500"
                    }`}
                    style={{ width: `${bin.fillPct}%` }}
                  />
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
