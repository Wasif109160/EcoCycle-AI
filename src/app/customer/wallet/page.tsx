"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Smartphone, Sparkles, CheckCircle2, Leaf, Wallet, AlertCircle } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { AnimatedNumber, GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { InteractiveAreaChart } from "@/components/charts/PremiumCharts";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

interface LedgerEntry {
  title: string;
  amount: string;
  time: string;
}

const DEFAULT_LEDGER: LedgerEntry[] = [
  { title: "Pickup #ECO-9419 (Old Laptop & Copper)", amount: "+৳1,450", time: "Yesterday • bKash (Sim)" },
  { title: "Dhaka Eco Champion Bonus", amount: "+৳350", time: "Nov 29 • EcoWallet" },
  { title: "Pickup #ECO-9388 (Cardboard & Paper)", amount: "+৳560", time: "Nov 28 • Nagad (Sim)" },
];

export default function EcoWalletPage() {
  const { t, formatNumber } = useLanguage();
  const [balance, setBalance] = useState(4150);
  const [rail, setRail] = useState<"bKash" | "Nagad" | "Rocket">("bKash");
  const [withdrawn, setWithdrawn] = useState(false);
  const [withdrawError, setWithdrawError] = useState<string | null>(null);
  const [ledger, setLedger] = useState<LedgerEntry[]>(DEFAULT_LEDGER);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isSupabaseConfigured()) {
      const supabase = createSupabaseBrowserClient();
      supabase
        ?.from("wallet_ledger")
        .select("id, amount_bdt, rail, status, created_at")
        .order("created_at", { ascending: false })
        .then(({ data }) => {
          if (data && data.length > 0) {
            const total = data.reduce((sum, row) => sum + Number(row.amount_bdt), 0);
            setBalance(Math.max(0, total));
            setLedger(
              data.map((row) => ({
                title: `${row.rail} (${row.status})`,
                amount: `${Number(row.amount_bdt) >= 0 ? "+" : "-"}৳${Math.abs(Number(row.amount_bdt))}`,
                time: new Date(row.created_at).toLocaleDateString(),
              }))
            );
          }
        });
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const earningsCurve = [
    { label: "Jun", value: 1250 },
    { label: "Jul", value: 1680 },
    { label: "Aug", value: 2140 },
    { label: "Sep", value: 2490 },
    { label: "Oct", value: 3280 },
    { label: "Nov", value: 4150 },
  ];

  const handleWithdraw = async () => {
    if (balance < 1000) {
      setWithdrawError("Insufficient demo balance for ৳1,000 withdrawal.");
      return;
    }
    setWithdrawError(null);

    try {
      const res = await fetch("/api/wallet/withdraw", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amountBdt: 1000, rail }),
      });
      if (!res.ok) {
        const err = await res.json();
        setWithdrawError(err?.error || "Simulated withdrawal failed.");
        return;
      }
      setWithdrawn(true);
      setBalance((b) => Math.max(0, b - 1000));
      setLedger((prev) => [
        { title: `${rail} Withdrawal (simulated)`, amount: "-৳1,000", time: "Just now" },
        ...prev,
      ]);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setWithdrawn(false), 3000);
    } catch {
      setWithdrawError("Network error while simulating withdrawal.");
    }
  };

  return (
    <AppShell title={t.customer.walletTitle} subtitle={t.customer.walletSub}>
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-5">
          <div className="relative rounded-3xl p-6 overflow-hidden border border-emerald-200 bg-gradient-to-br from-emerald-500 via-teal-500 to-sky-500 text-white shadow-[0_20px_50px_rgba(16,185,129,0.22)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-white">
                <Leaf className="w-4 h-4" /> EcoCycle Bangladesh Wallet
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-white/90 text-amber-900 text-[11px] font-bold">
                Simulated
              </span>
            </div>

            <div className="mt-7 flex items-end justify-between gap-3">
              <div>
                <div className="text-xs font-medium text-emerald-50">{t.customer.availableBalance}</div>
                <div className="text-4xl font-extrabold text-white mt-1">
                  <AnimatedNumber value={balance} prefix="৳" />
                </div>
              </div>
              <div className="w-20 bg-white rounded-2xl p-1.5 shadow-md shrink-0">
                <EcoImage name="phone-payment" sizes="80px" />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between text-xs text-emerald-50 font-mono">
              <span>+880 1711-••••89</span>
              <span>SIMULATED PAYOUT</span>
            </div>
          </div>

          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700">Select Payout Method (Simulated)</span>
              <span className="text-sky-700 font-semibold flex items-center gap-1">
                <Smartphone className="w-3.5 h-3.5" /> Prototype Rail
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(["bKash", "Nagad", "Rocket"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRail(r)}
                  className={`py-2.5 min-h-[44px] rounded-xl text-xs font-bold border cursor-pointer ${
                    rail === r
                      ? "bg-emerald-600 border-emerald-600 text-white shadow-xs"
                      : "bg-white/85 border-slate-200 text-slate-700 hover:bg-white"
                  }`}
                >
                  {r === "bKash" ? t.common.bKash : r === "Nagad" ? t.common.nagad : t.common.rocket}
                </button>
              ))}
            </div>

            {withdrawError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-medium text-rose-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{withdrawError}</span>
              </div>
            )}

            <GradientButton onClick={handleWithdraw} className="w-full" size="lg">
              {withdrawn ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> ৳{formatNumber(1000)} Simulated via {rail}!
                </>
              ) : (
                <>
                  <Wallet className="w-4 h-4" /> {t.customer.withdrawBtn} {rail}
                </>
              )}
            </GradientButton>
          </GlassCard>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Monthly Recycling Earnings (BDT)</h2>
                <p className="text-xs text-slate-600">Demo earnings curve</p>
              </div>
              <StatusBadge label={`+${formatNumber("26.5")}% MoM`} tone="emerald" />
            </div>
            <InteractiveAreaChart data={earningsCurve} unit=" BDT" />
          </GlassCard>

          <GlassCard className="space-y-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-emerald-600" /> Recent Simulated Settlements
            </h2>
            {ledger.map((tx, idx) => (
              <div
                key={`${tx.title}-${idx}`}
                className="p-3.5 rounded-2xl bg-white/85 border border-slate-200/80 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-semibold text-slate-900">{tx.title}</div>
                  <div className="text-slate-600 mt-0.5">{tx.time}</div>
                </div>
                <span className="font-extrabold text-emerald-700 flex items-center gap-1">
                  {tx.amount} <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            ))}
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
