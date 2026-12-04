"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Leaf, ArrowRight, Loader2 } from "lucide-react";
import { GlassCard, GradientButton } from "@/components/ui/MotionPrimitives";
import { DemoDataBadge } from "@/components/ui/DemoDataBadge";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { getRegisterSchema } from "@/lib/auth/validation";
import { createSupabaseBrowserClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { backendFetch, isExpressBackendConfigured, setAuthToken } from "@/lib/api/backendClient";

export default function RegisterPage() {
  const { lang, t } = useLanguage();
  const router = useRouter();
  const hasExpress = isExpressBackendConfigured();
  const hasDb = hasExpress || isSupabaseConfigured();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const parsed = getRegisterSchema(lang).safeParse({ fullName, email, password });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message || "Invalid registration fields.");
      return;
    }

    if (!hasDb) {
      router.push("/onboarding");
      return;
    }

    setLoading(true);
    try {
      if (hasExpress) {
        const res = await backendFetch<{ token: string }>("/api/auth/register", {
          method: "POST",
          body: JSON.stringify({
            fullName: parsed.data.fullName,
            email: parsed.data.email,
            password: parsed.data.password,
          }),
        });
        setAuthToken(res.token);
        router.push("/onboarding");
        return;
      }

      const supabase = createSupabaseBrowserClient();
      if (!supabase) throw new Error("Supabase unavailable");
      // New signups are ALWAYS assigned role 'customer' by DB trigger
      const { error: signUpErr } = await supabase.auth.signUp({
        email: parsed.data.email,
        password: parsed.data.password,
        options: {
          data: { full_name: parsed.data.fullName },
        },
      });
      if (signUpErr) {
        setError(signUpErr.message);
      } else {
        router.push("/onboarding");
      }
    } catch (err) {
      setError(
        err instanceof Error && err.message
          ? err.message
          : lang === "bn"
            ? "অ্যাকাউন্ট তৈরি করা যায়নি।"
            : "Unable to create account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen text-slate-900 flex items-center justify-center p-6 bg-grid-pattern">
      <GlassCard glow="cyan" className="w-full max-w-lg p-7 space-y-6">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-bold text-slate-900">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-sm">
              <Leaf className="w-4 h-4 text-white" />
            </div>
            {t.common.appName}
          </Link>
          <div className="flex items-center gap-2">
            {!hasDb && <DemoDataBadge />}
            <Link href="/auth/login" className="text-xs text-emerald-700 font-semibold hover:underline">
              {t.auth.signInInstead}
            </Link>
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-bold text-slate-900">{t.auth.createAccountTitle}</h1>
          <p className="text-xs text-slate-600 mt-1">
            {lang === "bn"
              ? "নতুন অ্যাকাউন্ট সবসময় গ্রাহক হিসেবে শুরু হয়।"
              : "All new signups start as Customer accounts."}
          </p>
        </div>

        <form onSubmit={handleRegister} className="space-y-3" noValidate>
          <div>
            <label htmlFor="reg-name" className="block text-xs font-medium text-slate-700 mb-1">
              Full Name
            </label>
            <input
              id="reg-name"
              placeholder="Aria Rahman"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/90 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
          <div>
            <label htmlFor="reg-email" className="block text-xs font-medium text-slate-700 mb-1">
              Email
            </label>
            <input
              id="reg-email"
              type="email"
              placeholder="aria@ecocycle.com.bd"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/90 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>
          <div>
            <label htmlFor="reg-password" className="block text-xs font-medium text-slate-700 mb-1">
              Password (min 6 chars)
            </label>
            <input
              id="reg-password"
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-white/90 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-rose-600 font-medium">
              {error}
            </p>
          )}

          <GradientButton type="submit" className="w-full" size="lg" disabled={loading}>
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <>
                {t.common.continueSetup} <ArrowRight className="w-4 h-4" />
              </>
            )}
          </GradientButton>
        </form>
      </GlassCard>
    </main>
  );
}
