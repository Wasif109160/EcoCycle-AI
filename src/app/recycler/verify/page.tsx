"use client";

import React, { useState } from "react";
import { Scale, QrCode, CheckCircle2, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";

export default function CurbsideVerifyPage() {
  const [measuredKg, setMeasuredKg] = useState(14.6);
  const [released, setReleased] = useState(false);

  const payoutBdt = Math.round(measuredKg * 33);

  return (
    <AppShell
      title="Digital Weight & QR Verification"
      subtitle="Smart Scale Integration + QR scan to verify weight and trigger simulated bKash payout"
    >
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6">
          <GlassCard className="space-y-5">
            <div className="flex items-center justify-between">
              <StatusBadge label="Smart Scale Connected (BLE)" tone="emerald" pulse />
              <span className="text-xs font-mono font-semibold text-slate-600">Pickup #ECO-9482</span>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-center">
              <Scale className="w-8 h-8 text-emerald-600 mx-auto mb-2" />
              <div className="text-xs font-semibold text-slate-700">Digital Weight Verification</div>
              <div className="text-5xl font-extrabold text-slate-900 mt-1 tabular-nums">
                {measuredKg.toFixed(1)} <span className="text-xl text-emerald-700">kg</span>
              </div>
              <label htmlFor="ble-weight-slider" className="sr-only">
                Verified curbside weight in kg
              </label>
              <input
                id="ble-weight-slider"
                type="range"
                min={1}
                max={40}
                step={0.2}
                value={measuredKg}
                onChange={(e) => setMeasuredKg(Number(e.target.value))}
                className="w-full mt-5 accent-emerald-600 cursor-pointer"
              />
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-white/85 border border-slate-200">
              <div>
                <div className="text-xs text-slate-600">Simulated Customer Payout (bKash)</div>
                <div className="text-2xl font-extrabold text-emerald-700">৳{payoutBdt.toLocaleString()}</div>
              </div>
              <div className="text-right text-xs font-semibold text-sky-700 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> 98.4% Recycle Score
              </div>
            </div>

            <GradientButton
              size="lg"
              className="w-full"
              onClick={() => setReleased(true)}
            >
              {released ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> QR Verified &amp; Simulated Payout Recorded!
                </>
              ) : (
                <>
                  <QrCode className="w-4 h-4" /> Scan Customer QR &amp; Release ৳{payoutBdt}
                </>
              )}
            </GradientButton>
          </GlassCard>
        </div>

        <div className="lg:col-span-6">
          <GlassCard className="h-full flex flex-col justify-between space-y-4">
            <div>
              <h2 className="text-base font-bold text-slate-900">Smart Scale &amp; QR Receipt</h2>
              <p className="text-xs text-slate-600 mt-1">
                Bluetooth digital scale locks the exact weight and pairs with the customer&apos;s QR
                code so there is zero bargaining or manual weight errors.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 font-mono text-xs text-slate-800 space-y-1.5">
              <div>order_id: &quot;ECO-9482&quot;</div>
              <div>location: &quot;Dhanmondi 27, Dhaka&quot;</div>
              <div>smart_scale_kg: {measuredKg.toFixed(2)}</div>
              <div>recycle_score: &quot;98.4%&quot;</div>
              <div>co2_saved_kg: {(measuredKg * 2.38).toFixed(2)}</div>
              <div>bkash_payout_bdt: {payoutBdt}</div>
              <div>qr_status: &quot;{released ? "SIMULATED_PAID" : "READY_TO_SCAN"}&quot;</div>
            </div>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
