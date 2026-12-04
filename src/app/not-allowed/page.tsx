"use client";

import React from "react";
import Link from "next/link";
import { ShieldAlert, ArrowLeft } from "lucide-react";
import { GlassCard, GradientButton } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function NotAllowedPage() {
  const { lang } = useLanguage();
  const isBn = lang === "bn";

  return (
    <main className="min-h-screen text-slate-900 flex items-center justify-center px-4 bg-grid-pattern">
      <GlassCard glow="none" className="max-w-md w-full text-center p-8 space-y-5 border-rose-200">
        <div className="w-28 h-28 rounded-2xl bg-white border border-slate-200/80 p-2 mx-auto shadow-sm flex items-center justify-center">
          <EcoImage name="empty-state" sizes="112px" />
        </div>
        <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 mx-auto flex items-center justify-center">
          <ShieldAlert className="w-6 h-6 text-rose-600" />
        </div>
        <div className="text-xs font-mono uppercase tracking-widest text-rose-700 font-semibold">
          403 • {isBn ? "অনুমতি নেই" : "Not Allowed"}
        </div>
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
          {isBn
            ? "এই পোর্টালে প্রবেশের অনুমতি আপনার নেই।"
            : "You do not have permission to access this portal."}
        </h1>
        <p className="text-sm text-slate-600">
          {isBn
            ? "রিসাইক্লার বা অ্যাডমিন রোল কেবল সিস্টেম অ্যাডমিনিস্ট্রেটর দ্বারা নির্ধারিত হয়।"
            : "Recycler and Admin roles are assigned manually by an administrator."}
        </p>
        <Link href="/" className="inline-block pt-2">
          <GradientButton size="lg">
            <ArrowLeft className="w-4 h-4" />
            {isBn ? "হোমে ফিরে যান" : "Return Home"}
          </GradientButton>
        </Link>
      </GlassCard>
    </main>
  );
}
