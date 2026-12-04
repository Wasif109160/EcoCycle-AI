"use client";

import React, { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Star,
  Truck,
  Sparkles,
  BadgeCheck,
  GripHorizontal,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, MapSkeleton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { playSuccessChime, triggerHapticFeedback } from "@/lib/feedback";

const LiveUberMap = dynamic(
  () => import("@/components/maps/LiveUberMap").then((m) => m.LiveUberMap),
  { ssr: false, loading: () => <MapSkeleton className="h-full" /> }
);

export default function LiveTrackingPage() {
  const { t, formatNumber } = useLanguage();
  const [pingSent, setPingSent] = useState(false);
  const [bkashStep, setBkashStep] = useState<0 | 1 | 2 | 3>(0);
  const [sheetExpanded, setSheetExpanded] = useState(false);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((tm) => clearTimeout(tm));
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setBkashStep(0);
        setSheetExpanded(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const steps = [
    { label: "AI Camera Verified (98% Recycle Score)", time: "11:12 PM", done: true },
    { label: "Tanvir Ahmed Accepted Dispatch", time: "11:13 PM", done: true },
    { label: "Toyota HiAce EV En Route (Dhanmondi 27)", time: "Live", active: true },
    { label: "Digital Weight & QR Verification + Simulated bKash", time: "Est. 11:18 PM", done: bkashStep === 3 },
  ];

  const triggerBkashAnimation = () => {
    timersRef.current.forEach((tm) => clearTimeout(tm));
    timersRef.current = [];
    setBkashStep(1);
    timersRef.current.push(setTimeout(() => setBkashStep(2), 650));
    timersRef.current.push(
      setTimeout(() => {
        setBkashStep(3);
        playSuccessChime();
        triggerHapticFeedback();
      }, 1300)
    );
  };

  return (
    <AppShell
      title={t.customer.trackingTitle}
      subtitle={t.customer.trackingSub}
      actions={
        <GradientButton size="sm" onClick={triggerBkashAnimation}>
          <Sparkles className="w-4 h-4" />
          {t.customer.simulateBkash}
        </GradientButton>
      }
    >
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 relative h-[520px] sm:h-[580px] rounded-[24px] overflow-hidden">
          <LiveUberMap mode="tracking" className="h-full" />

          {/* Draggable + Keyboard-accessible Bottom Ride Sheet */}
          <motion.div
            drag="y"
            dragConstraints={{ top: -110, bottom: 0 }}
            dragElastic={0.12}
            animate={{ y: sheetExpanded ? -70 : 0 }}
            className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 z-30 glass-panel rounded-3xl p-4 sm:p-5 cursor-grab active:cursor-grabbing"
          >
            <div className="flex justify-center mb-2">
              <button
                type="button"
                aria-label="Toggle driver details card"
                onClick={() => setSheetExpanded((s) => !s)}
                className="p-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <GripHorizontal className="w-6 h-4" />
              </button>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 p-1 shrink-0 shadow-xs overflow-hidden">
                  <EcoImage name="recycler-person" sizes="56px" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-900 text-base">Tanvir Ahmed</span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-bold">
                      <BadgeCheck className="w-3 h-3 text-emerald-600" /> Verified Recycler
                    </span>
                  </div>
                  <div className="text-xs text-slate-700 mt-0.5">
                    Recycler Partner • Toyota HiAce EV •{" "}
                    <span className="text-amber-600 font-bold">★ {formatNumber("4.96")}</span> (
                    {formatNumber("2,143")} Pickups)
                  </div>
                  <div className="text-xs text-sky-700 font-semibold mt-0.5">
                    Arriving in {formatNumber(4)} min • {formatNumber("1.8")} km away
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <GradientButton
                  variant="secondary"
                  size="sm"
                  onClick={() => setPingSent(true)}
                >
                  <MessageSquare className="w-3.5 h-3.5 text-sky-600" />
                  {pingSent ? "Sent!" : "Chat"}
                </GradientButton>
                <GradientButton size="sm">
                  <Phone className="w-3.5 h-3.5" />
                  Call
                </GradientButton>
              </div>
            </div>
          </motion.div>

          {/* Animated Simulated bKash Payment Popup */}
          <AnimatePresence>
            {bkashStep > 0 && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label="Simulated bKash payout confirmation"
                initial={{ opacity: 0, scale: 0.92, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.92 }}
                className="absolute inset-0 z-40 bg-slate-900/35 backdrop-blur-sm flex items-center justify-center p-4"
              >
                <div className="glass-panel rounded-3xl p-6 max-w-sm w-full text-center space-y-4">
                  <div className="w-24 mx-auto bg-white rounded-2xl p-2 border border-slate-100">
                    <EcoImage name="phone-payment" sizes="96px" />
                  </div>

                  {bkashStep === 1 && (
                    <div>
                      <div className="text-lg font-bold text-slate-900">Pickup Complete</div>
                      <p className="text-xs text-slate-600 mt-1">
                        AI &amp; Smart Scale verifying exact weight...
                      </p>
                    </div>
                  )}

                  {bkashStep === 2 && (
                    <div>
                      <div className="text-lg font-bold text-sky-700">AI Weight Verified</div>
                      <p className="text-xs text-slate-600 mt-1">
                        0.84 kg PET Plastic • Simulating ৳18.40 bKash credit...
                      </p>
                    </div>
                  )}

                  {bkashStep === 3 && (
                    <div className="space-y-2">
                      <StatusBadge label="bKash Simulated Receipt" tone="emerald" pulse />
                      <div className="text-3xl font-extrabold text-emerald-700">
                        +৳{formatNumber("18.40")}
                      </div>
                      <div className="text-sm font-bold text-slate-900">
                        ✔ Pickup Completed (Simulated Payout)
                      </div>
                      <p className="text-xs text-slate-600">
                        Demo credit to +880 1711-••••89 via bKash
                      </p>
                      <GradientButton
                        size="sm"
                        className="w-full mt-2"
                        onClick={() => setBkashStep(0)}
                      >
                        Done
                      </GradientButton>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <GlassCard className="space-y-3">
            <div className="flex items-center justify-between">
              <StatusBadge label={`Arriving in ${formatNumber(4)} min`} tone="emerald" pulse />
              <span className="text-xs font-semibold text-slate-600">PIN: {formatNumber(4829)}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-700 pt-1">
              <span>{formatNumber("2,143")} Pickups Completed</span>
              <span className="text-amber-700 font-bold flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {formatNumber("4.96")}
              </span>
            </div>
          </GlassCard>

          <GlassCard className="space-y-4">
            <h2 className="text-sm font-bold text-slate-900">Live Pickup Timeline</h2>
            <div className="space-y-4">
              {steps.map((s) => (
                <div key={s.label} className="flex items-start gap-3">
                  <div className="mt-0.5">
                    {s.done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : s.active ? (
                      <Truck className="w-4 h-4 text-sky-600 animate-pulse" />
                    ) : (
                      <div className="w-4 h-4 rounded-full border border-slate-300" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div
                      className={`text-xs font-semibold ${
                        s.active ? "text-sky-700" : s.done ? "text-slate-900" : "text-slate-500"
                      }`}
                    >
                      {s.label}
                    </div>
                    <div className="text-[11px] text-slate-600 mt-0.5">{s.time}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-3 border-t border-slate-200/70 flex items-center gap-2 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              QR &amp; Smart Scale receipt sent to EcoWallet (Simulated)
            </div>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
