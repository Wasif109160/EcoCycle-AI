"use client";

import React, { memo } from "react";
import { cn } from "@/lib/utils";

interface IllustrationProps {
  className?: string;
  alt?: string;
}

export const HeroCityIllustration = memo(function HeroCityIllustration({
  className,
  alt = "Panoramic illustration of Dhaka city with rickshaws, green electric van, and recycling family — ঢাকা শহরের রিকশা ও গ্রিন ইলেকট্রিক ভ্যান",
}: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 640 360"
      role="img"
      aria-label={alt}
      className={cn("w-full h-auto select-none", className)}
    >
      <defs>
        <linearGradient id="hcSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--illus-sky)" stopOpacity="0.28" />
          <stop offset="100%" stopColor="var(--illus-mint)" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="hcRoad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0F172A" />
        </linearGradient>
      </defs>

      {/* Sunny Sky & Soft Clouds */}
      <rect width="640" height="360" rx="28" fill="url(#hcSky)" />
      <circle cx="540" cy="72" r="34" fill="var(--illus-yellow)" opacity="0.9" />
      <circle cx="540" cy="72" r="46" fill="var(--illus-yellow)" opacity="0.2" />
      <rect x="84" y="54" width="88" height="26" rx="13" fill="#FFFFFF" opacity="0.22" />
      <rect x="250" y="42" width="110" height="28" rx="14" fill="#FFFFFF" opacity="0.18" />

      {/* Dhaka Apartment Skyline */}
      <rect x="44" y="128" width="82" height="132" rx="14" fill="var(--illus-teal)" opacity="0.35" />
      <rect x="142" y="96" width="96" height="164" rx="16" fill="var(--illus-sky)" opacity="0.32" />
      <rect x="260" y="138" width="78" height="122" rx="14" fill="var(--illus-peach)" opacity="0.32" />
      <rect x="370" y="108" width="94" height="152" rx="16" fill="var(--illus-mint)" opacity="0.28" />
      {/* Windows */}
      <g fill="var(--illus-cream)" opacity="0.55">
        <rect x="158" y="116" width="18" height="16" rx="4" />
        <rect x="192" y="116" width="18" height="16" rx="4" />
        <rect x="158" y="148" width="18" height="16" rx="4" />
        <rect x="192" y="148" width="18" height="16" rx="4" />
        <rect x="388" y="128" width="20" height="16" rx="4" />
        <rect x="424" y="128" width="20" height="16" rx="4" />
      </g>

      {/* Trees */}
      <circle cx="110" cy="222" r="28" fill="var(--illus-mint)" opacity="0.85" />
      <circle cx="348" cy="224" r="26" fill="var(--illus-teal)" opacity="0.85" />
      <circle cx="520" cy="218" r="32" fill="var(--illus-mint)" opacity="0.8" />

      {/* Street */}
      <rect x="0" y="256" width="640" height="104" rx="20" fill="url(#hcRoad)" />
      <line x1="28" y1="308" x2="612" y2="308" stroke="var(--illus-cream)" strokeWidth="4" strokeDasharray="18 16" opacity="0.35" />

      {/* Colorful Rickshaw (Left) */}
      <g transform="translate(86, 212)">
        <circle cx="24" cy="68" r="16" fill="#0F172A" stroke="var(--illus-yellow)" strokeWidth="4" />
        <circle cx="84" cy="68" r="16" fill="#0F172A" stroke="var(--illus-peach)" strokeWidth="4" />
        <path d="M18 52 L54 52 L64 20 L26 20 Z" fill="var(--illus-peach)" />
        <path d="M22 20 Q42 -2 68 20 Z" fill="var(--illus-yellow)" />
        <rect x="30" y="26" width="22" height="22" rx="6" fill="var(--illus-mint)" />
      </g>

      {/* Cute Green Electric Van (Center-Right) */}
      <g transform="translate(310, 198)">
        <rect x="12" y="20" width="144" height="62" rx="18" fill="var(--illus-mint)" />
        <path d="M112 20 L144 20 Q162 20 166 44 L166 82 L112 82 Z" fill="var(--illus-teal)" />
        <rect x="122" y="30" width="32" height="22" rx="6" fill="var(--illus-cream)" opacity="0.85" />
        <circle cx="46" cy="84" r="15" fill="#0F172A" stroke="var(--illus-sky)" strokeWidth="4" />
        <circle cx="134" cy="84" r="15" fill="#0F172A" stroke="var(--illus-sky)" strokeWidth="4" />
        {/* Leaf Emblem */}
        <path d="M68 40 Q84 40 86 56 Q72 60 66 48 Z" fill="#FFFFFF" opacity="0.85" />
      </g>

      {/* Smiling Family Handing Recycling Bag */}
      <g transform="translate(520, 214)">
        <circle cx="24" cy="18" r="12" fill="var(--illus-peach)" />
        <rect x="10" y="32" width="28" height="36" rx="10" fill="var(--illus-sky)" />
        <circle cx="58" cy="24" r="10" fill="var(--illus-peach)" />
        <rect x="46" y="36" width="24" height="32" rx="9" fill="var(--illus-yellow)" />
        <rect x="-12" y="40" width="20" height="24" rx="6" fill="var(--illus-mint)" />
      </g>
    </svg>
  );
});

