"use client";

import React from "react";
import Link from "next/link";
import { Check, Sparkles, ArrowLeft } from "lucide-react";
import { GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";

export default function PricingPage() {
  const tiers = [
    {
      name: "Household Free",
      price: "$0",
      period: "/mo",
      desc: "For individuals & eco-conscious homes.",
      features: ["Unlimited AI Waste Scans", "On-Demand EV Pickups", "Instant EcoWallet Payouts", "Carbon Impact Tracker"],
      cta: "Start Free",
      href: "/auth/register",
      highlight: false,
    },
    {
      name: "EcoPro+",
      price: "$14",
      period: "/mo",
      desc: "Priority dispatch & 1.20x payout boost.",
      features: ["+20% Payout Multiplier", "Zero-Wait Express Windows", "IoT Smart Bin Sync", "Tax-Ready Donation Receipts"],
      cta: "Upgrade to EcoPro+",
      href: "/customer",
      highlight: true,
    },
    {
      name: "Enterprise ESG",
      price: "$490",
      period: "/mo",
      desc: "For campuses, offices & Scope 3 compliance.",
      features: ["CSRD & SEC Scope 3 Ledger", "Dedicated EV Fleet SLAs", "Cryptographic Batch Proofs", "Custom API & Webhooks"],
      cta: "Open Admin ESG",
      href: "/admin/esg",
      highlight: false,
    },
  ];

  return (
    <div className="min-h-screen text-slate-900 px-4 sm:px-6 py-12 bg-grid-pattern">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-slate-600 hover:text-slate-900 font-medium">
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <StatusBadge label="Transparent Climate Pricing" tone="emerald" />
        </div>

        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Scale Your <span className="text-gradient-eco">Circular Impact</span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base">
            Start earning on every pickup for free, or power enterprise-wide Scope 3 zero-waste
            compliance.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((tier) => (
            <GlassCard
              key={tier.name}
              glow={tier.highlight ? "emerald" : "none"}
              className={`flex flex-col justify-between p-7 ${
                tier.highlight ? "border-emerald-300 ring-1 ring-emerald-200" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">{tier.name}</h3>
                  {tier.highlight && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Popular
                    </span>
                  )}
                </div>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-extrabold text-slate-900">{tier.price}</span>
                  <span className="text-sm text-slate-500">{tier.period}</span>
                </div>
                <p className="text-xs text-slate-600 mt-2">{tier.desc}</p>

                <ul className="mt-6 space-y-3">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Link href={tier.href} className="block mt-8">
                <GradientButton
                  variant={tier.highlight ? "primary" : "secondary"}
                  className="w-full"
                >
                  {tier.cta}
                </GradientButton>
              </Link>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
