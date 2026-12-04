"use client";

import React, { useEffect, useRef, useState } from "react";
import { Bell, Globe, CheckCircle2, User, Hash, Zap } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function SettingsPreferencesPage() {
  const { lang, setLang, banglaNumerals, setBanglaNumerals, liteMode, setLiteMode, t } =
    useLanguage();
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return (
    <AppShell title={t.profile.title} subtitle={t.profile.subtitle}>
      <div className="max-w-3xl space-y-5">
        <GlassCard glow="emerald" className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-extrabold text-lg shrink-0 shadow-sm">
              AR
            </div>
            <div>
              <div className="text-lg font-bold text-slate-900 flex flex-wrap items-center gap-2">
                Aria Rahman <StatusBadge label="Dhaka Verified" tone="emerald" />
              </div>
              <div className="text-xs text-slate-600">
                aria@ecocycle.com.bd • Dhanmondi 27, Dhaka
              </div>
            </div>
          </div>

          {/* Language Switcher */}
          <div className="p-4 rounded-xl bg-white/75 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-teal-600 shrink-0" />
              <div>
                <div className="text-sm font-medium text-slate-900">{t.profile.languageTitle}</div>
                <div className="text-xs text-slate-600">{t.profile.languageDesc}</div>
              </div>
            </div>
            <div className="flex gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  lang === "en"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLang("bn")}
                className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  lang === "bn"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                বাংলা
              </button>
            </div>
          </div>

          {/* Bangla Numerals */}
          <div className="p-4 rounded-xl bg-white/75 border border-slate-200/80 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Hash className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <div className="text-sm font-medium text-slate-900">{t.profile.banglaNumeralsTitle}</div>
                <div className="text-xs text-slate-600">{t.profile.banglaNumeralsDesc}</div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={banglaNumerals}
              aria-label={t.profile.banglaNumeralsTitle}
              onClick={() => setBanglaNumerals(!banglaNumerals)}
              className={`w-12 h-7 rounded-full transition-colors p-1 cursor-pointer shrink-0 ${
                banglaNumerals ? "bg-emerald-600" : "bg-slate-300"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                  banglaNumerals ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Lite Mode */}
          <div className="p-4 rounded-xl bg-white/75 border border-slate-200/80 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Zap className="w-5 h-5 text-amber-600 shrink-0" />
              <div>
                <div className="text-sm font-medium text-slate-900">{t.profile.liteModeTitle}</div>
                <div className="text-xs text-slate-600">{t.profile.liteModeDesc}</div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={liteMode}
              aria-label={t.profile.liteModeTitle}
              onClick={() => setLiteMode(!liteMode)}
              className={`w-12 h-7 rounded-full transition-colors p-1 cursor-pointer shrink-0 ${
                liteMode ? "bg-emerald-600" : "bg-slate-300"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                  liteMode ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* Notifications */}
          <div className="p-4 rounded-xl bg-white/75 border border-slate-200/80 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Bell className="w-5 h-5 text-emerald-600 shrink-0" />
              <div>
                <div className="text-sm font-medium text-slate-900">{t.profile.notificationsTitle}</div>
                <div className="text-xs text-slate-600">{t.profile.notificationsDesc}</div>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={notifications}
              aria-label={t.profile.notificationsTitle}
              onClick={() => setNotifications((v) => !v)}
              className={`w-12 h-7 rounded-full transition-colors p-1 cursor-pointer shrink-0 ${
                notifications ? "bg-emerald-600" : "bg-slate-300"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                  notifications ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <GradientButton
            size="md"
            onClick={() => {
              setSaved(true);
              if (timerRef.current) clearTimeout(timerRef.current);
              timerRef.current = setTimeout(() => setSaved(false), 2500);
            }}
          >
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> {t.common.settingsSaved}
              </>
            ) : (
              <>
                <User className="w-4 h-4" /> {t.common.saveSettings}
              </>
            )}
          </GradientButton>
        </GlassCard>
      </div>
    </AppShell>
  );
}
