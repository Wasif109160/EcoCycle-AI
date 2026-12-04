"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Store, TrendingUp, TrendingDown, ArrowRight, Calendar } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { PRICES_LAST_UPDATED, SAMPLE_MARKET_RATES } from "@/config/prices";

export default function MarketplacePage() {
  const [cat, setCat] = useState("All");
  const categories = ["All", "Plastic", "Paper", "Metal", "Glass", "E-Waste"];
  const items = SAMPLE_MARKET_RATES.filter((m) => cat === "All" || m.category === cat);

  return (
    <AppShell
      title="Sample Market Rates (BDT/kg)"
      subtitle="Editable reference buying rates for Dhaka & Bangladesh recycling partners"
      actions={
        <Link href="/customer/request">
          <GradientButton size="sm">
            Book Pickup <ArrowRight className="w-3.5 h-3.5" />
          </GradientButton>
        </Link>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold cursor-pointer ${
                  cat === c
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-white/85 border border-slate-200 text-slate-700 hover:bg-white"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
          <StatusBadge
            label={`Sample rates • Last updated: ${PRICES_LAST_UPDATED}`}
            tone="cyan"
          />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
          {items.map((item) => (
            <GlassCard key={item.id} className="flex flex-col justify-between space-y-4 relative overflow-visible">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold">
                    {item.category}
                  </span>
                  <div className="w-16 h-16 -mt-7 -mr-2 bg-white rounded-2xl p-1.5 border border-slate-100 shadow-sm">
                    <EcoImage
                      name={
                        item.category === "Plastic"
                          ? "bottles"
                          : item.category === "E-Waste"
                          ? "ewaste"
                          : "cardboard"
                      }
                      sizes="64px"
                    />
                  </div>
                </div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-bold text-slate-900 text-sm">{item.material}</h3>
                  <span
                    className={`text-xs font-bold flex items-center gap-0.5 shrink-0 ${
                      item.changePct >= 0 ? "text-emerald-700" : "text-rose-600"
                    }`}
                  >
                    {item.changePct >= 0 ? (
                      <TrendingUp className="w-3.5 h-3.5" />
                    ) : (
                      <TrendingDown className="w-3.5 h-3.5" />
                    )}
                    {item.changePct >= 0 ? `+${item.changePct}%` : `${item.changePct}%`}
                  </span>
                </div>
                <div className="text-3xl font-extrabold text-emerald-700 mt-3">
                  ৳{item.priceBdt}
                  <span className="text-xs font-medium text-slate-600"> / {item.unit}</span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200/70 flex items-center justify-between text-xs">
                <span className="text-slate-600 font-medium flex items-center gap-1">
                  <Store className="w-3.5 h-3.5 text-emerald-600" /> Demand: {item.demand}
                </span>
                <Link href="/customer/request" className="text-emerald-700 font-bold hover:underline">
                  Book →
                </Link>
              </div>
            </GlassCard>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600">
          <Calendar className="w-3.5 h-3.5 text-emerald-600" />
          <span>Rates loaded from `src/config/prices.ts` (Last updated {PRICES_LAST_UPDATED}). Final payout confirmed via smart scale.</span>
        </div>
      </div>
    </AppShell>
  );
}
