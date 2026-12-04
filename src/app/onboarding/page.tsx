"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Leaf, MapPin, Recycle, Wallet, ArrowRight, CheckCircle2 } from "lucide-react";
import { GlassCard, GradientButton } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function OnboardingPage() {
  const { t, formatNumber } = useLanguage();
  const [step, setStep] = useState(1);
  const [zone, setZone] = useState("Dhanmondi 27, Dhaka");
  const [payout, setPayout] = useState("bKash Instant (Simulated)");

  return (
    <main className="min-h-screen text-slate-900 flex items-center justify-center px-4 py-12 bg-grid-pattern">
      <div className="w-full max-w-xl space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-slate-900 font-bold">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-sm">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            {t.common.appName}
          </Link>
          <span className="text-xs text-slate-600 font-medium">
            {t.auth.onboardingStep} {formatNumber(step)} / {formatNumber(3)}
          </span>
        </div>

        <GlassCard glow="emerald" className="p-6 sm:p-7 space-y-6">
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full ${
                  i <= step ? "bg-emerald-600" : "bg-slate-200"
                }`}
              />
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-4">
              <MapPin className="w-8 h-8 text-emerald-600" />
              <h1 className="text-2xl font-bold text-slate-900">{t.auth.selectZone}</h1>
              <p className="text-sm text-slate-600">
                Match with nearby verified Dhaka recyclers and view sample rates.
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {["Dhanmondi 27, Dhaka", "Gulshan 2, Dhaka", "Mirpur 10, Dhaka", "Uttara Sec 7, Dhaka"].map(
                  (z) => (
                    <button
                      key={z}
                      type="button"
                      onClick={() => setZone(z)}
                      className={`p-3 min-h-[44px] rounded-xl text-xs font-medium border text-left cursor-pointer transition-colors ${
                        zone === z
                          ? "bg-emerald-50 border-emerald-300 text-emerald-800 shadow-sm"
                          : "bg-white/80 border-slate-200/80 text-slate-700 hover:bg-white"
                      }`}
                    >
                      {z}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <Recycle className="w-8 h-8 text-teal-600" />
              <h1 className="text-2xl font-bold text-slate-900">{t.auth.wasteProfile}</h1>
              <p className="text-sm text-slate-600">
                Calibrates AI Camera detection and estimated monthly carbon yield.
              </p>
              <div className="space-y-2.5">
                {["Household Mix (PET, Cans, Paper)", "Tech & E-Waste Heavy", "Apartment / Society Bulk"].map(
                  (p) => (
                    <div
                      key={p}
                      className="p-3.5 rounded-xl bg-white/80 border border-emerald-200 flex items-center justify-between text-sm text-slate-900 font-medium"
                    >
                      <span>{p}</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <Wallet className="w-8 h-8 text-emerald-600" />
              <h1 className="text-2xl font-bold text-slate-900">{t.auth.payoutRail}</h1>
              <p className="text-sm text-slate-600">
                Prototype payout simulation — real gateway integration planned for Phase 5.
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {["bKash Instant (Simulated)", "Nagad (Simulated)", "Rocket (Simulated)", "EcoWallet Credit"].map(
                  (m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPayout(m)}
                      className={`p-3 min-h-[44px] rounded-xl text-xs font-medium border text-left cursor-pointer transition-colors ${
                        payout === m
                          ? "bg-teal-50 border-teal-300 text-teal-800 shadow-sm"
                          : "bg-white/80 border-slate-200/80 text-slate-700 hover:bg-white"
                      }`}
                    >
                      {m}
                    </button>
                  )
                )}
              </div>
            </div>
          )}

          <div className="flex justify-between pt-2">
            <GradientButton
              variant="ghost"
              size="sm"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
            >
              {t.common.back}
            </GradientButton>
            {step < 3 ? (
              <GradientButton onClick={() => setStep((s) => s + 1)}>
                {t.common.continueSetup} <ArrowRight className="w-4 h-4" />
              </GradientButton>
            ) : (
              <Link href="/customer">
                <GradientButton>
                  {t.auth.enterCustomerApp} <ArrowRight className="w-4 h-4" />
                </GradientButton>
              </Link>
            )}
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
