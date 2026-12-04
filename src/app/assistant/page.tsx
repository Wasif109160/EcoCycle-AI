"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Bot, Send, Sparkles, User } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { GlassCard, GradientButton, StatusBadge } from "@/components/ui/MotionPrimitives";

interface ChatMsg {
  role: "user" | "assistant";
  text: string;
}

const PRESET_ANSWERS: Record<string, string> = {
  "How can I recycle my laptop?":
    "Old laptops earn ৳240/kg (avg ৳550–৳1,200 per unit). Remove any personal SSD if needed, scan it with AI Camera Mode, and book an E-Waste pickup — our technician verifies weight digitally and simulates bKash payout!",
  "Nearest recycler?":
    "Tanvir Ahmed (Electric EcoVan #DHK-402, 4.96★) is currently 1.4 km away in Dhanmondi 27 with a 4-minute ETA.",
  "Plastic value today?":
    "Today's Dhaka sample rate is ৳22/kg for Clear PET Plastic bottles and ৳28/kg for HDPE plastic.",
  "Book pickup":
    "Ready to book! Click 'Request Pickup' below or use AI Camera Mode to lock in today's sample BDT/kg rate.",
};

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: "Assalamu Alaikum! I am EcoCycle AI Assistant. Ask me about recycling your laptop, today's sample BDT/kg plastic prices, nearest Dhaka recyclers, or booking a pickup.",
    },
  ]);
  const [input, setInput] = useState("");

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const reply =
      PRESET_ANSWERS[text] ||
      "Great question! Based on today's Dhaka sample rates, clean PET Plastic pays ৳22/kg, Cardboard ৳20/kg, and Aluminum ৳120/kg. You can scan your items in AI Camera Mode or book a pickup in 1 click.";
    setMessages((prev) => [
      ...prev,
      { role: "user", text },
      { role: "assistant", text: reply },
    ]);
    setInput("");
  };

  return (
    <AppShell
      title="EcoCycle AI Assistant"
      subtitle="ChatGPT-style recycling advisor for Bangladesh rates, e-waste & pickup booking"
      actions={
        <Link href="/customer/request">
          <GradientButton size="sm">Book Pickup Now</GradientButton>
        </Link>
      }
    >
      <div className="max-w-4xl mx-auto space-y-4">
        <GlassCard className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200/70 pb-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <Bot className="w-5 h-5 text-emerald-600" />
              EcoCycle AI Copilot
            </div>
            <StatusBadge label="Sample Rates Connected" tone="emerald" pulse />
          </div>

          <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex items-start gap-3 ${m.role === "user" ? "justify-end" : ""}`}
              >
                {m.role === "assistant" && (
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-emerald-700" />
                  </div>
                )}
                <div
                  className={`px-4 py-3 rounded-2xl text-sm max-w-[80%] leading-relaxed ${
                    m.role === "user"
                      ? "bg-emerald-600 text-white font-medium"
                      : "bg-white/90 border border-slate-200 text-slate-800"
                  }`}
                >
                  {m.text}
                </div>
                {m.role === "user" && (
                  <div className="w-8 h-8 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center shrink-0">
                    <User className="w-4 h-4 text-sky-700" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 pt-2">
            {Object.keys(PRESET_ANSWERS).map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="px-3 py-2 min-h-[38px] rounded-xl bg-white/90 hover:bg-emerald-50 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer transition-colors"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 pt-2"
          >
            <label htmlFor="ai-chat-input" className="sr-only">
              Ask EcoCycle AI
            </label>
            <input
              id="ai-chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about recycling in Bangladesh..."
              className="flex-1 px-4 py-3 min-h-[44px] rounded-xl bg-white/90 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <GradientButton type="submit" size="md" ariaLabel="Send message">
              <Send className="w-4 h-4" />
            </GradientButton>
          </form>
        </GlassCard>
      </div>
    </AppShell>
  );
}
