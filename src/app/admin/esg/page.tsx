"use client";

import React, { useState } from "react";
import { ShieldCheck, FileCheck2, Leaf, Download, CheckCircle2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AnimatedNumber, GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";

export default function SustainabilityDashboardPage() {
  const [generated, setGenerated] = useState(false);

  return (
    <AppShell
      title="Sustainability Dashboard"
      subtitle="National carbon impact, landfill diversion & pilot green scorecards"
      actions={
        <GradientButton size="sm" onClick={() => setGenerated(true)}>
          {generated ? (
            <>
              <CheckCircle2 className="w-4 h-4" /> Impact Report Ready
            </>
          ) : (
            <>
              <Download className="w-4 h-4" /> Export Impact PDF
            </>
          )}
        </GradientButton>
      }
    >
      <div className="space-y-5">
        <div className="grid sm:grid-cols-3 gap-4">
          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex justify-between">
              <span>Target CO₂ Reduced</span>
              <Leaf className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={32400} suffix=" tons" />
            </div>
            <div className="text-xs font-semibold text-emerald-700 mt-1">64 Districts Goal</div>
          </GlassCard>

          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex justify-between">
              <span>Target Recovery Rate</span>
              <ShieldCheck className="w-4 h-4 text-sky-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">94.0%</div>
            <div className="text-xs font-semibold text-sky-700 mt-1">Clean PET, Metal &amp; E-Waste</div>
          </GlassCard>

          <GlassCard>
            <div className="text-xs font-medium text-slate-600 flex justify-between">
              <span>Projected Pickups</span>
              <FileCheck2 className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="text-3xl font-extrabold text-slate-900 mt-2">2.8M+</div>
            <div className="text-xs text-slate-600 mt-1">Smart Scale &amp; QR Verified</div>
          </GlassCard>
        </div>

        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Sample Pilot Society Scorecards</h2>
            <StatusBadge label="Demo Impact" tone="emerald" />
          </div>
          <div className="grid md:grid-cols-2 gap-3">
            {[
              { org: "Bashundhara Residential Society", stream: "PET, Paper & E-Waste", tons: "420 tons CO₂", badge: "Platinum" },
              { org: "Gulshan Corporate Tower", stream: "Office Paper & Aluminum", tons: "184 tons CO₂", badge: "Gold" },
              { org: "Dhanmondi Lake Apartments", stream: "Household Mixed Recyclables", tons: "312 tons CO₂", badge: "Platinum" },
              { org: "Proposed Campus Pilot", stream: "E-Waste & Plastic Bottles", tons: "148 tons CO₂", badge: "Target" },
            ].map((cert) => (
              <div
                key={cert.org}
                className="p-4 rounded-2xl bg-white/85 border border-slate-200/80 flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-slate-900 text-sm">{cert.org}</div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    {cert.stream} • <span className="text-sky-700 font-semibold">{cert.badge}</span>
                  </div>
                </div>
                <div className="text-sm font-extrabold text-emerald-700">{cert.tons}</div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}
