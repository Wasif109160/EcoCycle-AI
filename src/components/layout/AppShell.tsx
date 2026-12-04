"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Leaf,
  MapPin,
  ScanLine,
  PackagePlus,
  Navigation,
  History,
  Wallet,
  Trophy,
  Calculator,
  Truck,
  Route,
  Inbox,
  DollarSign,
  Gauge,
  Scale,
  Globe2,
  BarChart3,
  TrendingUp,
  ShieldCheck,
  BrainCircuit,
  ShieldAlert,
  Bell,
  Building2,
  Search,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  Menu,
  X,
  Command,
  Store,
  Bot,
  Zap,
  Users,
  Settings,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SCREEN_DIRECTORY } from "@/data/mockData";
import { useDemoMode } from "@/components/providers/DemoModeProvider";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { DemoDataBadge } from "@/components/ui/DemoDataBadge";
import { LeavesPatternBg } from "@/components/illustrations/EcoImage";

const NAV_GROUPS = [
  {
    label: "Customer Portal",
    role: "customer",
    items: [
      { title: "Live Map (Dhaka)", href: "/customer", icon: MapPin },
      { title: "AI Camera Mode", href: "/customer/scanner", icon: ScanLine },
      { title: "Request Pickup", href: "/customer/request", icon: PackagePlus },
      { title: "Emergency 45m", href: "/emergency", icon: Zap },
      { title: "Live Tracking", href: "/customer/tracking", icon: Navigation },
      { title: "Marketplace", href: "/marketplace", icon: Store },
      { title: "Apartments", href: "/apartments", icon: Building2 },
      { title: "AI Assistant", href: "/assistant", icon: Bot },
      { title: "EcoWallet (bKash)", href: "/customer/wallet", icon: Wallet },
      { title: "Dhaka Leaderboard", href: "/customer/rewards", icon: Trophy },
      { title: "Community Impact", href: "/community", icon: Users },
      { title: "Pickup History", href: "/customer/history", icon: History },
      { title: "Carbon Calc", href: "/customer/carbon", icon: Calculator },
    ],
  },
  {
    label: "Recycler Fleet",
    role: "recycler",
    items: [
      { title: "Live Dispatch", href: "/recycler", icon: Truck },
      { title: "AI Routes", href: "/recycler/routes", icon: Route },
      { title: "Job Queue", href: "/recycler/requests", icon: Inbox },
      { title: "Income (BDT)", href: "/recycler/earnings", icon: DollarSign },
      { title: "Vehicle Health", href: "/recycler/performance", icon: Gauge },
      { title: "Weight & QR Verify", href: "/recycler/verify", icon: Scale },
    ],
  },
  {
    label: "Admin & AI Command",
    role: "admin",
    items: [
      { title: "Dhaka Heat Map", href: "/admin", icon: Globe2 },
      { title: "District Analytics", href: "/admin/analytics", icon: BarChart3 },
      { title: "Revenue (BDT)", href: "/admin/revenue", icon: TrendingUp },
      { title: "Sustainability", href: "/admin/esg", icon: ShieldCheck },
      { title: "AI Demand/Price", href: "/admin/ai-engine", icon: BrainCircuit },
      { title: "Fraud Defense", href: "/admin/fraud", icon: ShieldAlert },
    ],
  },
  {
    label: "Platform",
    role: "platform",
    items: [
      { title: "Smart Bins (87%)", href: "/hubs", icon: Building2 },
      { title: "Notifications", href: "/notifications", icon: Bell },
      { title: "Settings", href: "/profile", icon: Settings },
    ],
  },
];

