"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Camera,
  Sparkles,
  CheckCircle2,
  PackagePlus,
  ShieldCheck,
  Leaf,
  RefreshCw,
  Video,
  VideoOff,
  Upload,
  AlertCircle,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { AI_SCAN_PRESETS } from "@/data/mockData";
import type { ScanApiResponse } from "@/lib/scanSchema";

export default function AIScannerPage() {
  const { t, formatNumber } = useLanguage();
  const [selectedId, setSelectedId] = useState(AI_SCAN_PRESETS[0].id);
  const [scanning, setScanning] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [liveResult, setLiveResult] = useState<ScanApiResponse | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activePreset = AI_SCAN_PRESETS.find((p) => p.id === selectedId) || AI_SCAN_PRESETS[0];

  const shownMaterial = liveResult ? liveResult.material : activePreset.detectedName;
  const shownConfidence = liveResult ? liveResult.confidence : activePreset.confidence;
  const shownKg = liveResult ? liveResult.estimatedKg : activePreset.estimatedKg;
  const shownRate = liveResult ? liveResult.pricePerKgBdt : activePreset.pricePerKgBdt;
  const shownEarnings = liveResult ? liveResult.expectedEarningsBdt : activePreset.expectedEarningsBdt;
  const shownContam = liveResult ? liveResult.contamination : activePreset.contamination;
  const shownCarbon = liveResult ? liveResult.carbonSavedKg : activePreset.estimatedKg * activePreset.carbonFactor;
  const isSimulation = !liveResult || liveResult.mode === "simulation";

  const triggerPresetScan = (id: string) => {
    setLiveResult(null);
    setApiError(null);
    setSelectedId(id);
    setScanning(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setScanning(false), 850);
  };

  const toggleLiveCamera = async () => {
    if (cameraActive) {
      streamRef.current?.getTracks().forEach((tr) => tr.stop());
      streamRef.current = null;
      setCameraActive(false);
      setCameraError(null);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      setCameraActive(true);
      setCameraError(null);
    } catch {
      setCameraError("Camera permission denied or unavailable — using Simulation mode.");
      setCameraActive(false);
    }
  };

  const analyzeImagePayload = async (body: FormData | string, isFormData: boolean) => {
    setScanning(true);
    setApiError(null);
    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: isFormData ? undefined : { "Content-Type": "application/json" },
        body,
      });
      const data = await res.json();
      if (!res.ok) {
        setApiError(data?.error || "Scan failed. Please try another photo.");
      } else {
        setLiveResult(data as ScanApiResponse);
      }
    } catch {
      setApiError("Network error while analyzing photo. Using simulation preset.");
    } finally {
      setScanning(false);
    }
  };

  const handleCaptureFrame = async () => {
    if (!cameraActive || !videoRef.current) {
      setCameraError("Open Live Camera first, or use Upload Photo below.");
      return;
    }
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth || 640;
    canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
    await analyzeImagePayload(
      JSON.stringify({ imageBase64: dataUrl, mimeType: "image/jpeg" }),
      false
    );
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const form = new FormData();
    form.append("file", file);
    await analyzeImagePayload(form, true);
    e.target.value = "";
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      streamRef.current?.getTracks().forEach((tr) => tr.stop());
    };
  }, []);

  return (
    <AppShell
      title={t.customer.scannerTitle}
      subtitle={t.customer.scannerSub}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <GradientButton variant="secondary" size="sm" onClick={toggleLiveCamera}>
            {cameraActive ? <VideoOff className="w-4 h-4 text-rose-600" /> : <Video className="w-4 h-4 text-emerald-600" />}
            {cameraActive ? "Stop Camera" : "Open Live Camera"}
          </GradientButton>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileUpload}
            className="hidden"
            aria-label="Upload waste photo"
          />
          <GradientButton variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
            <Upload className="w-4 h-4 text-sky-600" />
            {t.customer.uploadPhoto}
          </GradientButton>
          <Link href="/customer/request" className="hidden sm:inline-block">
            <GradientButton size="sm">
              <PackagePlus className="w-4 h-4" />
              {t.customer.pickupNow} (৳{formatNumber(shownEarnings.toFixed(2))})
            </GradientButton>
          </Link>
        </div>
      }
    >
      <div className="grid lg:grid-cols-12 gap-6 pb-20 sm:pb-0">
        <div className="lg:col-span-7 space-y-4">
          <GlassCard className="p-0 overflow-hidden">
            <div className="relative min-h-[430px] bg-gradient-to-br from-emerald-50 via-sky-50 to-white p-4 sm:p-6 flex flex-col justify-between gap-4 overflow-hidden">
              {cameraActive && (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
              )}

              {/* Soft Emerald Corner Brackets */}
              <div className="pointer-events-none absolute inset-4 border-2 border-dashed border-emerald-400/50 rounded-2xl" aria-hidden="true" />

              <motion.div
                animate={{ top: ["10%", "86%", "10%"] }}
                transition={{ repeat: Infinity, duration: scanning ? 0.9 : 3.2, ease: "easeInOut" }}
                className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent z-20"
              />

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge
                    label={
                      scanning
                        ? "Analyzing image..."
                        : `${shownMaterial} (${formatNumber(shownConfidence)}%)`
                    }
                    tone={scanning ? "cyan" : "emerald"}
                    pulse
                  />
                  {isSimulation && (
                    <StatusBadge label={t.customer.simulationLabel} tone="amber" />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {cameraActive && (
                    <GradientButton size="sm" onClick={handleCaptureFrame} disabled={scanning}>
                      <Camera className="w-3.5 h-3.5" />
                      {t.customer.captureAnalyze}
                    </GradientButton>
                  )}
                  <button
                    type="button"
                    aria-label="Re-scan preset"
                    onClick={() => triggerPresetScan(selectedId)}
                    className="px-3 py-2 min-h-[40px] rounded-xl bg-white/90 hover:bg-white border border-slate-200 text-xs font-semibold text-slate-800 flex items-center gap-1.5 cursor-pointer shadow-xs"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${scanning ? "animate-spin" : ""}`} />
                    Scan
                  </button>
                </div>
              </div>

              {(cameraError || apiError) && (
                <div className="relative z-10 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-medium text-amber-900 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>{apiError || cameraError}</span>
                </div>
              )}

              <div className="relative z-10 my-auto flex flex-col sm:flex-row items-center justify-center gap-4">
                {!cameraActive && (
                  <div className="w-32 shrink-0 bg-white rounded-2xl p-2 border border-slate-100 shadow-sm">
                    <EcoImage name="scanner-frame" sizes="128px" />
                  </div>
                )}
                <motion.div
                  key={`${shownMaterial}-${shownKg}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="w-full max-w-sm p-5 rounded-3xl border-2 border-emerald-500/70 bg-white/95 backdrop-blur-md shadow-xl space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold">
                      {shownMaterial}
                    </span>
                    <span className="text-xs font-bold text-sky-700">
                      Recycle Score: {formatNumber(shownConfidence)}%
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <div className="text-[11px] font-medium text-slate-600">Sample Rate</div>
                      <div className="text-lg font-extrabold text-slate-900">
                        {formatNumber(shownRate)} BDT/kg
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] font-medium text-slate-600">Estimated Weight</div>
                      <div className="text-lg font-extrabold text-slate-900">
                        ≈ {formatNumber(shownKg)} kg
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-200 flex items-center justify-between">
                    <span className="text-xs font-medium text-slate-700">Expected Earnings</span>
                    <span className="text-xl font-extrabold text-emerald-700">
                      {formatNumber(shownEarnings.toFixed(2))} BDT
                    </span>
                  </div>
                </motion.div>
              </div>

              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200/70">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <Camera className="w-4 h-4 text-emerald-600" />
                  <span>Presets (for instant demo):</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {AI_SCAN_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => triggerPresetScan(preset.id)}
                      className={`px-3 py-2 min-h-[40px] rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        selectedId === preset.id && !liveResult
                          ? "bg-emerald-600 text-white shadow-sm"
                          : "bg-white/90 border border-slate-200 text-slate-700 hover:bg-white"
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        <div className="lg:col-span-5 space-y-4">
          <GlassCard className="space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-medium text-slate-600">Expected Earnings</div>
                <div className="text-3xl font-extrabold text-slate-900 mt-1">
                  {formatNumber(shownEarnings.toFixed(2))}{" "}
                  <span className="text-lg text-emerald-700">BDT</span>
                </div>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-emerald-600" />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-2xl bg-white/80 border border-slate-200/80">
                <div className="text-[11px] text-slate-600">Est. Weight</div>
                <div className="text-sm font-bold text-slate-900 mt-0.5">
                  ≈ {formatNumber(shownKg)} kg
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-white/80 border border-slate-200/80">
                <div className="text-[11px] text-slate-600">Contamination</div>
                <div className="text-sm font-bold text-emerald-700 mt-0.5">
                  {formatNumber(shownContam)}%
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-white/80 border border-slate-200/80">
                <div className="text-[11px] text-slate-600">CO₂e Saved</div>
                <div className="text-sm font-bold text-sky-700 mt-0.5">
                  {formatNumber(shownCarbon.toFixed(2))} kg
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs font-medium text-emerald-900">
              <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{t.customer.estimateNote}</span>
            </div>

            <Link href="/customer/request" className="block">
              <GradientButton className="w-full" size="lg">
                <CheckCircle2 className="w-4 h-4" />
                {t.customer.pickupNow}
              </GradientButton>
            </Link>
          </GlassCard>

          <GlassCard className="flex items-center gap-3 text-xs text-slate-700">
            <Leaf className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>
              Upload any JPEG/PNG/WebP photo or capture from your camera — price is always
              calculated server-side from <code className="text-emerald-700 font-semibold">src/config/prices.ts</code>.
            </span>
          </GlassCard>
        </div>
      </div>

      {/* Sticky Mobile Bottom CTA */}
      <div className="sm:hidden fixed bottom-16 left-0 right-0 z-20 p-3 bg-white/90 backdrop-blur-md border-t border-slate-200">
        <Link href="/customer/request" className="block">
          <GradientButton className="w-full" size="md">
            <PackagePlus className="w-4 h-4" />
            {t.customer.pickupNow} (৳{formatNumber(shownEarnings.toFixed(2))})
          </GradientButton>
        </Link>
      </div>
    </AppShell>
  );
}
