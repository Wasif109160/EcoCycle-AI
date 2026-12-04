"use client";

import React, { memo } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/providers/LanguageProvider";

export const ILLUSTRATION_META = {
  "hero-city": {
    src: "/illustrations/hero-city.png",
    width: 1376,
    height: 768,
    en: "Wide illustration of Dhaka street with rickshaws, green electric van, apartments, and recycling family",
    bn: "ঢাকা শহরের রাস্তা, রিকশা, সবুজ ইলেকট্রিক ভ্যান ও রিসাইক্লিং পরিবারের ইলাস্ট্রেশন",
    fullBleed: true,
  },
  rickshaw: {
    src: "/illustrations/rickshaw.png",
    width: 1024,
    height: 1024,
    en: "Colorful Bangladeshi rickshaw carrying neatly bundled recyclables",
    bn: "রিসাইক্লিং সামগ্রী বহনকারী রঙিন বাংলাদেশি রিকশা",
    fullBleed: false,
  },
  bottles: {
    src: "/illustrations/bottles.png",
    width: 1024,
    height: 1024,
    en: "Clear plastic PET bottles with green recycle symbol",
    bn: "সবুজ রিসাইকেল চিহ্নসহ প্লাস্টিক পিইটি বোতল",
    fullBleed: false,
  },
  cardboard: {
    src: "/illustrations/cardboard.png",
    width: 1024,
    height: 1024,
    en: "Stacked flattened cardboard boxes and newspapers tied with string",
    bn: "সুতা দিয়ে বাঁধা কার্ডবোর্ড ও পুরাতন কাগজের স্তূপ",
    fullBleed: false,
  },
  ewaste: {
    src: "/illustrations/ewaste.png",
    width: 1024,
    height: 1024,
    en: "Old smartphone, circuit board and cables in a green recycling bin",
    bn: "সবুজ বিনে পুরাতন স্মার্টফোন, সার্কিট বোর্ড ও কেবল",
    fullBleed: false,
  },
  "recycler-person": {
    src: "/illustrations/recycler-person.png",
    width: 896,
    height: 1200,
    en: "Friendly Bangladeshi recycler in green uniform holding a smart scale",
    bn: "স্মার্ট স্কেল হাতে হাস্যোজ্জ্বল বাংলাদেশি রিসাইক্লার",
    fullBleed: false,
  },
  "electric-van": {
    src: "/illustrations/electric-van.png",
    width: 1200,
    height: 896,
    en: "Green electric pickup van with a leaf emblem",
    bn: "পাতার চিহ্নযুক্ত সবুজ ইলেকট্রিক পিকআপ ভ্যান",
    fullBleed: false,
  },
  apartment: {
    src: "/illustrations/apartment.png",
    width: 896,
    height: 1200,
    en: "Modern Dhaka apartment building with balconies and recycling bins",
    bn: "রিসাইক্লিং বিনসহ আধুনিক ঢাকার অ্যাপার্টমেন্ট ভবন",
    fullBleed: true,
  },
  "smart-bin": {
    src: "/illustrations/smart-bin.png",
    width: 1024,
    height: 1024,
    en: "Smart street bin with glowing green fill-level indicator",
    bn: "সবুজ ফিল-লেভেল ইন্ডিকেটরসহ স্মার্ট স্ট্রিট বিন",
    fullBleed: false,
  },
  "leaves-pattern": {
    src: "/illustrations/leaves-pattern.png",
    width: 1024,
    height: 1024,
    en: "Soft pastel green leaves background pattern",
    bn: "হালকা সবুজ পাতার ব্যাকগ্রাউন্ড প্যাটার্ন",
    fullBleed: true,
  },
  "phone-payment": {
    src: "/illustrations/phone-payment.png",
    width: 1024,
    height: 1024,
    en: "Smartphone showing green checkmark and floating taka coins",
    bn: "সবুজ টিকচিহ্ন ও ভাসমান টাকার কয়েনসহ স্মার্টফোন",
    fullBleed: false,
  },
  community: {
    src: "/illustrations/community.png",
    width: 1376,
    height: 768,
    en: "Diverse Bangladeshi community cleaning a green park together",
    bn: "একসাথে পার্ক পরিষ্কার করছে বাংলাদেশি কমিউনিটি",
    fullBleed: true,
  },
  "empty-state": {
    src: "/illustrations/empty-state.png",
    width: 1024,
    height: 1024,
    en: "Cute sleeping recycle bin mascot",
    bn: "ঘুমন্ত রিসাইকেল বিন ম্যাসকট",
    fullBleed: false,
  },
  "scanner-frame": {
    src: "/illustrations/scanner-frame.png",
    width: 1024,
    height: 1024,
    en: "Smartphone scanning a plastic bottle with green scan lines",
    bn: "সবুজ স্ক্যান লাইনসহ প্লাস্টিক বোতল স্ক্যান করা ফোন",
    fullBleed: false,
  },
} as const;

export type IllustrationName = keyof typeof ILLUSTRATION_META;

export const EcoImage = memo(function EcoImage({
  name,
  className,
  sizes = "(max-width: 768px) 100vw, 480px",
  priority = false,
  multiply = false,
}: {
  name: IllustrationName;
  className?: string;
  sizes?: string;
  priority?: boolean;
  multiply?: boolean;
}) {
  const { lang } = useLanguage();
  const meta = ILLUSTRATION_META[name];
  const alt = lang === "bn" ? meta.bn : meta.en;

  return (
    <Image
      src={meta.src}
      width={meta.width}
      height={meta.height}
      alt={alt}
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      className={cn(
        "h-auto w-full object-contain select-none",
        multiply && "mix-blend-multiply",
        meta.fullBleed && "rounded-2xl object-cover",
        className
      )}
    />
  );
});

export const LeavesPatternBg = memo(function LeavesPatternBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-[0.045] overflow-hidden"
    >
      <Image
        src="/illustrations/leaves-pattern.png"
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
    </div>
  );
});