export function AppShell({
  children,
  title,
  subtitle,
  actions,
}: {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { demoMode, toggleDemoMode } = useDemoMode();
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setCmdOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen || cmdOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen, cmdOpen]);

  const currentRole = pathname.startsWith("/recycler")
    ? "recycler"
    : pathname.startsWith("/admin")
    ? "admin"
    : "customer";

  const filteredScreens = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SCREEN_DIRECTORY;
    return SCREEN_DIRECTORY.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.group.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="min-h-screen text-slate-900 flex relative overflow-x-hidden pb-16 lg:pb-0">
      <LeavesPatternBg />

      {/* Soft Pastel Background Blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
        <div className="pastel-blob absolute -top-36 -left-24 w-[440px] h-[440px] rounded-full bg-emerald-200/45 blur-[110px]" />
        <div className="pastel-blob absolute top-1/4 -right-28 w-[460px] h-[460px] rounded-full bg-sky-200/50 blur-[120px]" />
        <div className="pastel-blob absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full bg-amber-100/50 blur-[110px]" />
      </div>

      {/* Desktop Light Frosted Sidebar */}
      <motion.aside
        aria-label="Primary Sidebar"
        animate={{ width: collapsed ? 84 : 264 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="hidden lg:flex flex-col shrink-0 sticky top-0 h-screen z-30 border-r border-white/80 bg-white/70 backdrop-blur-xl"
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200/60">
          <Link href="/" className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center shrink-0 shadow-sm">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            {!collapsed && (
              <div className="leading-tight whitespace-nowrap">
                <div className="font-bold text-sm tracking-tight text-slate-900">
                  EcoCycle <span className="text-emerald-600">AI</span>
                </div>
                <div className="text-[10px] font-medium text-slate-600">Dhaka OS</div>
              </div>
            )}
          </Link>
          <button
            type="button"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((c) => !c)}
            className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-emerald-50 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Workspace navigation">
          {NAV_GROUPS.map((group) => (
            <div key={group.label}>
              {!collapsed && (
                <div className="px-2.5 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                  {group.role === "customer"
                    ? t.nav.groups.customerPortal
                    : group.role === "recycler"
                    ? t.nav.groups.recyclerFleet
                    : group.role === "admin"
                    ? t.nav.groups.adminCommand
                    : t.nav.groups.platform}
                </div>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href;
                  const label = t.nav.items[item.href] || item.title;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      title={collapsed ? label : undefined}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 min-h-[42px] rounded-xl text-sm transition-all duration-150 group",
                        active
                          ? "bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200 shadow-sm"
                          : "text-slate-700 hover:text-slate-950 hover:bg-white/80"
                      )}
                    >
                      <Icon
                        className={cn(
                          "w-4 h-4 shrink-0",
                          active ? "text-emerald-600" : "text-slate-600 group-hover:text-emerald-600"
                        )}
                      />
                      {!collapsed && <span className="truncate">{label}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {!collapsed && (
          <div className="p-3 border-t border-slate-200/60 space-y-2">
            <Link
              href="/pricing"
              className="block p-3 rounded-2xl bg-gradient-to-br from-emerald-50 to-sky-50 border border-emerald-200/80 hover:border-emerald-300 transition-colors"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                EcoCycle Bangladesh
              </div>
              <div className="text-[11px] text-slate-600 mt-0.5">
                64 Districts Vision
              </div>
            </Link>
            <button
              type="button"
              onClick={toggleDemoMode}
              title="Toggle Demo Mode (Shift+D)"
              className="w-full px-3 py-2 rounded-xl bg-white/80 hover:bg-white border border-slate-200/80 flex items-center justify-between text-[11px] font-medium text-slate-700 cursor-pointer"
            >
              <span>Demo Mode (Shift+D)</span>
              <span className={demoMode ? "text-emerald-700 font-bold" : "text-slate-500"}>
                {demoMode ? "ON" : "OFF"}
              </span>
            </button>
          </div>
        )}
      </motion.aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 z-10">
        <header className="sticky top-0 z-30 h-16 px-3 sm:px-4 lg:px-7 flex items-center justify-between border-b border-white/80 bg-white/75 backdrop-blur-xl">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2.5 min-h-[44px] min-w-[44px] rounded-xl bg-white/80 border border-slate-200/80 text-slate-700 hover:bg-white cursor-pointer flex items-center justify-center"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="hidden sm:flex items-center p-1 rounded-xl bg-slate-100/90 border border-slate-200/80">
              {[
                { id: "customer", label: t.nav.customer, href: "/customer" },
                { id: "recycler", label: t.nav.recycler, href: "/recycler" },
                { id: "admin", label: t.nav.adminAi, href: "/admin" },
              ].map((role) => (
                <Link
                  key={role.id}
                  href={role.href}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-xs font-semibold transition-all",
                    currentRole === role.id
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "text-slate-700 hover:text-slate-950"
                  )}
                >
                  {role.label}
                </Link>
              ))}
            </div>
          </div>

          <button
            type="button"
            aria-label="Open quick screen search"
            onClick={() => setCmdOpen(true)}
            className="hidden md:flex items-center gap-3 px-3.5 py-2 min-h-[40px] rounded-xl bg-white/85 hover:bg-white border border-slate-200/90 text-xs text-slate-600 transition-colors cursor-pointer min-w-[260px] justify-between shadow-xs"
          >
            <span className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-emerald-600" />
              {t.nav.searchPlaceholder}
            </span>
            <kbd className="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] text-slate-700 font-mono border border-slate-200">
              ⌘K
            </kbd>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              aria-label="Switch language"
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              className="px-3 py-2 min-h-[40px] rounded-xl bg-white/85 hover:bg-white border border-slate-200/90 text-xs font-bold text-emerald-700 cursor-pointer"
            >
              {lang === "en" ? "বাংলা" : "EN"}
            </button>
            <button
              type="button"
              aria-label="Search screens"
              onClick={() => setCmdOpen(true)}
              className="md:hidden p-2.5 min-h-[44px] min-w-[44px] rounded-xl bg-white/85 border border-slate-200/90 text-slate-700 cursor-pointer flex items-center justify-center"
            >
              <Search className="w-4 h-4" />
            </button>
            <Link
              href="/customer/scanner"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold hover:bg-emerald-100 transition-colors"
            >
              <ScanLine className="w-3.5 h-3.5 text-emerald-600" />
              {t.nav.aiScan}
            </Link>
            <Link
              href="/notifications"
              aria-label="View notifications"
              className="relative p-2.5 min-h-[44px] min-w-[44px] rounded-xl bg-white/85 hover:bg-white border border-slate-200/90 text-slate-700 flex items-center justify-center"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-emerald-500" />
            </Link>
            <Link
              href="/profile"
              aria-label="Open settings and profile"
              className="flex items-center gap-2 pl-1.5 pr-2.5 py-1.5 min-h-[44px] rounded-xl bg-white/85 hover:bg-white border border-slate-200/90"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center text-white font-bold text-xs">
                AR
              </div>
              <span className="hidden sm:inline text-xs font-semibold text-slate-800">
                Aria R.
              </span>
            </Link>
          </div>
        </header>

        {(title || actions) && (
          <div className="px-3 sm:px-4 lg:px-7 pt-6 pb-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                {title && (
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-slate-900 break-words">
                    {title}
                  </h1>
                )}
                <DemoDataBadge />
              </div>
              {subtitle && (
                <p className="text-xs sm:text-sm text-slate-600 mt-1">{subtitle}</p>
              )}
            </div>
            {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
          </div>
        )}

        <main className="flex-1 px-3 sm:px-4 lg:px-7 py-4 sm:py-6">{children}</main>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Mobile quick navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 h-16 bg-white/90 backdrop-blur-lg border-t border-slate-200/80 px-2 flex items-center justify-around"
      >
        {[
          { label: t.nav.customer, href: "/customer", icon: MapPin },
          { label: t.nav.aiScan, href: "/customer/scanner", icon: ScanLine },
          { label: "Pickup", href: "/customer/request", icon: PackagePlus },
          { label: "Wallet", href: "/customer/wallet", icon: Wallet },
          { label: "Settings", href: "/profile", icon: Settings },
        ].map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center min-w-[52px] min-h-[44px] rounded-xl text-[10px] font-semibold",
                active ? "text-emerald-700" : "text-slate-600"
              )}
            >
              <Icon className="w-4 h-4 mb-0.5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/30 backdrop-blur-xs lg:hidden"
            onClick={() => setMobileOpen(false)}
          >
            <motion.div
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="w-72 h-full bg-white/95 backdrop-blur-xl border-r border-slate-200 p-4 overflow-y-auto shadow-2xl"
            >
              <div className="flex items-center justify-between mb-6">
                <Link href="/" className="flex items-center gap-2" onClick={() => setMobileOpen(false)}>
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                    <Leaf className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-bold text-slate-900">EcoCycle AI</span>
                </Link>
                <button
                  type="button"
                  aria-label="Close navigation menu"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 min-h-[44px] min-w-[44px] text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="space-y-5">
                {NAV_GROUPS.map((group) => (
                  <div key={group.label}>
                    <div className="px-2 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      {group.label}
                    </div>
                    <div className="space-y-1">
                      {group.items.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "flex items-center gap-3 px-3 py-2.5 min-h-[44px] rounded-xl text-sm",
                              active
                                ? "bg-emerald-50 text-emerald-800 font-semibold"
                                : "text-slate-700 hover:text-slate-950"
                            )}
                          >
                            <Icon className="w-4 h-4" />
                            <span>{t.nav.items[item.href] || item.title}</span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Command Palette (⌘K) */}
      <AnimatePresence>
        {cmdOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Screen quick search"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCmdOpen(false)}
            className="fixed inset-0 z-50 bg-slate-900/35 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-20 px-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl glass-panel rounded-3xl overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200/70">
                <Command className="w-4 h-4 text-emerald-600 shrink-0" />
                <input
                  autoFocus
                  aria-label="Search EcoCycle AI screens"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search all ${SCREEN_DIRECTORY.length} EcoCycle AI screens...`}
                  className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setCmdOpen(false)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  ESC
                </button>
              </div>
              <div className="max-h-80 overflow-y-auto p-2 space-y-1">
                {filteredScreens.map((s) => (
                  <button
                    key={s.path}
                    type="button"
                    onClick={() => {
                      router.push(s.path);
                      setCmdOpen(false);
                      setQuery("");
                    }}
                    className="w-full flex items-center justify-between px-3 py-2.5 min-h-[44px] rounded-xl hover:bg-emerald-50 text-left transition-colors cursor-pointer"
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-sm font-semibold text-slate-900 truncate">{s.title}</div>
                      <div className="text-xs text-slate-600 truncate">{s.desc}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-100 text-[11px] font-semibold text-emerald-800 shrink-0">
                      {s.group}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
