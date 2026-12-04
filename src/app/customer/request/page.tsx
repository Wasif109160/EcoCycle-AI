"use client";

import React, { useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { MapPin, Clock, Sparkles, CheckCircle2, Truck, Navigation } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, MapSkeleton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

const LiveUberMap = dynamic(
  () => import("@/components/maps/LiveUberMap").then((m) => m.LiveUberMap),
  { ssr: false, loading: () => <MapSkeleton className="h-full" /> }
);

const MATERIALS = [
  { id: "pet", label: "PET Plastic", rate: 22 },
  { id: "alu", label: "Aluminum Cans", rate: 120 },
  { id: "ewaste", label: "E-Waste & Laptop", rate: 240 },
  { id: "occ", label: "Cardboard (OCC)", rate: 20 },
  { id: "glass", label: "Sorted Glass", rate: 15 },
];

export default function RequestPickupPage() {
  const { t, formatNumber } = useLanguage();
  const [selected, setSelected] = useState<string[]>(["pet", "alu"]);
  const [weight, setWeight] = useState(12);
  const [slot, setSlot] = useState("Express (15 mins)");
  const [booked, setBooked] = useState(false);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
    );
  };

  const avgRate =
    selected.reduce((sum, id) => sum + (MATERIALS.find((m) => m.id === id)?.rate || 20), 0) /
    selected.length;
  const estPayout = Math.round(weight * avgRate * 1.15);

  const handleDispatch = async () => {
    if (isSupabaseConfigured()) {
      const supabase = createSupabaseBrowserClient();
      if (supabase) {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          const materialLabel = selected
            .map((id) => MATERIALS.find((m) => m.id === id)?.label || id)
            .join(", ");
          await supabase.from("pickups").insert({
            customer_id: user.id,
            material: materialLabel,
            estimated_kg: weight,
            payout_bdt: estPayout,
            status: "Pending",
            address: "Road 27, Dhanmondi, Dhaka 1209",
            zone: "Dhanmondi 27, Dhaka",
          });
        }
      }
    }
    setBooked(true);
  };

  return (
    <AppShell title={t.customer.requestTitle} subtitle={t.customer.requestSub}>
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <GlassCard className="space-y-5 relative overflow-visible">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <label htmlFor="pickup-address" className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  {t.customer.pickupAddress}
                </label>
                <div id="pickup-address" className="mt-2 p-3 rounded-2xl bg-white/85 border border-slate-200 flex items-center gap-2.5 text-sm font-medium text-slate-900">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Road 27, Dhanmondi, Dhaka 1209</span>
                </div>
              </div>
              <div className="w-16 ml-3 hidden sm:block shrink-0">
                <EcoImage name="rickshaw" multiply sizes="64px" />
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {t.customer.materialStreams}
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {MATERIALS.map((m) => {
                  const active = selected.includes(m.id);
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => toggle(m.id)}
                      className={`px-3 py-2 min-h-[44px] rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                          : "bg-white/85 border-slate-200 text-slate-700 hover:bg-white"
                      }`}
                    >
                      {m.label} (৳{formatNumber(m.rate)}/kg)
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs mb-2">
                <label htmlFor="est-weight-range" className="font-bold uppercase tracking-wider text-slate-600">
                  {t.customer.estWeight}
                </label>
                <span className="text-emerald-700 font-extrabold">{formatNumber(weight)} kg</span>
              </div>
              <input
                id="est-weight-range"
                type="range"
                min={1}
                max={60}
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-slate-600">
                {t.customer.pickupWindow}
              </div>
              <div className="grid grid-cols-3 gap-2 mt-2">
                {["Express (15 mins)", "Today 4-6 PM", "Tomorrow AM"].map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setSlot(w)}
                    className={`p-2.5 min-h-[44px] rounded-xl text-xs font-semibold border text-center cursor-pointer ${
                      slot === w
                        ? "bg-sky-50 border-sky-400 text-sky-900"
                        : "bg-white/85 border-slate-200 text-slate-700"
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 mx-auto mb-1" />
                    {w}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50 to-sky-50 border border-emerald-200 flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-slate-700 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  1.15x Dhanmondi Bonus (Simulated)
                </div>
                <div className="text-2xl font-extrabold text-slate-900 mt-0.5">
                  +৳{formatNumber(estPayout.toLocaleString())}
                </div>
              </div>
              <StatusBadge label="bKash (Sim)" tone="emerald" />
            </div>

            {!booked ? (
              <GradientButton onClick={handleDispatch} className="w-full" size="lg">
                <Truck className="w-4 h-4" />
                {t.customer.dispatchBtn}
              </GradientButton>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 space-y-3"
              >
                <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                  Matched with Tanvir Ahmed ({formatNumber(4)} mins away)
                </div>
                <Link href="/customer/tracking" className="block">
                  <GradientButton className="w-full" size="sm">
                    <Navigation className="w-3.5 h-3.5" />
                    {t.customer.trackLive}
                  </GradientButton>
                </Link>
              </motion.div>
            )}
          </GlassCard>
        </div>

        <div className="lg:col-span-7 min-h-[420px] sm:min-h-[500px]">
          <LiveUberMap mode="customer" />
        </div>
      </div>
    </AppShell>
  );
}
