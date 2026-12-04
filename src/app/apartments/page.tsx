"use client";

import React, { useState } from "react";
import { Building2, Calendar, CheckCircle2, Home } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";

export default function ApartmentManagementPage() {
  const [selectedDay, setSelectedDay] = useState("Tue • 10:00 AM");

  const flats = [
    { flat: "Flat 4A", resident: "Tariq Mahmud", kg: 18.4, earned: "৳620", status: "Ready" },
    { flat: "Flat 5B", resident: "Nusrat Karim", kg: 24.1, earned: "৳840", status: "Collected" },
    { flat: "Flat 6C", resident: "Sadia Islam", kg: 11.2, earned: "৳390", status: "Ready" },
    { flat: "Flat 7A", resident: "Imran Chowdhury", kg: 31.0, earned: "৳1,120", status: "Collected" },
  ];

  const scheduleDays = ["Sat • 10:00 AM", "Tue • 10:00 AM", "Thu • 4:00 PM"];

  return (
    <AppShell
      title="Apartment & Society Management"
      subtitle="Building-wide flat tracking, monthly EcoCycle subscription & automated pickup calendar"
    >
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 space-y-4">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-5 h-5 text-emerald-600" />
                <div>
                  <div className="font-bold text-slate-900">Greenview Heights</div>
                  <div className="text-xs text-slate-600">Dhanmondi 27 • 24 Flats Enrolled</div>
                </div>
              </div>
              <div className="w-20 rounded-2xl overflow-hidden border border-slate-100 shrink-0 shadow-xs">
                <EcoImage name="apartment" sizes="80px" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-2xl bg-white/85 border border-slate-200/80">
                <div className="text-xs text-slate-600">Monthly Subscription</div>
                <div className="text-lg font-extrabold text-slate-900 mt-0.5">৳2,500 / mo</div>
              </div>
              <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200">
                <div className="text-xs text-emerald-900">Society Cashback</div>
                <div className="text-lg font-extrabold text-emerald-700 mt-0.5">৳8,420 / mo</div>
              </div>
            </div>
          </GlassCard>

          <GlassCard className="space-y-3">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-sky-600" /> Society Pickup Calendar
            </h2>
            <div className="space-y-2">
              {scheduleDays.map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setSelectedDay(day)}
                  className={`w-full p-3 min-h-[44px] rounded-xl border flex items-center justify-between text-xs cursor-pointer ${
                    selectedDay === day
                      ? "bg-emerald-50 border-emerald-400 text-emerald-900 font-bold"
                      : "bg-white/85 border-slate-200 text-slate-700"
                  }`}
                >
                  <span>{day}</span>
                  <span>{selectedDay === day ? "Next Scheduled Van" : "Weekly Slot"}</span>
                </button>
              ))}
            </div>
            <GradientButton size="sm" className="w-full">
              <CheckCircle2 className="w-4 h-4" /> Confirmed: {selectedDay}
            </GradientButton>
          </GlassCard>
        </div>

        <div className="lg:col-span-7">
          <GlassCard className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Flat-Wise Recycling Ledger</h2>
              <span className="text-xs font-semibold text-emerald-700">This Month</span>
            </div>
            <div className="space-y-2.5">
              {flats.map((f) => (
                <div
                  key={f.flat}
                  className="p-4 rounded-2xl bg-white/85 border border-slate-200/80 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                      <Home className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900">
                        {f.flat} • {f.resident}
                      </div>
                      <div className="text-xs text-slate-600">{f.kg} kg recycled</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-extrabold text-emerald-700">{f.earned}</div>
                    <div className="text-[11px] font-medium text-slate-600">{f.status}</div>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </AppShell>
  );
}
