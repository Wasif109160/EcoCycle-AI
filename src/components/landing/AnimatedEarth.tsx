"use client";

import React from "react";
import { motion } from "framer-motion";
import { Recycle, Cpu, Leaf, Zap, ShieldCheck } from "lucide-react";

export function AnimatedEarth() {
  const floatingIcons = [
    { Icon: Recycle, label: "99.2% AI Sort", color: "text-emerald-400", pos: "top-6 left-4", delay: 0 },
    { Icon: Cpu, label: "Neural Routing", color: "text-cyan-400", pos: "top-14 right-2", delay: 0.8 },
    { Icon: Zap, label: "Instant Payout", color: "text-blue-400", pos: "bottom-16 left-0", delay: 1.5 },
    { Icon: ShieldCheck, label: "Verified ESG", color: "text-emerald-300", pos: "bottom-8 right-6", delay: 2.1 },
  ];

  return (
    <div className="relative w-full max-w-[480px] aspect-square mx-auto flex items-center justify-center select-none">
      {/* Outer Ambient Halo */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-emerald-500/20 via-cyan-500/15 to-blue-600/20 blur-3xl animate-pulse" />

      {/* Outer Orbital Ring 1 */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 28, ease: "linear" }}
        className="absolute inset-6 rounded-full border border-emerald-400/20 border-dashed"
      >
        <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_16px_#10B981]" />
      </motion.div>

      {/* Outer Orbital Ring 2 */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="absolute inset-12 rounded-full border border-cyan-400/20"
      >
        <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_14px_#06B6D4]" />
      </motion.div>

      {/* 3D Sphere Core */}
      <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full overflow-hidden border border-emerald-400/30 shadow-[0_0_80px_rgba(16,185,129,0.28),inset_-24px_-24px_60px_rgba(2,6,23,0.95),inset_16px_16px_45px_rgba(16,185,129,0.22)] bg-[radial-gradient(circle_at_32%_28%,#0F3D3E_0%,#081C2E_48%,#040914_100%)]">
        {/* Rotating Continents & Grid SVG */}
        <motion.svg
          viewBox="0 0 400 200"
          className="absolute inset-0 w-[200%] h-full opacity-75"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 24, ease: "linear" }}
        >
          {/* Latitude & Longitude lines */}
          <g stroke="rgba(16,185,129,0.18)" strokeWidth="0.7" fill="none">
            <line x1="0" y1="40" x2="400" y2="40" />
            <line x1="0" y1="75" x2="400" y2="75" />
            <line x1="0" y1="100" x2="400" y2="100" />
            <line x1="0" y1="125" x2="400" y2="125" />
            <line x1="0" y1="160" x2="400" y2="160" />
            <line x1="50" y1="0" x2="50" y2="200" />
            <line x1="100" y1="0" x2="100" y2="200" />
            <line x1="150" y1="0" x2="150" y2="200" />
            <line x1="200" y1="0" x2="200" y2="200" />
            <line x1="250" y1="0" x2="250" y2="200" />
            <line x1="300" y1="0" x2="300" y2="200" />
            <line x1="350" y1="0" x2="350" y2="200" />
          </g>

          {/* Stylized glowing land masses (repeated for seamless loop) */}
          {[0, 200].map((offset) => (
            <g key={offset} transform={`translate(${offset}, 0)`}>
              <path
                d="M25,58 Q48,42 75,55 T110,75 Q95,105 70,110 T35,90 Z"
                fill="rgba(16,185,129,0.28)"
                stroke="rgba(52,211,153,0.55)"
                strokeWidth="1"
              />
              <path
                d="M120,45 Q150,35 175,58 T185,112 Q160,128 135,108 T120,45 Z"
                fill="rgba(6,182,212,0.22)"
                stroke="rgba(34,211,238,0.5)"
                strokeWidth="1"
              />
              <path
                d="M65,128 Q90,120 108,142 T92,170 Q68,168 65,128 Z"
                fill="rgba(16,185,129,0.24)"
                stroke="rgba(52,211,153,0.45)"
                strokeWidth="1"
              />
              {/* Pulsing City Nodes */}
              <circle cx="58" cy="70" r="2.8" fill="#34D399" />
              <circle cx="145" cy="65" r="2.8" fill="#22D3EE" />
              <circle cx="88" cy="145" r="2.4" fill="#60A5FA" />
              {/* Neural Arcs */}
              <path
                d="M58,70 Q100,32 145,65"
                fill="none"
                stroke="#22D3EE"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <path
                d="M58,70 Q72,110 88,145"
                fill="none"
                stroke="#34D399"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
            </g>
          ))}
        </motion.svg>

        {/* Glass Specular Highlight */}
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.22)_0%,transparent_48%)] pointer-events-none" />

        {/* Center Eco Emblem */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-14 h-14 rounded-2xl bg-slate-950/65 backdrop-blur-md border border-emerald-400/35 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.35)]">
            <Leaf className="w-7 h-7 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* Floating Glass Badges */}
      {floatingIcons.map(({ Icon, label, color, pos, delay }) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
          transition={{
            opacity: { duration: 0.5, delay: delay * 0.2 },
            y: { repeat: Infinity, duration: 4.5 + delay, ease: "easeInOut" },
          }}
          className={`absolute ${pos} glass-panel px-3.5 py-2 rounded-2xl flex items-center gap-2 text-xs font-medium text-white shadow-xl z-20`}
        >
          <Icon className={`w-4 h-4 ${color}`} />
          <span>{label}</span>
        </motion.div>
      ))}
    </div>
  );
}
