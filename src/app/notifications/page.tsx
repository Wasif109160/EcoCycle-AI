"use client";

import React, { useState } from "react";
import { Bell, CheckCheck, Trash2 } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { NOTIFICATIONS } from "@/data/mockData";

export default function NotificationsPage() {
  const [items, setItems] = useState(NOTIFICATIONS);

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  return (
    <AppShell
      title="Notification Center"
      subtitle="Real-time pickup dispatches, simulated bKash alerts & smart bin notifications"
      actions={
        <div className="flex items-center gap-2">
          <GradientButton variant="secondary" size="sm" onClick={markAllRead}>
            <CheckCheck className="w-4 h-4 text-emerald-600" />
            Mark All Read
          </GradientButton>
          {items.length > 0 && (
            <GradientButton variant="ghost" size="sm" onClick={() => setItems([])}>
              <Trash2 className="w-4 h-4 text-slate-600" />
              Clear All
            </GradientButton>
          )}
        </div>
      }
    >
      <div className="max-w-3xl space-y-3">
        {items.length === 0 ? (
          <GlassCard className="text-center py-12 space-y-3">
            <div className="w-28 h-28 rounded-2xl bg-white border border-slate-200/80 p-2 mx-auto shadow-sm flex items-center justify-center">
              <EcoImage name="empty-state" sizes="112px" />
            </div>
            <div className="text-base font-semibold text-slate-900">No notifications yet.</div>
            <p className="text-xs text-slate-600">
              Pickup updates, smart bin alerts, and payout receipts will appear here.
            </p>
            <GradientButton size="sm" variant="secondary" onClick={() => setItems(NOTIFICATIONS)}>
              Restore Demo Notifications
            </GradientButton>
          </GlassCard>
        ) : (
          items.map((n) => (
            <GlassCard
              key={n.id}
              glow={n.unread ? "emerald" : "none"}
              className="flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    n.unread
                      ? "bg-emerald-50 border border-emerald-200 text-emerald-700"
                      : "bg-slate-100 border border-slate-200/80 text-slate-600"
                  }`}
                >
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-slate-900 text-sm">{n.title}</span>
                    {n.unread && <StatusBadge label="New" tone="emerald" pulse />}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{n.description}</p>
                </div>
              </div>
              <div className="flex sm:flex-col items-center sm:items-end justify-between shrink-0 gap-1">
                <StatusBadge label={n.category} tone="cyan" />
                <div className="text-[11px] text-slate-500 mt-1">{n.time}</div>
              </div>
            </GlassCard>
          ))
        )}
      </div>
    </AppShell>
  );
}
