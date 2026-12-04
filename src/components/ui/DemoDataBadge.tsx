"use client";

import React, { memo } from "react";
import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export const DemoDataBadge = memo(function DemoDataBadge({
  label,
  className,
}: {
  label?: string;
  className?: string;
}) {
  const { lang, t } = useLanguage();
  const hasDb = isSupabaseConfigured();
  const defaultText = hasDb
    ? t.common.demoData
    : lang === "bn"
    ? "ডেমো মোড (ডাটাবেস নেই)"
    : "Demo mode (no database)";

  return (
    <span
      title="Prototype demonstration figures — not live production telemetry"
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-100/90 text-amber-900 border border-amber-300 shrink-0",
        className
      )}
    >
      <FlaskConical className="w-3 h-3 text-amber-700" aria-hidden="true" />
      <span>{label || defaultText}</span>
    </span>
  );
});
