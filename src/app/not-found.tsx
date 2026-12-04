"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { GlassCard, GradientButton } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen text-slate-900 flex items-center justify-center px-4 bg-grid-pattern">
      <GlassCard glow="emerald" className="max-w-md w-full text-center p-8 space-y-5">
        <div className="w-32 h-32 rounded-2xl bg-white border border-slate-200/80 p-2 mx-auto shadow-sm flex items-center justify-center">
          <EcoImage name="empty-state" sizes="128px" />
        </div>
        <div className="text-xs font-mono uppercase tracking-widest text-emerald-700 font-semibold">
          404 • Route Not Found
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Looks like this route got recycled.
        </h1>
        <p className="text-sm text-slate-600">
          We diverted it cleanly, but you can jump right back to the EcoCycle AI platform.
        </p>
        <Link href="/" className="inline-block pt-2">
          <GradientButton size="lg">
            <ArrowLeft className="w-4 h-4" />
            Return Home
          </GradientButton>
        </Link>
      </GlassCard>
    </div>
  );
}