export const RickshawIllustration = memo(function RickshawIllustration({
  className,
  alt = "Bangladeshi rickshaw carrying neatly bundled recyclables — বাংলাদেশের রিকশায় পুনর্ব্যবহারযোগ্য সামগ্রী",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 220 150" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <circle cx="52" cy="114" r="22" fill="#0F172A" stroke="var(--illus-yellow)" strokeWidth="5" />
      <circle cx="152" cy="114" r="22" fill="#0F172A" stroke="var(--illus-peach)" strokeWidth="5" />
      <path d="M40 94 L118 94 L132 42 L56 42 Z" fill="var(--illus-peach)" />
      <path d="M48 42 Q88 4 138 42 Z" fill="var(--illus-yellow)" />
      <rect x="116" y="72" width="44" height="12" rx="6" fill="var(--illus-sky)" />
      <rect x="64" y="54" width="38" height="34" rx="8" fill="var(--illus-mint)" />
      <rect x="106" y="62" width="24" height="26" rx="6" fill="var(--illus-teal)" />
    </svg>
  );
});

export const BottlesIllustration = memo(function BottlesIllustration({
  className,
  alt = "Pile of clear PET plastic bottles with recycle emblem — পিইটি প্লাস্টিক বোতল",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 180 150" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <circle cx="90" cy="76" r="56" fill="var(--illus-mint)" opacity="0.14" />
      {/* Bottle 1 */}
      <rect x="44" y="48" width="32" height="72" rx="12" fill="var(--illus-sky)" opacity="0.9" />
      <rect x="53" y="34" width="14" height="14" rx="4" fill="var(--illus-teal)" />
      {/* Bottle 2 */}
      <rect x="74" y="56" width="34" height="66" rx="12" fill="var(--illus-mint)" opacity="0.92" />
      <rect x="84" y="42" width="14" height="14" rx="4" fill="var(--illus-yellow)" />
      {/* Bottle 3 */}
      <rect x="104" y="62" width="30" height="60" rx="11" fill="var(--illus-teal)" opacity="0.88" />
      <rect x="112" y="48" width="14" height="14" rx="4" fill="var(--illus-peach)" />
      {/* Floating Recycle Badge */}
      <circle cx="90" cy="24" r="14" fill="var(--illus-mint)" />
      <path d="M84 24 L90 18 L96 24 M90 18 L90 30" stroke="#050816" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
});

export const CardboardIllustration = memo(function CardboardIllustration({
  className,
  alt = "Stacked flattened cardboard boxes tied with string — কাগজ ও কার্ডবোর্ডের স্তূপ",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 180 150" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <circle cx="90" cy="78" r="54" fill="var(--illus-peach)" opacity="0.14" />
      <rect x="34" y="96" width="112" height="22" rx="7" fill="var(--illus-peach)" />
      <rect x="38" y="72" width="104" height="22" rx="7" fill="var(--illus-yellow)" opacity="0.9" />
      <rect x="44" y="48" width="92" height="22" rx="7" fill="var(--illus-cream)" opacity="0.92" />
      <rect x="84" y="46" width="12" height="74" rx="4" fill="var(--illus-teal)" />
    </svg>
  );
});

export const EwasteIllustration = memo(function EwasteIllustration({
  className,
  alt = "Old smartphone, circuit board and cables in a green bin — ই-বর্জ্য ও পুরাতন ডিভাইস",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 180 150" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <circle cx="90" cy="78" r="54" fill="var(--illus-sky)" opacity="0.14" />
      {/* Smartphone & PCB */}
      <rect x="52" y="34" width="38" height="62" rx="9" fill="var(--illus-sky)" />
      <rect x="58" y="42" width="26" height="40" rx="4" fill="#0F172A" />
      <rect x="92" y="42" width="38" height="48" rx="8" fill="var(--illus-yellow)" />
      <circle cx="111" cy="58" r="6" fill="var(--illus-mint)" />
      {/* Green Bin */}
      <path d="M40 78 L140 78 L130 126 Q128 134 118 134 L62 134 Q52 134 50 126 Z" fill="var(--illus-mint)" />
      <rect x="34" y="72" width="112" height="12" rx="6" fill="var(--illus-teal)" />
    </svg>
  );
});

export const RecyclerPersonIllustration = memo(function RecyclerPersonIllustration({
  className,
  alt = "Friendly Bangladeshi recycler in green uniform with a smart scale — হাস্যোজ্জ্বল বাংলাদেশি রিসাইক্লার",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 180 200" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <circle cx="90" cy="100" r="74" fill="var(--illus-mint)" opacity="0.12" />
      {/* Cap & Head */}
      <circle cx="90" cy="54" r="22" fill="var(--illus-peach)" />
      <path d="M66 46 Q90 24 114 46 Z" fill="var(--illus-mint)" />
      <rect x="86" y="40" width="34" height="8" rx="4" fill="var(--illus-teal)" />
      {/* Smile */}
      <path d="M82 60 Q90 67 98 60" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      {/* Green Uniform */}
      <rect x="58" y="80" width="64" height="68" rx="20" fill="var(--illus-mint)" />
      <rect x="74" y="80" width="32" height="68" rx="8" fill="var(--illus-teal)" />
      {/* Legs */}
      <rect x="68" y="146" width="16" height="36" rx="8" fill="#1E293B" />
      <rect x="96" y="146" width="16" height="36" rx="8" fill="#1E293B" />
      {/* Smart Scale */}
      <rect x="116" y="114" width="38" height="28" rx="8" fill="var(--illus-sky)" />
      <rect x="124" y="120" width="22" height="10" rx="3" fill="#0F172A" />
    </svg>
  );
});

export const ElectricVanIllustration = memo(function ElectricVanIllustration({
  className,
  alt = "Cute green electric pickup van — সবুজ ইলেকট্রিক পিকআপ ভ্যান",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 220 130" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <rect x="18" y="30" width="130" height="64" rx="18" fill="var(--illus-mint)" />
      <path d="M126 30 L174 30 Q196 30 200 58 L200 94 L126 94 Z" fill="var(--illus-teal)" />
      <rect x="140" y="42" width="42" height="24" rx="7" fill="var(--illus-cream)" opacity="0.9" />
      <circle cx="58" cy="96" r="18" fill="#0F172A" stroke="var(--illus-sky)" strokeWidth="5" />
      <circle cx="164" cy="96" r="18" fill="#0F172A" stroke="var(--illus-sky)" strokeWidth="5" />
      <path d="M62 50 Q82 50 84 68 Q68 72 60 58 Z" fill="#FFFFFF" opacity="0.9" />
    </svg>
  );
});

export const ApartmentIllustration = memo(function ApartmentIllustration({
  className,
  alt = "Modern Dhaka apartment building with balconies and recycling bins — আধুনিক ঢাকার অ্যাপার্টমেন্ট ভবন",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 220 180" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <rect x="38" y="22" width="144" height="136" rx="20" fill="var(--illus-sky)" opacity="0.28" />
      <rect x="52" y="36" width="116" height="122" rx="14" fill="var(--illus-teal)" opacity="0.35" />
      {/* Balconies */}
      <g fill="var(--illus-cream)" opacity="0.85">
        <rect x="64" y="48" width="38" height="22" rx="5" />
        <rect x="118" y="48" width="38" height="22" rx="5" />
        <rect x="64" y="84" width="38" height="22" rx="5" />
        <rect x="118" y="84" width="38" height="22" rx="5" />
      </g>
      {/* Bins at entrance */}
      <rect x="62" y="130" width="22" height="28" rx="6" fill="var(--illus-mint)" />
      <rect x="92" y="130" width="22" height="28" rx="6" fill="var(--illus-yellow)" />
      <circle cx="146" cy="144" r="14" fill="var(--illus-mint)" opacity="0.85" />
    </svg>
  );
});

export const SmartBinIllustration = memo(function SmartBinIllustration({
  className,
  alt = "Smart street bin with glowing green fill-level indicator — স্মার্ট স্ট্রিট বিন",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 170" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <circle cx="80" cy="88" r="60" fill="var(--illus-mint)" opacity="0.14" />
      <rect x="44" y="44" width="72" height="104" rx="18" fill="var(--illus-teal)" />
      <rect x="38" y="34" width="84" height="16" rx="8" fill="var(--illus-mint)" />
      {/* Fill-level bar */}
      <rect x="66" y="64" width="28" height="62" rx="8" fill="#0F172A" />
      <rect x="70" y="76" width="20" height="46" rx="5" fill="var(--illus-mint)" />
      {/* Sensor Waves */}
      <path d="M68 22 Q80 12 92 22" stroke="var(--illus-sky)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <path d="M74 28 Q80 22 86 28" stroke="var(--illus-yellow)" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </svg>
  );
});

export const PhonePaymentIllustration = memo(function PhonePaymentIllustration({
  className,
  alt = "Smartphone showing checkmark and floating taka coins — বিকাশ/নগদ পেমেন্ট ইলাস্ট্রেশন",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 180 160" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <circle cx="90" cy="82" r="58" fill="var(--illus-mint)" opacity="0.15" />
      <rect x="56" y="24" width="68" height="114" rx="16" fill="#0F172A" stroke="var(--illus-teal)" strokeWidth="4" />
      <circle cx="90" cy="76" r="20" fill="var(--illus-mint)" />
      <path d="M81 76 L87 82 L99 69" stroke="#050816" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      {/* Floating Coins */}
      <circle cx="38" cy="54" r="14" fill="var(--illus-yellow)" />
      <circle cx="142" cy="48" r="12" fill="var(--illus-peach)" />
      <circle cx="144" cy="108" r="15" fill="var(--illus-yellow)" />
    </svg>
  );
});

export const CommunityIllustration = memo(function CommunityIllustration({
  className,
  alt = "Diverse Bangladeshi community cleaning a park together — পার্ক পরিষ্কারে বাংলাদেশি কমিউনিটি",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 360 150" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <rect x="10" y="98" width="340" height="38" rx="19" fill="var(--illus-mint)" opacity="0.22" />
      {[
        { x: 64, shirt: "var(--illus-sky)" },
        { x: 136, shirt: "var(--illus-yellow)" },
        { x: 208, shirt: "var(--illus-mint)" },
        { x: 280, shirt: "var(--illus-peach)" },
      ].map((p) => (
        <g key={p.x} transform={`translate(${p.x}, 32)`}>
          <circle cx="18" cy="18" r="14" fill="var(--illus-peach)" />
          <rect x="2" y="36" width="32" height="44" rx="12" fill={p.shirt} />
        </g>
      ))}
    </svg>
  );
});

export const EmptyStateIllustration = memo(function EmptyStateIllustration({
  className,
  alt = "Cute sleeping recycle bin mascot — খালি স্টেট ম্যাসকট",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 160 150" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <circle cx="80" cy="82" r="54" fill="var(--illus-sky)" opacity="0.14" />
      <rect x="44" y="54" width="72" height="72" rx="20" fill="var(--illus-mint)" />
      <rect x="38" y="44" width="84" height="16" rx="8" fill="var(--illus-teal)" />
      {/* Sleeping eyes */}
      <path d="M60 84 Q66 89 72 84" stroke="#050816" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M88 84 Q94 89 100 84" stroke="#050816" strokeWidth="3" strokeLinecap="round" fill="none" />
      <circle cx="118" cy="34" r="6" fill="var(--illus-yellow)" opacity="0.85" />
      <circle cx="130" cy="22" r="4" fill="var(--illus-sky)" opacity="0.85" />
    </svg>
  );
});

export const ScannerFrameIllustration = memo(function ScannerFrameIllustration({
  className,
  alt = "Friendly phone scanning a plastic bottle with green scan lines — প্লাস্টিক বোতল স্ক্যানিং",
}: IllustrationProps) {
  return (
    <svg viewBox="0 0 180 160" role="img" aria-label={alt} className={cn("w-full h-auto select-none", className)}>
      <rect x="44" y="18" width="92" height="124" rx="18" fill="#0F172A" stroke="var(--illus-teal)" strokeWidth="4" />
      <rect x="76" y="54" width="28" height="56" rx="9" fill="var(--illus-sky)" />
      <rect x="84" y="42" width="12" height="12" rx="4" fill="var(--illus-yellow)" />
      <line x1="52" y1="80" x2="128" y2="80" stroke="var(--illus-mint)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
});

export const LeavesPatternBg = memo(function LeavesPatternBg() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full opacity-[0.04] z-0"
    >
      <defs>
        <pattern id="ecoLeavesPattern" width="120" height="120" patternUnits="userSpaceOnUse">
          <path d="M30 20 Q50 20 52 40 Q32 42 30 20 Z" fill="var(--illus-mint)" />
          <path d="M90 74 Q110 74 112 94 Q92 96 90 74 Z" fill="var(--illus-teal)" />
          <circle cx="76" cy="28" r="4" fill="var(--illus-sky)" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#ecoLeavesPattern)" />
    </svg>
  );
});
