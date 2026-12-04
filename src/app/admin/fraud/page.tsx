"use client";

import React, { useState } from "react";
import { ShieldAlert, CheckCircle2, Ban, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { FRAUD_ALERTS } from "@/data/mockData";

export default function FraudDetectionPage() {
  const [alerts, setAlerts] = useState(FRAUD_ALERTS);

  const updateStatus = (id: string, status: "Blocked" | "Cleared") => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
  };

  return (
    <AppShell
      title="AI Fraud & Anomaly Defense"
      subtitle="Real-time protection against image spoofing, weight manipulation & GPS drift"
    >
      <div className="space-y-5">
        <div className="grid sm:grid-cols-3 gap-4">
          <GlassCard>
            <div className="text-xs font-medium text-slate-600">Fraud Prevented (Demo 30d)</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">৳4,28,900</div>
            <div className="text-xs font-semibold text-emerald-700 mt-1">99.6% precision rate</div>
          </GlassCard>
          <GlassCard>
            <div className="text-xs font-medium text-slate-600">Avg Detection Latency</div>
            <div className="text-2xl font-extrabold text-slate-900 mt-1">180 ms</div>
            <div className="text-xs font-semibold text-sky-700 mt-1">Before simulated payout</div>
          </GlassCard>
          <GlassCard>
            <div className="text-xs font-medium text-slate-600">Open Investigations</div>
            <div className="text-2xl font-extrabold text-amber-700 mt-1">
              {alerts.filter((a) => a.status === "Open").length}
            </div>
            <div className="text-xs text-slate-600 mt-1">Auto-quarantined</div>
          </GlassCard>
        </div>

        <div className="space-y-3">
          {alerts.map((alert) => (
            <GlassCard key={alert.id} className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
                  <ShieldAlert className="w-5 h-5 text-rose-600" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-slate-600">{alert.id}</span>
                    <span className="font-bold text-slate-900 text-sm">{alert.type}</span>
                    <StatusBadge
                      label={alert.severity}
                      tone={alert.severity === "Critical" ? "rose" : "amber"}
                    />
                    <StatusBadge
                      label={alert.status}
                      tone={
                        alert.status === "Blocked"
                          ? "rose"
                          : alert.status === "Cleared"
                          ? "emerald"
                          : "cyan"
                      }
                    />
                  </div>
                  <div className="text-xs text-slate-600 mt-1">
                    Account: <strong className="text-slate-900">{alert.account}</strong> •{" "}
                    {alert.location} • AI Confidence:{" "}
                    <strong className="text-emerald-700">{alert.confidence}%</strong> • At Risk:{" "}
                    <strong className="text-slate-900">৳{alert.amountAtRiskBdt.toLocaleString()}</strong>
                  </div>
                </div>
              </div>

              {alert.status === "Open" ? (
                <div className="flex items-center gap-2 shrink-0">
                  <GradientButton
                    variant="danger"
                    size="sm"
                    onClick={() => updateStatus(alert.id, "Blocked")}
                  >
                    <Ban className="w-3.5 h-3.5" /> Block
                  </GradientButton>
                  <GradientButton
                    variant="secondary"
                    size="sm"
                    onClick={() => updateStatus(alert.id, "Cleared")}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Clear
                  </GradientButton>
                </div>
              ) : (
                <div className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" /> Resolved ({alert.timestamp})
                </div>
              )}
            </GlassCard>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
