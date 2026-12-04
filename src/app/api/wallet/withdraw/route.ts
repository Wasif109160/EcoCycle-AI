import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  createSupabaseServerClient,
  createSupabaseServiceClient,
  isSupabaseServerConfigured,
} from "@/lib/supabase/server";

const WithdrawSchema = z.object({
  amountBdt: z.number().positive().max(100000),
  rail: z.enum(["bKash", "Nagad", "Rocket"]),
});

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = WithdrawSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid withdrawal request." }, { status: 400 });
  }

  if (!isSupabaseServerConfigured()) {
    return NextResponse.json({
      mode: "demo",
      status: "simulated",
      amountBdt: parsed.data.amountBdt,
      rail: parsed.data.rail,
    });
  }

  const supabase = await createSupabaseServerClient();
  const service = createSupabaseServiceClient();
  if (!supabase || !service) {
    return NextResponse.json(
      { error: "Supabase service key is not configured on the server." },
      { status: 500 }
    );
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  // Server-only append to wallet_ledger using service_role (status always 'simulated')
  const { error } = await service.from("wallet_ledger").insert({
    user_id: user.id,
    amount_bdt: -Math.abs(parsed.data.amountBdt),
    rail: parsed.data.rail,
    status: "simulated",
  });

  if (error) {
    return NextResponse.json({ error: "Could not record simulated withdrawal." }, { status: 500 });
  }

  return NextResponse.json({
    mode: "live",
    status: "simulated",
    amountBdt: parsed.data.amountBdt,
    rail: parsed.data.rail,
  });
}
