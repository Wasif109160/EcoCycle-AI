"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  Truck,
  DollarSign,
  Navigation,
  Check,
  X,
  Route,
  Sparkles,
  Power,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AnimatedNumber, GlassCard, GradientButton, MapSkeleton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { INCOMING_JOBS } from "@/data/mockData";

const LiveUberMap = dynamic(
  () => import("@/components/maps/LiveUberMap").then((m) => m.LiveUberMap),
  { ssr: false, loading: () => <MapSkeleton className="h-full" /> }
);

export default function RecyclerDashboardPage() {
  const [online, setOnline] = useState(true);
  const [jobs, setJobs] = useState(INCOMING_JOBS);
  const [acceptedCount, setAcceptedCount] = useState(9);

  const handleDecision = (id: string, accept: boolean) => {
    setJobs((prev) => prev.filter((j) => j.id !== id));
    if (accept) setAcceptedCount((c) => c + 1);
  };

  return (
    <AppShell
      title="Recycler Live Dispatch (Dhaka)"
      subtitle="Electric EcoVan #DHK-402 • Real-time AI job matching, navigation & BDT earnings"
      actions={
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setOnline((o) => !o)}
            className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-bold flex items-center gap-2 border cursor-pointer transition-all ${
              online
                ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                : "bg-slate-100 border-slate-300 text-slate-700"
            }`}
          >
            <Power className="w-3.5 h-3.5" />
            {online ? "Online • Accepting" : "Offline"}
          </button>
          <Link href="/recycler/routes">
            <GradientButton size="sm">
              <Route className="w-4 h-4" />
              AI Route Optimizer
            </GradientButton>
          </Link>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <GlassCard>
            <div className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span>Today&apos;s Income</span>
              <DollarSign className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={4850} prefix="৳" />
            </div>
            <div className="text-xs font-semibold text-emerald-700 mt-1">Includes ৳840 surge bonus</div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span>Completed Pickups</span>
              <Truck className="w-4 h-4 text-sky-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">{acceptedCount}</div>
            <div className="text-xs font-semibold text-sky-700 mt-1">184.5 kg collected in Dhaka</div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span>AI Route Efficiency</span>
              <Sparkles className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">96.4%</div>
            <div className="text-xs font-medium text-slate-600 mt-1">-31% empty distance</div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span>Electric Van Status</span>
              <Navigation className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">168 km</div>
            <div className="text-xs font-semibold text-emerald-700 mt-1">Battery Health: 94%</div>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          <div className="lg:col-span-7 h-[460px] sm:h-[500px]">
            <LiveUberMap mode="recycler" />
          </div>

          <div className="lg:col-span-5 space-y-4">
            <GlassCard className="flex items-center justify-between gap-3 py-3">
              <div className="w-14 bg-white rounded-2xl p-1 border border-slate-100 shrink-0">
                <EcoImage name="recycler-person" sizes="56px" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-bold text-emerald-700">Active Partner</div>
                <div className="text-sm font-extrabold text-slate-900 truncate">Tanvir Ahmed • DHK-402</div>
              </div>
              <div className="w-24 bg-white rounded-2xl p-1 border border-slate-100 shrink-0">
                <EcoImage name="electric-van" sizes="96px" />
              </div>
            </GlassCard>

            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-900">
                Incoming Dhaka Requests ({jobs.length})
              </h2>
              <StatusBadge label="1.4x Gulshan Surge" tone="amber" pulse />
            </div>

            {jobs.length === 0 ? (
              <GlassCard className="text-center py-10 space-y-3">
                <div className="w-24 mx-auto bg-white rounded-2xl p-2 border border-slate-100">
                  <EcoImage name="empty-state" sizes="96px" />
                </div>
                <p className="text-sm text-slate-900 font-bold">
                  All nearby requests processed!
                </p>
                <p className="text-xs text-slate-600">
                  AI Dispatch is scanning Dhanmondi, Banani &amp; Gulshan for new loads.
                </p>
              </GlassCard>
            ) : (
              jobs.map((job) => (
                <GlassCard key={job.id} className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{job.customerName}</span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
                          {job.surgeMultiplier}x Surge
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">{job.address}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-extrabold text-emerald-700">
                        +৳{job.payoutBdt.toLocaleString()}
                      </div>
                      <div className="text-[11px] font-medium text-slate-600">
                        {job.distanceKm} km • {job.etaMin} min
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {job.materials.map((m) => (
                      <span
                        key={m}
                        className="px-2.5 py-0.5 rounded-lg bg-slate-100 text-[11px] font-medium text-slate-700"
                      >
                        {m}
                      </span>
                    ))}
                    <span className="px-2.5 py-0.5 rounded-lg bg-sky-50 border border-sky-200 text-[11px] font-semibold text-sky-800">
                      {job.estimatedKg} kg • {job.purityScore}% Score
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 pt-1">
                    <GradientButton
                      variant="danger"
                      size="sm"
                      onClick={() => handleDecision(job.id, false)}
                    >
                      <X className="w-3.5 h-3.5" /> Reject
                    </GradientButton>
                    <GradientButton
                      size="sm"
                      onClick={() => handleDecision(job.id, true)}
                    >
                      <Check className="w-3.5 h-3.5" /> Accept Pickup
                    </GradientButton>
                  </div>
                </GlassCard>
              ))
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}
