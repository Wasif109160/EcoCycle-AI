"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Leaf,
  ArrowRight,
  ScanLine,
  MapPin,
  Truck,
  Globe2,
  Sparkles,
  Store,
  Bot,
  Clock,
  Building2,
  ChevronRight,
  Trees,
  Users,
  Recycle,
} from "lucide-react";
import { AnimatedNumber, GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";
import { DemoDataBadge } from "@/components/ui/DemoDataBadge";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { EcoImage, LeavesPatternBg } from "@/components/illustrations/EcoImage";
import { SCREEN_DIRECTORY } from "@/data/mockData";

export default function LandingPage() {
  const { lang, setLang, liteMode, t } = useLanguage();

  const stats = [
    { label: "kg Waste Recycled (Target by 2028)", value: 12, suffix: "M+", decimals: 0 },
    { label: "Pickups (Projected 2028)", value: 2.8, suffix: "M", decimals: 1 },
    { label: "Target AI Accuracy", value: 94, suffix: "%", decimals: 0 },
    { label: "Partner Goal", value: 350, suffix: "+", decimals: 0 },
    { label: "Districts Target", value: 64, suffix: "", decimals: 0 },
  ];

  const communityStats = [
    { label: "Monthly Pilot Goal (kg)", value: 12400, suffix: " kg", icon: Recycle, color: "text-emerald-600" },
    { label: "Projected Trees Saved", value: 1280, suffix: "", icon: Trees, color: "text-teal-600" },
    { label: "Target CO₂ Reduced", value: 32, suffix: " tons", icon: Leaf, color: "text-emerald-700" },
    { label: "Target Households", value: 18000, suffix: "", icon: Users, color: "text-sky-600" },
  ];

  const portals = [
    {
      title: "Customer App (Dhaka)",
      subtitle: "Uber-style live map, AI Camera Mode & simulated bKash/Nagad payouts.",
      href: "/customer",
      icon: MapPin,
      badge: "Live Maps",
      accent: "from-emerald-100 to-teal-50",
    },
    {
      title: "Recycler Partner OS",
      subtitle: "Incoming Dhaka pickup requests, AI route optimization & vehicle health.",
      href: "/recycler",
      icon: Truck,
      badge: "350+ Target",
      accent: "from-sky-100 to-emerald-50",
    },
    {
      title: "Admin & Dhaka Heat Map",
      subtitle: "Red/Yellow/Green Dhaka waste heatmap, smart bin alerts & analytics.",
      href: "/admin",
      icon: Globe2,
      badge: "64 Districts",
      accent: "from-amber-100 to-emerald-50",
    },
  ];

  return (
    <div className="min-h-screen text-slate-900 relative overflow-hidden bg-grid-pattern">
      <LeavesPatternBg />

      {/* Pastel Ambient Blobs */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="pastel-blob absolute -top-40 left-1/4 w-[520px] h-[520px] rounded-full bg-emerald-200/45 blur-[130px]" />
        <div className="pastel-blob absolute top-1/3 -right-28 w-[460px] h-[460px] rounded-full bg-sky-200/50 blur-[120px]" />
        <div className="pastel-blob absolute bottom-0 left-10 w-[380px] h-[380px] rounded-full bg-amber-100/50 blur-[110px]" />
      </div>

      {/* Floating Light Glass Navbar */}
      <header className="sticky top-4 z-40 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="glass-panel px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shadow-sm">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-base tracking-tight text-slate-900">
              EcoCycle <span className="text-emerald-600">AI</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-700" aria-label="Main navigation">
            <Link href="/customer" className="hover:text-emerald-700 transition-colors">
              Live Map
            </Link>
            <Link href="/customer/scanner" className="hover:text-emerald-700 transition-colors">
              AI Camera
            </Link>
            <Link href="/marketplace" className="hover:text-emerald-700 transition-colors">
              Sample Rates
            </Link>
            <Link href="/admin" className="hover:text-emerald-700 transition-colors">
              Dhaka Heatmap
            </Link>
            <Link href="/assistant" className="hover:text-emerald-700 transition-colors">
              AI Assistant
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <DemoDataBadge className="hidden sm:inline-flex" />
            <button
              type="button"
              aria-label="Switch language"
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              className="px-3 py-2 min-h-[40px] rounded-xl bg-white/85 hover:bg-white border border-slate-200 text-xs font-bold text-emerald-700 cursor-pointer"
            >
              {lang === "en" ? "বাংলা" : "EN"}
            </button>
            <Link href="/auth/login" className="hidden sm:inline-flex">
              <GradientButton variant="ghost" size="sm">
                {t.common.signIn}
              </GradientButton>
            </Link>
            <Link href="/customer">
              <GradientButton size="sm">
                {t.common.launchApp} <ArrowRight className="w-3.5 h-3.5" />
              </GradientButton>
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <StatusBadge label={t.landing.badge} tone="emerald" pulse />

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-slate-900">
                {t.landing.heroTitle1}
                <span className="text-gradient-eco">{t.landing.heroTitle2}</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-700 max-w-2xl leading-relaxed">
                {t.landing.heroDesc}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link href="/customer/scanner">
                  <GradientButton size="lg">
                    <ScanLine className="w-4 h-4" />
                    {t.landing.tryCamera}
                  </GradientButton>
                </Link>
                <Link href="/customer">
                  <GradientButton variant="secondary" size="lg">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    {t.landing.openMap}
                  </GradientButton>
                </Link>
                <Link href="/emergency">
                  <GradientButton variant="ghost" size="lg">
                    <Clock className="w-4 h-4 text-amber-600" />
                    {t.landing.emergencyBtn}
                  </GradientButton>
                </Link>
              </div>

              {/* Target / Projected Counters */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="glass-card p-3.5">
                    <div className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                      <AnimatedNumber value={stat.value} decimals={stat.decimals} suffix={stat.suffix} />
                    </div>
                    <div className="text-[11px] font-medium text-slate-600 mt-1 leading-tight">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Hero Illustration Card with Floating Accents */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="lg:col-span-5 relative pt-4 pb-6"
            >
              <GlassCard elevation="floating" className="p-3 sm:p-4 overflow-visible relative">
                <EcoImage
                  name="hero-city"
                  priority
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="rounded-2xl"
                />
                {!liteMode && (
                  <>
                    <div className="hidden sm:block w-24 -top-8 -left-6 absolute animate-float-slow pointer-events-none">
                      <EcoImage name="bottles" multiply sizes="96px" />
                    </div>
                    <div className="hidden sm:block w-28 -bottom-7 -right-5 absolute animate-float-slow pointer-events-none">
                      <EcoImage name="rickshaw" multiply sizes="112px" />
                    </div>
                  </>
                )}
              </GlassCard>
            </motion.div>
          </div>
        </section>

        {/* How It Works — 3 Steps */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="mb-8">
            <div className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-1">
              3 Simple Steps
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Scan → Pickup → Get Paid
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Scan Waste with AI Camera",
                desc: "Identify PET plastic, cardboard, or e-waste and view sample BDT/kg rates.",
                img: "scanner-frame" as const,
              },
              {
                step: "02",
                title: "Track Nearby EV Recycler",
                desc: "Match with a verified Dhaka recycler and track live arrival on OpenStreetMap.",
                img: "electric-van" as const,
              },
              {
                step: "03",
                title: "Smart Scale & Simulated Payout",
                desc: "Doorstep weight verification credits your EcoWallet (simulated bKash/Nagad).",
                img: "phone-payment" as const,
              },
            ].map((item, idx) => (
              <GlassCard key={item.step} delay={idx * 0.05} className="flex flex-col justify-between">
                <div className="bg-white rounded-2xl p-3 mb-4 border border-slate-100 flex items-center justify-center h-40">
                  <EcoImage name={item.img} sizes="160px" className="max-h-36 w-auto" />
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-700">STEP {item.step}</span>
                  <h3 className="text-lg font-bold text-slate-900 mt-1">{item.title}</h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </section>

        {/* Community Impact Strip with community.png */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="glass-panel p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                    {t.landing.communityLabel}
                  </div>
                  <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                    {t.landing.communityTitle}
                  </h2>
                </div>
                <Link href="/community">
                  <GradientButton variant="secondary" size="sm">
                    {t.landing.viewCommunity} <ArrowRight className="w-3.5 h-3.5" />
                  </GradientButton>
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {communityStats.map((c) => {
                  const Icon = c.icon;
                  return (
                    <GlassCard key={c.label} elevation="flat" className="p-4">
                      <Icon className={`w-5 h-5 ${c.color} mb-1.5`} />
                      <div className="text-2xl font-extrabold text-slate-900">
                        <AnimatedNumber value={c.value} suffix={c.suffix} />
                      </div>
                      <div className="text-xs font-medium text-slate-600 mt-0.5">{c.label}</div>
                    </GlassCard>
                  );
                })}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-white shadow-sm">
                <EcoImage name="community" sizes="(max-width: 1024px) 100vw, 480px" />
              </div>
            </div>
          </div>
        </section>

        {/* Role Portals */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-emerald-700 mb-2">
                {t.landing.portalsTag}
              </div>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                {t.landing.portalsTitle}
              </h2>
            </div>
            <Link
              href="/admin"
              className="text-sm font-semibold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1"
            >
              Explore Dhaka Heat Map <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {portals.map((portal, i) => {
              const Icon = portal.icon;
              return (
                <Link key={portal.title} href={portal.href} className="block group">
                  <GlassCard delay={i * 0.06} className="h-full flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div
                          className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${portal.accent} border border-emerald-200 flex items-center justify-center`}
                        >
                          <Icon className="w-6 h-6 text-emerald-700" />
                        </div>
                        <StatusBadge label={portal.badge} tone="cyan" />
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">
                        {portal.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                        {portal.subtitle}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-emerald-700">
                      <span>Enter Workspace</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </GlassCard>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Standout Local Features */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="grid md:grid-cols-4 gap-4">
            {[
              {
                icon: Store,
                title: "Sample Market Rates",
                desc: "Editable BDT/kg rates for PET Plastic (৳22), Paper (৳20), Aluminum (৳120) & E-Waste.",
                href: "/marketplace",
              },
              {
                icon: Building2,
                title: "Apartment Management",
                desc: "Manage residential societies, flat-wise tracking, monthly plans & pickup calendars.",
                href: "/apartments",
              },
              {
                icon: Clock,
                title: "45-Min Emergency Pickup",
                desc: "Urgent express dispatch within 45 minutes anywhere in Dhaka Metro.",
                href: "/emergency",
              },
              {
                icon: Bot,
                title: "AI Eco Assistant",
                desc: "Ask how to recycle your laptop, check plastic prices today, or book instantly.",
                href: "/assistant",
              },
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Link key={feat.title} href={feat.href}>
                  <GlassCard delay={idx * 0.05} className="h-full">
                    <Icon className="w-6 h-6 text-emerald-600 mb-3" />
                    <h4 className="font-bold text-slate-900">{feat.title}</h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{feat.desc}</p>
                  </GlassCard>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Pilot Vision / Potential Partners */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="glass-panel p-6 sm:p-8 text-center space-y-6">
            <div className="space-y-2">
              <StatusBadge label={t.landing.pilotBadge} tone="cyan" />
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 pt-1">
                {t.landing.pilotTitle}
              </h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: "BRAC University", tag: "Proposed Pilot • Not yet official partners" },
                { name: "AIUB", tag: "Proposed Pilot • Not yet official partners" },
                { name: "North South University", tag: "Proposed Pilot • Not yet official partners" },
                { name: "Dhaka North City Corp.", tag: "Proposed Pilot • Not yet official partners" },
              ].map((p) => (
                <div
                  key={p.name}
                  className="p-4 rounded-2xl bg-white/80 border border-slate-200/80"
                >
                  <div className="font-bold text-slate-900 text-sm">{p.name}</div>
                  <div className="text-[11px] font-medium text-emerald-700 mt-1">{p.tag}</div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-600">{t.landing.pilotNote}</p>
          </div>
        </section>

        {/* Investor Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <GlassCard className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-emerald-700">
                  {t.landing.investorTag}
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                  {t.landing.investorTitle}
                </h2>
              </div>
              <Link href="/pricing">
                <GradientButton variant="secondary" size="sm">
                  {t.landing.viewBizModel} <ArrowRight className="w-3.5 h-3.5" />
                </GradientButton>
              </Link>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                "AI Powered",
                "Uber-style Logistics",
                "OpenStreetMap + ORS",
                "Carbon Analytics",
                "Marketplace",
                "Apartment Subscription",
                "B2B Dashboard",
                "Circular Economy",
              ].map((pillar) => (
                <div
                  key={pillar}
                  className="p-4 rounded-2xl bg-white/80 border border-slate-200/80 flex items-center gap-2.5 text-sm font-semibold text-slate-900"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                  {pillar}
                </div>
              ))}
            </div>
          </GlassCard>
        </section>

        {/* Complete Interactive Screen Directory */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20">
          <div className="glass-panel p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  Complete Startup Architecture
                </div>
                <h3 className="text-2xl font-extrabold text-slate-900 mt-1">
                  All {SCREEN_DIRECTORY.length} Interactive Screens
                </h3>
              </div>
              <Link href="/customer/scanner">
                <GradientButton size="sm">Open AI Camera Mode</GradientButton>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {SCREEN_DIRECTORY.map((screen) => (
                <Link
                  key={screen.path}
                  href={screen.path}
                  className="p-3.5 rounded-2xl bg-white/80 hover:bg-white border border-slate-200/80 hover:border-emerald-300 transition-all group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 transition-colors truncate">
                      {screen.title}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-800 shrink-0">
                      {screen.group}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-1">{screen.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
