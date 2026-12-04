"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { Clock, Zap, CheckCircle2, Navigation } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, MapSkeleton, StatusBadge } from "@/components/ui/MotionPrimitives";

const LiveUberMap = dynamic(
  () => import("@/components/maps/LiveUberMap").then((m) => m.LiveUberMap),
  { ssr: false, loading: () => <MapSkeleton className="h-full" /> }
);

export default function EmergencyPickupPage() {
  const [dispatched, setDispatched] = useState(false);

  return (
    <AppShell
      title="Emergency Pickup (Within 45 Minutes)"
      subtitle="Urgent express dispatch for house shifting, events & bulk waste across Dhaka"
    >
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <GlassCard className="space-y-5 border-amber-300">
            <div className="flex items-center justify-between">
              <StatusBadge label="45-Minute Express SLA" tone="amber" pulse />
              <span className="text-xs text-emerald-700 font-bold">3 Vans Ready</span>
            </div>

            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 text-center">
              <Clock className="w-8 h-8 text-amber-600 mx-auto mb-2" />
              <div className="text-xs font-bold text-amber-800 uppercase tracking-wider">
                Guaranteed Arrival Window
              </div>
              <div className="text-4xl font-extrabold text-slate-900 mt-1">≤ 45 Mins</div>
              <div className="text-xs text-slate-700 mt-1">
                Priority routing in Dhanmondi, Gulshan, Banani, Uttara &amp; Mirpur
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-700">
              <div className="flex justify-between p-3 rounded-xl bg-white/85 border border-slate-200">
                <span>Pickup Location</span>
                <strong className="text-slate-900">Dhanmondi 27, Dhaka</strong>
              </div>
              <div className="flex justify-between p-3 rounded-xl bg-white/85 border border-slate-200">
                <span>Express Priority Fee</span>
                <strong className="text-emerald-700">৳0 (Free for 10kg+)</strong>
              </div>
            </div>

            {!dispatched ? (
              <GradientButton size="lg" className="w-full" onClick={() => setDispatched(true)}>
                <Zap className="w-4 h-4" />
                Dispatch Emergency Van Now
              </GradientButton>
            ) : (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-3">
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  Express Van #DHK-402 Dispatched! ETA: 14 mins
                </div>
                <Link href="/customer/tracking" className="block">
                  <GradientButton size="sm" className="w-full">
                    <Navigation className="w-3.5 h-3.5" />
                    Track on Live Map
                  </GradientButton>
                </Link>
              </div>
            )}
          </GlassCard>
        </div>

        <div className="lg:col-span-7 h-[420px] sm:h-[480px]">
          <LiveUberMap mode="tracking" />
        </div>
      </div>
    </AppShell>
  );
}
