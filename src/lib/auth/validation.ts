import { z } from "zod";
import type { Lang } from "@/i18n/dictionaries";

export function getLoginSchema(lang: Lang) {
  return z.object({
    email: z
      .string()
      .email(
        lang === "bn"
          ? "সঠিক ইমেইল ঠিকানা দিন।"
          : "Please enter a valid email address."
      ),
    password: z
      .string()
      .min(
        6,
        lang === "bn"
          ? "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।"
          : "Password must be at least 6 characters."
      ),
  });
}

export function getRegisterSchema(lang: Lang) {
  return z.object({
    fullName: z
      .string()
      .min(
        2,
        lang === "bn"
          ? "পূর্ণ নাম কমপক্ষে ২ অক্ষরের হতে হবে।"
          : "Full name must be at least 2 characters."
      ),
    email: z
      .string()
      .email(
        lang === "bn"
          ? "সঠিক ইমেইল ঠিকানা দিন।"
          : "Please enter a valid email address."
      ),
    password: z
      .string()
      .min(
        6,
        lang === "bn"
          ? "পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।"
          : "Password must be at least 6 characters."
      ),
  });
}
