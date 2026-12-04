export type Lang = "en" | "bn";

export interface Dictionary {
  common: {
    appName: string;
    demoData: string;
    returnHome: string;
    launchApp: string;
    signIn: string;
    saveSettings: string;
    settingsSaved: string;
    bKash: string;
    nagad: string;
    rocket: string;
    back: string;
    continueSetup: string;
  };
  nav: {
    customer: string;
    recycler: string;
    adminAi: string;
    searchPlaceholder: string;
    aiScan: string;
    groups: {
      customerPortal: string;
      recyclerFleet: string;
      adminCommand: string;
      platform: string;
    };
    items: Record<string, string>;
  };
  landing: {
    badge: string;
    heroTitle1: string;
    heroTitle2: string;
    heroDesc: string;
    tryCamera: string;
    openMap: string;
    emergencyBtn: string;
    communityLabel: string;
    communityTitle: string;
    viewCommunity: string;
    portalsTag: string;
    portalsTitle: string;
    pilotBadge: string;
    pilotTitle: string;
    pilotNote: string;
    investorTag: string;
    investorTitle: string;
    viewBizModel: string;
  };
  customer: {
    commandTitle: string;
    commandSub: string;
    todaysRecycling: string;
    estEarnings: string;
    carbonSaved: string;
    recycleScore: string;
    requestPickup: string;
    livePrices: string;
    aiCamera: string;
    trackLive: string;
    urgent45m: string;
    recentPickups: string;
    viewAll: string;
    scannerTitle: string;
    scannerSub: string;
    captureAnalyze: string;
    uploadPhoto: string;
    pickupNow: string;
    estimateNote: string;
    simulationLabel: string;
    requestTitle: string;
    requestSub: string;
    pickupAddress: string;
    materialStreams: string;
    estWeight: string;
    pickupWindow: string;
    dispatchBtn: string;
    trackingTitle: string;
    trackingSub: string;
    simulateBkash: string;
    historyTitle: string;
    historySub: string;
    noPickupsTitle: string;
    noPickupsDesc: string;
    bookFirst: string;
    walletTitle: string;
    walletSub: string;
    availableBalance: string;
    withdrawBtn: string;
    rewardsTitle: string;
    rewardsSub: string;
    carbonTitle: string;
    carbonSub: string;
  };
  auth: {
    welcomeBack: string;
    signInSub: string;
    signInBtn: string;
    demoRecyclerBtn: string;
    newHere: string;
    createAccountLink: string;
    createAccountTitle: string;
    createAccountSub: string;
    signInInstead: string;
    onboardingStep: string;
    selectZone: string;
    wasteProfile: string;
    payoutRail: string;
    enterCustomerApp: string;
  };
  profile: {
    title: string;
    subtitle: string;
    notificationsTitle: string;
    notificationsDesc: string;
    languageTitle: string;
    languageDesc: string;
    banglaNumeralsTitle: string;
    banglaNumeralsDesc: string;
    liteModeTitle: string;
    liteModeDesc: string;
    darkModeTitle: string;
    darkModeDesc: string;
  };
}

