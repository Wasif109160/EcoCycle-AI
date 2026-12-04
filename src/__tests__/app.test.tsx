import React from "react";
import fs from "fs";
import path from "path";
import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  checkRateLimit,
  computeServerValuation,
  validateImageInput,
  VisionModelOutputSchema,
} from "@/lib/scanSchema";
import { isRoleAllowedForPath } from "@/lib/auth/roles";
import { getLoginSchema, getRegisterSchema } from "@/lib/auth/validation";
import { LanguageProvider, useLanguage } from "@/components/providers/LanguageProvider";
import LoginPage from "@/app/auth/login/page";
import CustomerDashboardPage from "@/app/customer/page";
import RecyclerDashboardPage from "@/app/recycler/page";
import AdminDhakaHeatmapPage from "@/app/admin/page";

function LanguageProbe() {
  const { lang, setLang, setBanglaNumerals, formatNumber, t } = useLanguage();
  return (
    <div>
      <span data-testid="lang">{lang}</span>
      <span data-testid="title">{t.customer.commandTitle}</span>
      <span data-testid="num">{formatNumber(123)}</span>
      <button type="button" onClick={() => setLang("bn")}>
        Switch BN
      </button>
      <button type="button" onClick={() => setBanglaNumerals(true)}>
        Enable BN Digits
      </button>
    </div>
  );
}

describe("Phase 4 Scan Route Validation & Pricing", () => {
  it("rejects unsupported MIME types and oversized images", () => {
    expect(validateImageInput("image/gif", 1024).ok).toBe(false);
    expect(validateImageInput("image/jpeg", 5 * 1024 * 1024).ok).toBe(false);
    expect(validateImageInput("image/webp", 2048).ok).toBe(true);
  });

  it("validates strict model JSON and computes BDT valuation server-side", () => {
    const bad = VisionModelOutputSchema.safeParse({ material: "PET" });
    expect(bad.success).toBe(false);

    const good = VisionModelOutputSchema.parse({
      material: "PET Plastic",
      confidence: 98,
      estimatedKg: 0.42,
      contamination: 1.2,
      notes: "Clear bottle",
    });
    const res = computeServerValuation(good, "live");
    expect(res.pricePerKgBdt).toBe(22);
    expect(res.expectedEarningsBdt).toBe(9.24);
  });

  it("enforces basic rate limiting", () => {
    const ip = "test-rate-ip";
    for (let i = 0; i < 15; i++) {
      expect(checkRateLimit(ip, 15, 60_000).allowed).toBe(true);
    }
    expect(checkRateLimit(ip, 15, 60_000).allowed).toBe(false);
  });
});

describe("Phase 2 Language Switching (EN / BN)", () => {
  it("switches UI dictionary to Bangla and formats Bangla numerals", () => {
    render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>
    );
    expect(screen.getByTestId("lang")).toHaveTextContent("en");
    fireEvent.click(screen.getByText("Switch BN"));
    expect(screen.getByTestId("lang")).toHaveTextContent("bn");
    expect(screen.getByTestId("title")).toHaveTextContent("গ্রাহক কমান্ড (ঢাকা)");

    fireEvent.click(screen.getByText("Enable BN Digits"));
    expect(screen.getByTestId("num")).toHaveTextContent("১২৩");
  });
});

describe("Login Form Validation", () => {
  it("shows validation error on invalid credentials", () => {
    const { container } = render(
      <LanguageProvider>
        <LoginPage />
      </LanguageProvider>
    );
    const emailInput = screen.getByLabelText("Email");
    fireEvent.change(emailInput, { target: { value: "invalid-email" } });
    const form = container.querySelector("form")!;
    fireEvent.submit(form);
    expect(screen.getByText("Please enter a valid email address.")).toBeInTheDocument();
  });
});

describe("Portal Smoke Tests", () => {
  it("renders Customer portal", () => {
    render(
      <LanguageProvider>
        <CustomerDashboardPage />
      </LanguageProvider>
    );
    expect(screen.getByText("Customer Command (Dhaka)")).toBeInTheDocument();
  });

  it("renders Recycler portal", () => {
    render(
      <LanguageProvider>
        <RecyclerDashboardPage />
      </LanguageProvider>
    );
    expect(screen.getByText("Recycler Live Dispatch (Dhaka)")).toBeInTheDocument();
  });

  it("renders Admin portal", () => {
    render(
      <LanguageProvider>
        <AdminDhakaHeatmapPage />
      </LanguageProvider>
    );
    expect(screen.getByText("Dhaka Waste Heat Map & Smart Bins")).toBeInTheDocument();
  });
});

describe("Phase 5 Role Protection, Auth Validation & Ledger RLS", () => {
  it("enforces role-based route protection for customer, recycler, and admin", () => {
    expect(isRoleAllowedForPath(null, "/customer")).toBe(false);
    expect(isRoleAllowedForPath("customer", "/customer/wallet")).toBe(true);
    expect(isRoleAllowedForPath("customer", "/recycler")).toBe(false);
    expect(isRoleAllowedForPath("customer", "/admin")).toBe(false);
    expect(isRoleAllowedForPath("recycler", "/recycler/routes")).toBe(true);
    expect(isRoleAllowedForPath("recycler", "/customer")).toBe(false);
    expect(isRoleAllowedForPath("admin", "/admin/fraud")).toBe(true);
    expect(isRoleAllowedForPath("admin", "/customer")).toBe(true);
  });

  it("validates login and register schemas in English and Bangla", () => {
    expect(getLoginSchema("en").safeParse({ email: "bad", password: "123" }).success).toBe(false);
    expect(getLoginSchema("bn").safeParse({ email: "bad", password: "123" }).success).toBe(false);
    expect(
      getRegisterSchema("en").safeParse({
        fullName: "Aria Rahman",
        email: "aria@ecocycle.com.bd",
        password: "password123",
      }).success
    ).toBe(true);
  });

  it("ensures wallet_ledger has RLS enabled and no client insert/update/delete policies", () => {
    const sqlPath = path.resolve(process.cwd(), "supabase/migrations/0001_init.sql");
    const sql = fs.readFileSync(sqlPath, "utf8");
    expect(sql).toContain("alter table public.wallet_ledger enable row level security");
    expect(sql).not.toMatch(/on public\.wallet_ledger\s+for\s+(insert|update|delete)/i);
  });
});
