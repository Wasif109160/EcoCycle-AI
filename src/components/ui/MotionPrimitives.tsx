"use client";

import React, { memo, useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

const LUXURY_EASE = [0.16, 1, 0.3, 1] as const;

export const AnimatedNumber = memo(function AnimatedNumber({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 0.9,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const prefersReducedMotion = useReducedMotion();
  const { formatNumber } = useLanguage();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    let start: number | null = null;
    let rafId = 0;

    const step = (timestamp: number) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [value, duration, prefersReducedMotion]);

  const shownValue = prefersReducedMotion ? value : display;
  const formatted = shownValue.toLocaleString(undefined, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span className="tabular-nums">
      {prefix}
      {formatNumber(formatted)}
      {suffix}
    </span>
  );
});

export function GlassCard({
  children,
  className,
  hover = true,
  elevation = "raised",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  elevation?: "flat" | "raised" | "floating";
  glow?: "emerald" | "cyan" | "blue" | "none";
  delay?: number;
}) {
  const baseClass =
    elevation === "flat"
      ? "glass-flat"
      : elevation === "floating"
      ? "glass-panel"
      : "glass-card";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, delay, ease: LUXURY_EASE }}
      className={cn(
        baseClass,
        "p-4 sm:p-5",
        hover && "glass-card-hover",
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function GradientButton({
  children,
  onClick,
  className,
  variant = "primary",
  size = "md",
  disabled = false,
  type = "button",
  ariaLabel,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}) {
  const sizes = {
    sm: "px-3.5 py-2 min-h-[40px] text-xs rounded-xl",
    md: "px-5 py-2.5 min-h-[44px] text-sm rounded-2xl",
    lg: "px-7 py-3.5 min-h-[48px] text-base rounded-2xl",
  };

  const variants = {
    primary:
      "bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 text-white font-semibold shadow-[0_8px_24px_rgba(16,185,129,0.28)] hover:shadow-[0_12px_30px_rgba(16,185,129,0.38)]",
    secondary:
      "bg-white/85 hover:bg-white text-slate-900 border border-slate-200/90 shadow-sm font-semibold",
    ghost:
      "bg-transparent hover:bg-emerald-500/10 text-slate-700 hover:text-slate-950 font-medium",
    danger:
      "bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold",
  };

  return (
    <motion.button
      type={type}
      aria-label={ariaLabel}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.015 }}
      whileTap={disabled ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.15, ease: LUXURY_EASE }}
      onClick={onClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2",
        sizes[size],
        variants[variant],
        className
      )}
    >
      {children}
    </motion.button>
  );
}

export const StatusBadge = memo(function StatusBadge({
  label,
  tone = "emerald",
  pulse = false,
}: {
  label: string;
  tone?: "emerald" | "cyan" | "blue" | "amber" | "rose";
  pulse?: boolean;
}) {
  const tones = {
    emerald: "bg-emerald-50 text-emerald-800 border-emerald-200",
    cyan: "bg-sky-50 text-sky-800 border-sky-200",
    blue: "bg-blue-50 text-blue-800 border-blue-200",
    amber: "bg-amber-50 text-amber-800 border-amber-200",
    rose: "bg-rose-50 text-rose-800 border-rose-200",
  };

  const dotColors = {
    emerald: "bg-emerald-500",
    cyan: "bg-sky-500",
    blue: "bg-blue-500",
    amber: "bg-amber-500",
    rose: "bg-rose-500",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border",
        tones[tone]
      )}
    >
      {pulse && (
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span
            className={cn(
              "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
              dotColors[tone]
            )}
          />
          <span
            className={cn(
              "relative inline-flex rounded-full h-2 w-2",
              dotColors[tone]
            )}
          />
        </span>
      )}
      {label}
    </span>
  );
});

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("glass-card p-5 overflow-hidden relative", className)}>
      <div className="h-3 w-24 rounded-full bg-slate-200 mb-3 animate-pulse" />
      <div className="h-8 w-36 rounded-xl bg-slate-200/80 mb-2 animate-pulse" />
      <div className="h-3 w-48 rounded-full bg-slate-100 animate-pulse" />
    </div>
  );
}

export function MapSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "w-full h-full min-h-[380px] rounded-[24px] bg-white/75 border border-white/90 p-4 flex flex-col justify-between animate-pulse",
        className
      )}
    >
      <div className="h-10 w-64 rounded-xl bg-slate-200/80" />
      <div className="h-12 w-48 rounded-2xl bg-slate-200/80" />
    </div>
  );
}

export function ChartSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "w-full h-52 rounded-[24px] bg-white/75 border border-white/90 p-5 flex items-end gap-3 animate-pulse",
        className
      )}
    >
      {[40, 65, 52, 85, 70, 92].map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-t-lg bg-emerald-200/60"
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}
