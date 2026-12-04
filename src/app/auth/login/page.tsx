"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Leaf, Fingerprint, ArrowRight, Loader2, Phone } from "lucide-react";
import { GlassCard, GradientButton } from "@/components/ui/MotionPrimitives";
import { DemoDataBadge } from "@/components/ui/DemoDataBadge";
import { EcoImage } from "@/components/illustrations/EcoImage";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getLoginSchema } from "@/lib/auth/validation";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { backendFetch, isExpressBackendConfigured, setAuthToken } from "@/lib/api/backendClient";

const ENABLE_PHONE_OTP = process.env.NEXT_PUBLIC_ENABLE_PHONE_OTP === "true";

export default function LoginPage() {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const hasExpress = isExpressBackendConfigured();
  const hasDb = hasExpress || isSupabaseConfigured();

  const [authTab, setAuthTab] = useState<"email" | "phone">("email");
  const [email, setEmail] = useState("aria.rahman@ecocycle.com.bd");
  const [password, setPassword] = useState("demo1234");
  const [phone, setPhone] = useState("+8801711000000");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");

    const parsed = getLoginSchema(lang).safeParse({ email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Invalid credentials.");
      return;
    }

    if (!hasDb) {
      router.push("/customer");
      return;
    }

    setLoading(true);
    try {
      if (hasExpress) {
        const res = await backendFetch<{ token: string; user: { role: string } }>(
          "/api/auth/login",
          {
            method: "POST",
            body: JSON.stringify({
              email: parsed.data.email,
              password: parsed.data.password,
            }),
          }
        );
        setAuthToken(res.token);
        const dest =
          res.user.role === "admin"
            ? "/admin"
            : res.user.role === "recycler"
              ? "/recycler"
              : "/customer";
        router.push(dest);
        return;
      }

      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Supabase unavailable");
      const { error: authErr } = await supabase.auth.signInWithPassword({
        email: parsed.data.email,
        password: parsed.data.password,
      });
      if (authErr) {
        setError(authErr.message);
      } else {
        router.push("/customer");
      }
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : lang === "bn"
            ? "লগইন করা যায়নি। আবার চেষ্টা করুন।"
            : "Unable to sign in. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (!phone.startsWith("+880") || phone.length < 13) {
      setError(
        lang === "bn"
          ? "সঠিক +880 মোবাইল নম্বর দিন।"
          : "Enter a valid +880 phone number."
      );
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setInfo("Demo Mode: Phone OTP requires Supabase + SMS provider.");
      return;
    }
    setLoading(true);
    try {
      const { error: otpErr } = await supabase.auth.signInWithOtp({ phone });
      if (otpErr) setError(otpErr.message);
      else setInfo("OTP sent to your +880 number.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen text-slate-900 grid lg:grid-cols-2 bg-grid-pattern">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-emerald-50/90 via-sky-50/90 to-white/80 backdrop-blur-md border-r border-slate-200/80">
        <Link href="/" className="flex items-center gap-2.5 text-slate-900 font-bold text-lg">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-sm">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          {t.common.appName}
        </Link>
        <div className="space-y-6 max-w-md">
          <div className="rounded-3xl overflow-hidden border border-white shadow-md">
            <EcoImage name="hero-city" sizes="448px" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900">
            The Autonomous OS for <span className="text-gradient-eco">Circular Wealth.</span>
          </h1>
          <p className="text-slate-600 text-sm leading-relaxed">
            {hasDb
              ? "Sign in with your Supabase account to access role-protected portals."
              : "Running in Demo Mode (no database configured). Submit to preview any portal."}
          </p>
        </div>
        <div className="text-xs text-slate-500 font-medium">EcoCycle AI • Bangladesh</div>
      </div>

      <main className="flex items-center justify-center p-6">
        <GlassCard glow="emerald" className="w-full max-w-md p-7 space-y-6">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">{t.auth.welcomeBack}</h2>
              <p className="text-xs text-slate-600 mt-1">{t.auth.signInSub}</p>
            </div>
            {!hasDb && <DemoDataBadge />}
          </div>

          {ENABLE_PHONE_OTP && (
            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-100 border border-slate-200/80">
              <button
                type="button"
                onClick={() => setAuthTab("email")}
                className={`py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  authTab === "email" ? "bg-emerald-600 text-white shadow-sm" : "text-slate-600"
                }`}
              >
                Email
              </button>
              <button
                type="button"
                onClick={() => setAuthTab("phone")}
                className={`py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  authTab === "phone" ? "bg-emerald-600 text-white shadow-sm" : "text-slate-600"
                }`}
              >
                Phone OTP (+880)
              </button>
            </div>
          )}

          {authTab === "email" ? (
            <form onSubmit={handleEmailLogin} className="space-y-3" noValidate>
              <div>
                <label htmlFor="login-email" className="block text-xs font-medium text-slate-700 mb-1">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/90 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              <div>
                <label htmlFor="login-password" className="block text-xs font-medium text-slate-700 mb-1">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/90 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-rose-600 font-medium">
                  {error}
                </p>
              )}
              {info && <p className="text-xs text-emerald-700 font-medium">{info}</p>}

              <GradientButton type="submit" className="w-full" size="lg" disabled={loading}>
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    {t.auth.signInBtn} <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </GradientButton>
            </form>
          ) : (
            <form onSubmit={handlePhoneOtp} className="space-y-3" noValidate>
              <div>
                <label htmlFor="login-phone" className="block text-xs font-medium text-slate-700 mb-1">
                  Bangladesh Mobile (+880)
                </label>
                <input
                  id="login-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/90 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>
              {error && <p className="text-xs text-rose-600 font-medium">{error}</p>}
              {info && <p className="text-xs text-emerald-700 font-medium">{info}</p>}
              <GradientButton type="submit" className="w-full" size="lg" disabled={loading}>
                <Phone className="w-4 h-4" /> Send OTP
              </GradientButton>
            </form>
          )}

          {!hasDb && (
            <Link href="/recycler" className="block">
              <GradientButton variant="secondary" className="w-full">
                <Fingerprint className="w-4 h-4 text-teal-600" />
                {t.auth.demoRecyclerBtn}
              </GradientButton>
            </Link>
          )}

          <div className="text-center text-xs text-slate-600">
            {t.auth.newHere}{" "}
            <Link href="/auth/register" className="text-emerald-700 font-semibold hover:underline">
              {t.auth.createAccountLink}
            </Link>
          </div>
        </GlassCard>
      </main>
    </div>
  );
}
