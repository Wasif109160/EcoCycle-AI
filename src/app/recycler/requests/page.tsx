"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Inbox, Sparkles, ArrowRight } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { INCOMING_JOBS, type IncomingJob } from "@/data/mockData";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function IncomingQueuePage() {
  const [minPayout, setMinPayout] = useState(0);
  const [jobs, setJobs] = useState<IncomingJob[]>(INCOMING_JOBS);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = createSupabaseBrowserClient();
    supabase
      ?.from("pickups")
      .select("id, material, estimated_kg, payout_bdt, address, zone")
      .eq("status", "Pending")
      .then(({ data }) => {
        if (data && data.length > 0) {
          setJobs(
            data.map((row, idx) => ({
              id: String(row.id).slice(0, 8).toUpperCase(),
              customerName: `Customer (${row.zone})`,
              address: String(row.address),
              distanceKm: 1.5 + idx * 0.4,
              etaMin: 5 + idx * 2,
              materials: String(row.material).split(",").map((s) => s.trim()),
              estimatedKg: Number(row.estimated_kg),
              payoutBdt: Number(row.payout_bdt),
              surgeMultiplier: 1.2,
              purityScore: 98,
              expiresInSec: 45,
              coords: { x: 50, y: 45 },
            }))
          );
        }
      });
  }, []);

  const filtered = jobs.filter((j) => j.payoutBdt >= minPayout);

  return (
    <AppShell
      title="Incoming Pickup Queue"
      subtitle="High-yield Dhaka loads sorted by surge multiplier and route proximity"
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { label: "All Loads", val: 0 },
              { label: "৳700+ High Yield", val: 700 },
              { label: "৳1,500+ Office/Bulk", val: 1500 },
            ].map((f) => (
              <button
                key={f.label}
                type="button"
                onClick={() => setMinPayout(f.val)}
                className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold cursor-pointer ${
                  minPayout === f.val
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-white/85 border border-slate-200 text-slate-700 hover:bg-white"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
          <StatusBadge label="Auto-Match Enabled" tone="cyan" pulse />
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {filtered.map((job) => (
            <GlassCard key={job.id} className="flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs font-bold text-sky-700 flex items-center gap-1.5">
                    <Inbox className="w-3.5 h-3.5" /> {job.id}
                  </span>
                  <StatusBadge label={`${job.surgeMultiplier}x Surge`} tone="amber" />
                </div>
                <h2 className="text-base font-bold text-slate-900">{job.customerName}</h2>
                <p className="text-xs text-slate-600 mt-1">{job.address}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.materials.map((m) => (
                    <span
                      key={m}
                      className="px-2.5 py-0.5 rounded-lg bg-slate-100 text-[11px] font-medium text-slate-700"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between">
                <div>
                  <div className="text-xs text-slate-600">
                    {job.estimatedKg} kg • {job.purityScore}% score
                  </div>
                  <div className="text-xl font-extrabold text-emerald-700">
                    +৳{job.payoutBdt.toLocaleString()}
                  </div>
                </div>
                <Link href="/recycler/verify">
                  <GradientButton size="sm">
                    Accept <ArrowRight className="w-3.5 h-3.5" />
                  </GradientButton>
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>

        <GlassCard className="flex items-center gap-3 text-xs font-medium text-slate-700">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          AI Demand Prediction forecasts a 1.8x E-Waste surge in Gulshan &amp; Banani between 2:00 PM
          and 5:00 PM.
        </GlassCard>
      </div>
    </AppShell>
  );
}
