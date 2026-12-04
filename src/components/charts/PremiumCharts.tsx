"use client";

import React, { memo, useMemo, useState } from "react";
import { motion } from "framer-motion";

interface DataPoint {
  label: string;
  value: number;
  secondary?: number;
}

export const InteractiveAreaChart = memo(function InteractiveAreaChart({
  data,
  height = 200,
  primaryColor = "#059669",
  secondaryColor = "#0EA5E9",
  unit = "",
}: {
  data: DataPoint[];
  height?: number;
  primaryColor?: string;
  secondaryColor?: string;
  unit?: string;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const width = 600;
  const padX = 20;
  const padY = 20;
  const maxVal = Math.max(...data.map((d) => Math.max(d.value, d.secondary || 0))) * 1.15;

  const points = data.map((d, i) => {
    const x = padX + (i / Math.max(data.length - 1, 1)) * (width - padX * 2);
    const y = height - padY - (d.value / maxVal) * (height - padY * 2);
    return { x, y, ...d };
  });

  const linePath = points
    .map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`))
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height - padY} L ${points[0].x} ${height - padY} Z`;

  return (
    <div className="relative w-full select-none">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible">
        <defs>
          <linearGradient id="ecoAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={primaryColor} stopOpacity="0.24" />
            <stop offset="100%" stopColor={primaryColor} stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="ecoLineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={secondaryColor} />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75].map((ratio, idx) => {
          const y = padY + ratio * (height - padY * 2);
          return (
            <line
              key={idx}
              x1={padX}
              x2={width - padX}
              y1={y}
              y2={y}
              stroke="rgba(15,23,42,0.08)"
              strokeDasharray="4 4"
            />
          );
        })}

        <motion.path
          d={areaPath}
          fill="url(#ecoAreaGrad)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        />

        <motion.path
          d={linePath}
          fill="none"
          stroke="url(#ecoLineGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
        />

        {points.map((p, i) => (
          <g
            key={p.label}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            className="cursor-pointer"
          >
            <rect x={p.x - 18} y={0} width={36} height={height} fill="transparent" />
            {hoveredIdx === i && (
              <line
                x1={p.x}
                x2={p.x}
                y1={padY}
                y2={height - padY}
                stroke="rgba(5,150,105,0.45)"
                strokeDasharray="3 3"
              />
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={hoveredIdx === i ? 6 : 3.5}
              fill={hoveredIdx === i ? "#059669" : "#FFFFFF"}
              stroke={primaryColor}
              strokeWidth="2.5"
              className="transition-all duration-150"
            />
          </g>
        ))}
      </svg>

      <div className="flex justify-between px-3 mt-1 text-[11px] font-medium text-slate-600">
        {data.map((d, i) => (
          <span
            key={d.label}
            className={hoveredIdx === i ? "text-emerald-700 font-bold" : ""}
          >
            {d.label}
          </span>
        ))}
      </div>

      {hoveredIdx !== null && (
        <div className="absolute top-2 right-3 px-3 py-1.5 rounded-xl bg-white/95 border border-emerald-200 text-xs shadow-lg pointer-events-none">
          <span className="text-slate-600 mr-2">{data[hoveredIdx].label}:</span>
          <span className="font-bold text-emerald-700">
            {data[hoveredIdx].value.toLocaleString()}
            {unit}
          </span>
        </div>
      )}
    </div>
  );
});

export const BarSparkChart = memo(function BarSparkChart({
  data,
  unit = "",
}: {
  data: { label: string; value: number; color?: string }[];
  unit?: string;
}) {
  const [active, setActive] = useState<number | null>(null);
  const max = useMemo(() => Math.max(...data.map((d) => d.value), 1), [data]);

  return (
    <div className="w-full">
      <div className="flex items-end gap-2.5 h-36 pt-4">
        {data.map((item, i) => {
          const pct = Math.max((item.value / max) * 100, 8);
          return (
            <div
              key={item.label}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="flex-1 flex flex-col items-center gap-2 h-full justify-end group cursor-pointer"
            >
              <div className="text-[11px] font-semibold text-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity tabular-nums">
                {item.value}
                {unit}
              </div>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: `${pct}%` }}
                transition={{ duration: 0.55, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="w-full rounded-t-xl transition-all duration-200"
                style={{
                  background:
                    active === i
                      ? "linear-gradient(180deg, #059669 0%, #0EA5E9 100%)"
                      : item.color || "linear-gradient(180deg, #10B981 0%, #38BDF8 100%)",
                }}
              />
              <span className="text-[11px] font-medium text-slate-600 group-hover:text-slate-900 transition-colors">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
});

export const RingDonutChart = memo(function RingDonutChart({
  segments,
  centerValue,
  centerLabel,
  size = 152,
}: {
  segments: { label: string; value: number; color: string }[];
  centerValue: string;
  centerLabel: string;
  size?: number;
}) {
  const total = segments.reduce((acc, s) => acc + s.value, 0) || 1;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const offsets = segments.reduce<number[]>((acc, _, idx) => {
    if (idx === 0) return [0];
    const prev = acc[idx - 1];
    const prevLen = (segments[idx - 1].value / total) * circumference;
    return [...acc, prev + prevLen];
  }, []);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(15,23,42,0.08)"
          strokeWidth={strokeWidth}
        />
        {segments.map((seg, i) => {
          const segLen = (seg.value / total) * circumference;
          const dashOffset = -offsets[i];
          return (
            <motion.circle
              key={seg.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={`${segLen - 4} ${circumference}`}
              strokeDashoffset={dashOffset}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            />
          );
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xl font-bold text-slate-900 tracking-tight">{centerValue}</span>
        <span className="text-[11px] font-medium text-slate-600">{centerLabel}</span>
      </div>
    </div>
  );
});
