"use client";

import React from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import {
  PackagePlus,
  ScanLine,
  Leaf,
  DollarSign,
  Recycle,
  Star,
  ArrowUpRight,
  Clock,
  Navigation,
  Sparkles,
  Store,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AnimatedNumber, GlassCard, GradientButton, MapSkeleton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { CUSTOMER_PICKUPS } from "@/data/mockData";

const LiveUberMap = dynamic(
  () => import("@/components/maps/LiveUberMap").then((m) => m.LiveUberMap),
  { ssr: false, loading: () => <MapSkeleton className="h-full" /> }
);

export default function CustomerDashboardPage() {
  const { t, formatNumber } = useLanguage();

  return (
    <AppShell
      title={t.customer.commandTitle}
      subtitle={t.customer.commandSub}
      actions={
        <>
          <Link href="/marketplace">
            <GradientButton variant="secondary" size="sm">
              <Store className="w-4 h-4 text-emerald-600" />
              {t.customer.livePrices}
            </GradientButton>
          </Link>
          <Link href="/customer/scanner">
            <GradientButton variant="secondary" size="sm">
              <ScanLine className="w-4 h-4 text-sky-600" />
              {t.customer.aiCamera}
            </GradientButton>
          </Link>
          <Link href="/customer/request">
            <GradientButton size="sm">
              <PackagePlus className="w-4 h-4" />
              {t.customer.requestPickup}
            </GradientButton>
          </Link>
        </>
      }
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <GlassCard>
            <div className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span>{t.customer.todaysRecycling}</span>
              <Recycle className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={14.6} decimals={1} suffix=" kg" />
            </div>
            <div className="text-xs font-semibold text-emerald-700 mt-1">+{formatNumber(28)}% vs weekly avg</div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span>{t.customer.estEarnings}</span>
              <DollarSign className="w-4 h-4 text-amber-600" aria-hidden="true" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={4150} prefix="৳" />
            </div>
            <div className="text-xs font-semibold text-amber-700 mt-1">৳{formatNumber(482)} pending</div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span>{t.customer.carbonSaved}</span>
              <Leaf className="w-4 h-4 text-emerald-600" aria-hidden="true" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={211.5} decimals={1} suffix=" kg CO₂" />
            </div>
            <div className="text-xs font-medium text-slate-600 mt-1">≈ {formatNumber(10)} trees</div>
          </GlassCard>

          <GlassCard>
            <div className="flex items-center justify-between text-xs font-medium text-slate-600">
              <span>{t.customer.recycleScore}</span>
              <Sparkles className="w-4 h-4 text-sky-600" aria-hidden="true" />
            </div>
            <div className="text-2xl font-extrabold text-slate-900 mt-2">
              <AnimatedNumber value={98.4} decimals={1} suffix="%" />
            </div>
            <div className="text-xs font-semibold text-emerald-700 mt-1">Top {formatNumber(2)}% in Dhanmondi</div>
          </GlassCard>
        </div>

        <div className="grid lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-8 h-[420px] sm:h-[480px] lg:h-[540px]">
            <LiveUberMap mode="customer" />
          </div>

          <div className="lg:col-span-4 flex flex-col gap-4">
            <GlassCard className="space-y-4 relative overflow-visible">
              <div className="flex items-center justify-between">
                <StatusBadge label="Pickup #ECO-9482" tone="emerald" pulse />
                <span className="text-xs text-emerald-700 font-bold">ETA {formatNumber(4)} min</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 p-1 shrink-0 shadow-xs overflow-hidden">
                  <EcoImage name="recycler-person" sizes="56px" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-bold text-slate-900 truncate">Tanvir Ahmed</div>
                  <div className="text-xs text-slate-600 truncate">
                    Electric EcoVan • DHK-402
                  </div>
                </div>
                <div className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 shrink-0">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                  {formatNumber("4.96")}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white/80 border border-slate-200/80 flex items-center justify-between text-xs">
                <div>
                  <div className="text-slate-600">AI Estimated Load</div>
                  <div className="text-slate-900 font-bold mt-0.5">
                    {formatNumber("14.6")} kg PET &amp; Aluminum
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-slate-600">Est. Payout</div>
                  <div className="text-emerald-700 font-extrabold mt-0.5">+৳{formatNumber(482)}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <Link href="/customer/tracking" className="w-full">
                  <GradientButton className="w-full" size="sm">
                    <Navigation className="w-3.5 h-3.5" />
                    {t.customer.trackLive}
                  </GradientButton>
                </Link>
                <Link href="/emergency" className="w-full">
                  <GradientButton variant="secondary" className="w-full" size="sm">
                    <Clock className="w-3.5 h-3.5 text-amber-600" />
                    {t.customer.urgent45m}
                  </GradientButton>
                </Link>
              </div>
            </GlassCard>

            <GlassCard className="flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-sm font-bold text-slate-900">{t.customer.recentPickups}</h2>
                  <Link
                    href="/customer/history"
                    className="text-xs font-semibold text-emerald-700 hover:underline inline-flex items-center gap-1"
                  >
                    {t.customer.viewAll} <ArrowUpRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="space-y-2.5">
                  {CUSTOMER_PICKUPS.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-2xl bg-white/80 border border-slate-200/70 flex items-center justify-between"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 line-clamp-1">
                          {item.material}
                        </div>
                        <div className="text-[11px] text-slate-600 flex items-center gap-1.5 mt-0.5">
                          <Clock className="w-3 h-3 shrink-0" />
                          {item.date} • {formatNumber(item.weightKg)} kg
                        </div>
                      </div>
                      <div className="text-right shrink-0 ml-2">
                        <div className="text-xs font-extrabold text-emerald-700">
                          +৳{formatNumber(item.payoutBdt)}
                        </div>
                        <div className="text-[10px] font-medium text-slate-600">{item.status}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