export const DICTIONARIES: Record<Lang, Dictionary> = {
  en: {
    common: {
      appName: "EcoCycle AI",
      demoData: "Demo data",
      returnHome: "Return Home",
      launchApp: "Launch App",
      signIn: "Sign In",
      saveSettings: "Save Settings",
      settingsSaved: "Settings Saved!",
      bKash: "bKash",
      nagad: "Nagad",
      rocket: "Rocket",
      back: "Back",
      continueSetup: "Continue",
    },
    nav: {
      customer: "Customer",
      recycler: "Recycler",
      adminAi: "Admin AI",
      searchPlaceholder: "Jump to any screen...",
      aiScan: "AI Scan",
      groups: {
        customerPortal: "Customer Portal",
        recyclerFleet: "Recycler Fleet",
        adminCommand: "Admin & AI Command",
        platform: "Platform",
      },
      items: {
        "/customer": "Live Map (Dhaka)",
        "/customer/scanner": "AI Camera Mode",
        "/customer/request": "Request Pickup",
        "/emergency": "Emergency 45m",
        "/customer/tracking": "Live Tracking",
        "/marketplace": "Sample Rates",
        "/apartments": "Apartments",
        "/assistant": "AI Assistant",
        "/customer/wallet": "EcoWallet (bKash)",
        "/customer/rewards": "Dhaka Leaderboard",
        "/community": "Community Impact",
        "/customer/history": "Pickup History",
        "/customer/carbon": "Carbon Calc",
        "/recycler": "Live Dispatch",
        "/recycler/routes": "AI Routes",
        "/recycler/requests": "Job Queue",
        "/recycler/earnings": "Income (BDT)",
        "/recycler/performance": "Vehicle Health",
        "/recycler/verify": "Weight & QR Verify",
        "/admin": "Dhaka Heat Map",
        "/admin/analytics": "District Analytics",
        "/admin/revenue": "Revenue (BDT)",
        "/admin/esg": "Sustainability",
        "/admin/ai-engine": "AI Demand/Price",
        "/admin/fraud": "Fraud Defense",
        "/hubs": "Smart Bins (87%)",
        "/notifications": "Notifications",
        "/profile": "Settings",
      },
    },
    landing: {
      badge: "Bangladesh's AI Recycling Prototype • Target: 64 Districts",
      heroTitle1: "Turn Household Waste Into ",
      heroTitle2: "Instant bKash & Green Impact.",
      heroDesc:
        "Scan bottles or e-waste with our AI Camera, track nearby recyclers on OpenStreetMap like Uber, and earn instant simulated BDT payouts — built for Dhaka, Chattogram, and Bangladesh.",
      tryCamera: "Try AI Camera Mode",
      openMap: "Open Dhaka Live Map",
      emergencyBtn: "45-Min Emergency Pickup",
      communityLabel: "Projected Pilot Impact • Monthly Goal",
      communityTitle: "Bangladesh Circular Economy Target",
      viewCommunity: "View Community Hub",
      portalsTag: "Three Synchronized Portals",
      portalsTitle: "Built for Citizens, Recyclers & Smart Cities",
      pilotBadge: "Pilot Vision • Proposed Partners",
      pilotTitle: "Designed for Bangladesh's Leading Campuses & Smart Cities",
      pilotNote:
        "Proposed pilot vision & target organizations for Phase 1 rollout (not yet official partners).",
      investorTag: "Investor & Judge Brief",
      investorTitle: "Why EcoCycle AI?",
      viewBizModel: "View Business Model",
    },
    customer: {
      commandTitle: "Customer Command (Dhaka)",
      commandSub: "OpenStreetMap & OpenRouteService tracking, nearby recyclers & simulated bKash/Nagad payouts",
      todaysRecycling: "Today's Recycling",
      estEarnings: "Estimated Earnings",
      carbonSaved: "Carbon Saved",
      recycleScore: "Recycle Score",
      requestPickup: "Request Pickup",
      livePrices: "Sample Rates",
      aiCamera: "AI Camera Mode",
      trackLive: "Track Live",
      urgent45m: "45m Urgent",
      recentPickups: "Recent Pickups",
      viewAll: "View all",
      scannerTitle: "AI Camera Mode & Waste Scanner",
      scannerSub: "Capture or upload a photo for instant material detection & BDT estimate",
      captureAnalyze: "Capture & Analyze",
      uploadPhoto: "Upload Photo",
      pickupNow: "Pickup Now",
      estimateNote: "Estimated weight — confirmed by smart scale at pickup.",
      simulationLabel: "Simulation mode",
      requestTitle: "Request AI Pickup",
      requestSub: "Select materials, check sample BDT/kg rates & match with a Dhaka recycler",
      pickupAddress: "Pickup Address",
      materialStreams: "Material Streams",
      estWeight: "Estimated Weight",
      pickupWindow: "Pickup Window",
      dispatchBtn: "Dispatch Nearest Recycler",
      trackingTitle: "Live Pickup Tracking",
      trackingSub: "Uber-style Dhaka tracking • Moving recycler, blue route & bKash simulation",
      simulateBkash: "Simulate Pickup Complete (bKash)",
      historyTitle: "Pickup History & Digital Receipts",
      historySub: "Smart scale weight logs, Recycle Scores & simulated bKash/Nagad records",
      noPickupsTitle: "No pickup requests yet.",
      noPickupsDesc: "Book your first pickup to start earning rewards.",
      bookFirst: "Book First Pickup",
      walletTitle: "EcoWallet (Simulated bKash / Nagad)",
      walletSub: "Prototype BDT mobile wallet settlement & recycling rewards",
      availableBalance: "Available BDT Balance",
      withdrawBtn: "Simulate Withdraw ৳1,000 via",
      rewardsTitle: "Dhaka Leaderboard & Eco Champions",
      rewardsSub: "Bangladesh Eco Champions • Earn +15% bonus multipliers & green badges",
      carbonTitle: "Personal Carbon Calculator",
      carbonSub: "Lifecycle CO₂e avoidance simulator calibrated to EPA WARM standards",
    },
    auth: {
      welcomeBack: "Welcome back",
      signInSub: "Sign in to access your EcoCycle workspace",
      signInBtn: "Sign In to Customer Portal",
      demoRecyclerBtn: "Quick Demo: Recycler Fleet OS",
      newHere: "New to EcoCycle AI?",
      createAccountLink: "Create an account",
      createAccountTitle: "Create your EcoCycle Account",
      createAccountSub: "Choose your primary role in the circular network",
      signInInstead: "Sign in instead",
      onboardingStep: "Step",
      selectZone: "Select Your Pickup Zone",
      wasteProfile: "AI Waste Profile",
      payoutRail: "Simulated Payout Rail",
      enterCustomerApp: "Enter Customer App",
    },
    profile: {
      title: "Settings & Preferences",
      subtitle: "Manage Language (English / বাংলা), Bangla Numerals, Lite Mode & Notifications",
      notificationsTitle: "Pickup & bKash Notifications",
      notificationsDesc: "Real-time driver arrival & smart bin alerts",
      languageTitle: "Language / ভাষা",
      languageDesc: "Switch the entire interface between English and বাংলা",
      banglaNumeralsTitle: "Bangla Numerals (০১২৩)",
      banglaNumeralsDesc: "Display numbers and ৳ amounts using Bengali digits",
      liteModeTitle: "Lite Mode (Low-End Android)",
      liteModeDesc: "Disables 3D globe and heavy glass blur for smoother performance",
      darkModeTitle: "Dark Mode",
      darkModeDesc: "Luxury obsidian & emerald interface",
    },
  },
  bn: {
    common: {
      appName: "ইকোসাইকেল এআই",
      demoData: "ডেমো ডেটা",
      returnHome: "হোমে ফিরে যান",
      launchApp: "অ্যাপ চালু করুন",
      signIn: "সাইন ইন",
      saveSettings: "সেটিংস সংরক্ষণ করুন",
      settingsSaved: "সেটিংস সংরক্ষিত হয়েছে!",
      bKash: "বিকাশ",
      nagad: "নগদ",
      rocket: "রকেট",
      back: "পেছনে",
      continueSetup: "পরবর্তী ধাপ",
    },
    nav: {
      customer: "গ্রাহক",
      recycler: "রিসাইক্লার",
      adminAi: "অ্যাডমিন এআই",
      searchPlaceholder: "যেকোনো স্ক্রিনে যান...",
      aiScan: "এআই স্ক্যান",
      groups: {
        customerPortal: "গ্রাহক পোর্টাল",
        recyclerFleet: "রিসাইক্লার ফ্লিট",
        adminCommand: "অ্যাডমিন ও এআই কমান্ড",
        platform: "প্ল্যাটফর্ম",
      },
      items: {
        "/customer": "লাইভ ম্যাপ (ঢাকা)",
        "/customer/scanner": "এআই ক্যামেরা মোড",
        "/customer/request": "পিকআপ অনুরোধ",
        "/emergency": "জরুরি ৪৫ মি. পিকআপ",
        "/customer/tracking": "লাইভ ট্র্যাকিং",
        "/marketplace": "নমুনা বাজারদর",
        "/apartments": "অ্যাপার্টমেন্ট",
        "/assistant": "এআই অ্যাসিস্ট্যান্ট",
        "/customer/wallet": "ইকোওয়ালেট (বিকাশ)",
        "/customer/rewards": "ঢাকা লিডারবোর্ড",
        "/community": "কমিউনিটি প্রভাব",
        "/customer/history": "পিকআপ ইতিহাস",
        "/customer/carbon": "কার্বন ক্যালকুলেটর",
        "/recycler": "লাইভ ডিসপ্যাচ",
        "/recycler/routes": "এআই রুট",
        "/recycler/requests": "কাজের তালিকা",
        "/recycler/earnings": "আয় (টাকা)",
        "/recycler/performance": "গাড়ির স্বাস্থ্য",
        "/recycler/verify": "ওজন ও QR যাচাই",
        "/admin": "ঢাকা হিটম্যাপ",
        "/admin/analytics": "জেলা বিশ্লেষণ",
        "/admin/revenue": "আয় (টাকা)",
        "/admin/esg": "সাসটেইনেবিলিটি",
        "/admin/ai-engine": "চাহিদা ও দাম এআই",
        "/admin/fraud": "জালিয়াতি প্রতিরোধ",
        "/hubs": "স্মার্ট বিন (৮৭%)",
        "/notifications": "নোটিফিকেশন",
        "/profile": "সেটিংস",
      },
    },
    landing: {
      badge: "বাংলাদেশের এআই রিসাইক্লিং প্রোটোটাইপ • লক্ষ্য: ৬৪ জেলা",
      heroTitle1: "ঘরের বর্জ্যকে রূপান্তর করুন ",
      heroTitle2: "তাৎক্ষণিক বিকাশ ও সবুজ অর্জনে।",
      heroDesc:
        "আমাদের এআই ক্যামেরায় বোতল বা ই-বর্জ্য স্ক্যান করুন, উবারের মতো গুগল ম্যাপে রিসাইক্লার ট্র্যাক করুন এবং তাৎক্ষণিক সিমুলেটেড টাকা আয় করুন — ঢাকা, চট্টগ্রাম ও পুরো বাংলাদেশের জন্য তৈরি।",
      tryCamera: "এআই ক্যামেরা চালু করুন",
      openMap: "ঢাকা লাইভ ম্যাপ দেখুন",
      emergencyBtn: "৪৫ মিনিটে জরুরি পিকআপ",
      communityLabel: "সম্ভাব্য পাইলট প্রভাব • মাসিক লক্ষ্য",
      communityTitle: "বাংলাদেশ সার্কুলার ইকোনমি লক্ষ্য",
      viewCommunity: "কমিউনিটি হাব দেখুন",
      portalsTag: "তিনটি সমন্বিত পোর্টাল",
      portalsTitle: "নাগরিক, রিসাইক্লার ও স্মার্ট সিটির জন্য তৈরি",
      pilotBadge: "পাইলট ভিশন • প্রস্তাবিত অংশীদার",
      pilotTitle: "বাংলাদেশের শীর্ষ বিশ্ববিদ্যালয় ও স্মার্ট সিটির জন্য পরিকল্পিত",
      pilotNote:
        "প্রথম ধাপের প্রস্তাবিত পাইলট লক্ষ্য (এখনো আনুষ্ঠানিক অংশীদার নয়)।",
      investorTag: "বিনিয়োগকারী ও বিচারকদের জন্য",
      investorTitle: "কেন ইকোসাইকেল এআই?",
      viewBizModel: "বিজনেস মডেল দেখুন",
    },
    customer: {
      commandTitle: "গ্রাহক কমান্ড (ঢাকা)",
      commandSub: "গুগল ম্যাপস ট্র্যাকিং, কাছের রিসাইক্লার ও সিমুলেটেড বিকাশ/নগদ পেমেন্ট",
      todaysRecycling: "আজকের রিসাইক্লিং",
      estEarnings: "সম্ভাব্য আয়",
      carbonSaved: "কার্বন সাশ্রয়",
      recycleScore: "রিসাইকেল স্কোর",
      requestPickup: "পিকআপ অনুরোধ",
      livePrices: "নমুনা দর",
      aiCamera: "এআই ক্যামেরা",
      trackLive: "লাইভ ট্র্যাক",
      urgent45m: "৪৫ মি. জরুরি",
      recentPickups: "সাম্প্রতিক পিকআপ",
      viewAll: "সব দেখুন",
      scannerTitle: "এআই ক্যামেরা ও বর্জ্য স্ক্যানার",
      scannerSub: "ছবি তুলুন বা আপলোড করুন — তাৎক্ষণিক উপাদান শনাক্তকরণ ও টাকার হিসাব পান",
      captureAnalyze: "ছবি তুলুন ও বিশ্লেষণ করুন",
      uploadPhoto: "ছবি আপলোড",
      pickupNow: "এখনই পিকআপ নিন",
      estimateNote: "আনুমানিক ওজন — পিকআপের সময় স্মার্ট স্কেলে চূড়ান্ত ওজন যাচাই হবে।",
      simulationLabel: "সিমুলেশন মোড",
      requestTitle: "এআই পিকআপ বুক করুন",
      requestSub: "উপাদান বেছে নিন, নমুনা দর দেখুন ও কাছের রিসাইক্লার খুঁজুন",
      pickupAddress: "পিকআপ ঠিকানা",
      materialStreams: "বর্জ্যের ধরন",
      estWeight: "আনুমানিক ওজন",
      pickupWindow: "পিকআপের সময়",
      dispatchBtn: "কাছের রিসাইক্লার ডাকুন",
      trackingTitle: "লাইভ পিকআপ ট্র্যাকিং",
      trackingSub: "ঢাকা লাইভ ট্র্যাকিং • চলমান গাড়ি, নীল রুট ও বিকাশ সিমুলেশন",
      simulateBkash: "পিকআপ সম্পন্ন সিমুলেট করুন (বিকাশ)",
      historyTitle: "পিকআপ ইতিহাস ও ডিজিটাল রসিদ",
      historySub: "স্মার্ট স্কেল ওজন, রিসাইকেল স্কোর ও সিমুলেটেড বিকাশ লেনদেন",
      noPickupsTitle: "এখনো কোনো পিকআপ অনুরোধ নেই।",
      noPickupsDesc: "রিওয়ার্ড অর্জন শুরু করতে আপনার প্রথম পিকআপ বুক করুন।",
      bookFirst: "প্রথম পিকআপ বুক করুন",
      walletTitle: "ইকোওয়ালেট (সিমুলেটেড বিকাশ / নগদ)",
      walletSub: "প্রোটোটাইপ মোবাইল ওয়ালেট ও রিসাইক্লিং রিওয়ার্ড",
      availableBalance: "বর্তমান ব্যালেন্স",
      withdrawBtn: "সিমুলেটেড উত্তোলন ৳১,০০০ —",
      rewardsTitle: "ঢাকা লিডারবোর্ড ও ইকো চ্যাম্পিয়ন",
      rewardsSub: "বাংলাদেশ ইকো চ্যাম্পিয়ন • বোনাস মাল্টিপ্লায়ার ও ব্যাজ অর্জন করুন",
      carbonTitle: "ব্যক্তিগত কার্বন ক্যালকুলেটর",
      carbonSub: "পরিবেশবান্ধব কার্বন সাশ্রয় ও গাছ বাঁচানোর হিসাব",
    },
    auth: {
      welcomeBack: "স্বাগতম",
      signInSub: "আপনার ইকোসাইকেল অ্যাকাউন্টে প্রবেশ করুন",
      signInBtn: "গ্রাহক পোর্টালে সাইন ইন",
      demoRecyclerBtn: "দ্রুত ডেমো: রিসাইক্লার ফ্লিট",
      newHere: "ইকোসাইকেল এআই-তে নতুন?",
      createAccountLink: "নতুন অ্যাকাউন্ট তৈরি করুন",
      createAccountTitle: "ইকোসাইকেল অ্যাকাউন্ট তৈরি করুন",
      createAccountSub: "সার্কুলার নেটওয়ার্কে আপনার ভূমিকা নির্বাচন করুন",
      signInInstead: "আগেই অ্যাকাউন্ট আছে? সাইন ইন",
      onboardingStep: "ধাপ",
      selectZone: "আপনার এলাকা নির্বাচন করুন",
      wasteProfile: "বর্জ্যের ধরন প্রোফাইল",
      payoutRail: "সিমুলেটেড পেমেন্ট মাধ্যম",
      enterCustomerApp: "গ্রাহক অ্যাপে প্রবেশ করুন",
    },
    profile: {
      title: "সেটিংস ও পছন্দসমূহ",
      subtitle: "ভাষা (English / বাংলা), বাংলা সংখ্যা, লাইট মোড ও নোটিফিকেশন নিয়ন্ত্রণ করুন",
      notificationsTitle: "পিকআপ ও বিকাশ নোটিফিকেশন",
      notificationsDesc: "রিসাইক্লার আগমন ও স্মার্ট বিনের তাৎক্ষণিক বার্তা",
      languageTitle: "ভাষা / Language",
      languageDesc: "সম্পূর্ণ অ্যাপ English এবং বাংলায় পরিবর্তন করুন",
      banglaNumeralsTitle: "বাংলা সংখ্যা (০১২৩)",
      banglaNumeralsDesc: "সংখ্যা ও টাকার পরিমাণ বাংলা অঙ্কে দেখান",
      liteModeTitle: "লাইট মোড (কম র‍্যাম ফোন)",
      liteModeDesc: "মসৃণ পারফরম্যান্সের জন্য ৩ডি গ্লোব ও ভারী ব্লার বন্ধ রাখে",
      darkModeTitle: "ডার্ক মোড",
      darkModeDesc: "প্রিমিয়াম অবসিডিয়ান ও এমারেল্ড থিম",
    },
  },
};
