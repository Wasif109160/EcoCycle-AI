"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Download, Search, Leaf, PackagePlus } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { CUSTOMER_PICKUPS, type PickupItem } from "@/data/mockData";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";

export default function PickupHistoryPage() {
  const { t, formatNumber } = useLanguage();
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [pickups, setPickups] = useState<PickupItem[]>(CUSTOMER_PICKUPS);

  useEffect(() => {
    if (!isSupabaseConfigured()) return;
    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;
    supabase
      .from("pickups")
      .select("id, material, estimated_kg, verified_kg, payout_bdt, status, address, created_at")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (data && data.length > 0) {
          setPickups(
            data.map((row) => ({
              id: String(row.id).slice(0, 8).toUpperCase(),
              material: String(row.material),
              category: "Plastic",
              weightKg: Number(row.verified_kg ?? row.estimated_kg ?? 0),
              payoutBdt: Number(row.payout_bdt ?? 0),
              carbonSavedKg: Number(((row.verified_kg ?? row.estimated_kg ?? 0) * 2.38).toFixed(1)),
              status: (row.status as PickupItem["status"]) || "Scheduled",
              date: new Date(row.created_at).toLocaleDateString(),
              recyclerName: "Assigned Partner",
              recyclerRating: 4.96,
              address: String(row.address),
              purityScore: 98,
            }))
          );
        }
      });
  }, []);

  const categories = ["All", "Plastic", "E-Waste", "Metal", "Paper", "Glass"];
  const filtered = pickups.filter(
    (p) =>
      (filter === "All" || p.category === filter) &&
      (p.material.toLowerCase().includes(search.toLowerCase()) ||
        p.id.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <AppShell
      title={t.customer.historyTitle}
      subtitle={t.customer.historySub}
      actions={
        <GradientButton variant="secondary" size="sm">
          <Download className="w-4 h-4 text-emerald-600" />
          Export Receipts
        </GradientButton>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row gap-3 justify-between">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3.5 py-2 min-h-[40px] rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                  filter === cat
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-white/85 border border-slate-200 text-slate-700 hover:bg-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              aria-label="Search pickup history"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search order ID or material..."
              className="w-full pl-9 pr-3 py-2.5 min-h-[42px] rounded-xl bg-white/90 border border-slate-200 text-xs text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <GlassCard className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-bold uppercase tracking-wider text-slate-600">
                  <th className="py-3.5 px-5">Order</th>
                  <th className="py-3.5 px-5">Material Stream</th>
                  <th className="py-3.5 px-5">Weight</th>
                  <th className="py-3.5 px-5">Score</th>
                  <th className="py-3.5 px-5">CO₂ Saved</th>
                  <th className="py-3.5 px-5">Payout</th>
                  <th className="py-3.5 px-5">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/60 text-sm">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 px-5 text-center">
                      <div className="w-28 mx-auto mb-3 bg-white rounded-2xl p-2 border border-slate-100 shadow-xs">
                        <EcoImage name="empty-state" sizes="112px" />
                      </div>
                      <p className="text-sm font-bold text-slate-900">{t.customer.noPickupsTitle}</p>
                      <p className="text-xs text-slate-600 mt-1 mb-4">
                        {t.customer.noPickupsDesc}
                      </p>
                      <Link href="/customer/request">
                        <GradientButton size="sm">
                          <PackagePlus className="w-3.5 h-3.5" />
                          {t.customer.bookFirst}
                        </GradientButton>
                      </Link>
                    </td>
                  </tr>
                ) : (
                  filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-emerald-50/40 transition-colors">
                      <td className="py-4 px-5 font-mono text-xs font-semibold text-emerald-700">{item.id}</td>
                      <td className="py-4 px-5">
                        <div className="font-semibold text-slate-900">{item.material}</div>
                        <div className="text-xs text-slate-600">
                          {item.date} • {item.recyclerName}
                        </div>
                      </td>
                      <td className="py-4 px-5 text-slate-800 font-medium">{formatNumber(item.weightKg)} kg</td>
                      <td className="py-4 px-5 text-sky-700 font-bold">{formatNumber(item.purityScore)}%</td>
                      <td className="py-4 px-5">
                        <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold text-xs">
                          <Leaf className="w-3.5 h-3.5" /> {formatNumber(item.carbonSavedKg)} kg
                        </span>
                      </td>
                      <td className="py-4 px-5 font-extrabold text-slate-900">+৳{formatNumber(item.payoutBdt)}</td>
                      <td className="py-4 px-5">
                        <StatusBadge
                          label={item.status}
                          tone={item.status === "Completed" ? "emerald" : "cyan"}
                          pulse={item.status === "En Route"}
                        />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </AppShell>
  );
}
