import { NextResponse } from "next/server";
import {
  getSupabaseAdmin,
  isMissingTableError,
} from "@/lib/server/supabase";

export async function POST(request: Request) {
  let email = "";
  try {
    const body = (await request.json()) as { email?: unknown };
    email = typeof body.email === "string" ? body.email.trim() : "";
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { message: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({
      ok: true,
      demo: true,
      message:
        "Demo mode: connect Supabase to store newsletter subscribers. Your address was not saved.",
    });
  }

  const { error } = await supabase
    .from("newsletter_subscribers")
    .upsert(
      { email: email.toLowerCase(), source: "website" },
      { onConflict: "email", ignoreDuplicates: true },
    );

  if (error) {
    if (isMissingTableError(error)) {
      console.error("[newsletter] Supabase table is missing.", error.message);
      return NextResponse.json(
        {
          message:
            "Newsletter storage is not set up yet. Run supabase/schema.sql in the Supabase SQL editor.",
        },
        { status: 503 },
      );
    }
    console.error("[newsletter] Failed to store subscriber.", error.message);
    return NextResponse.json(
      { message: "Unable to subscribe right now. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "You're on the list. Watch your inbox.",
  });
}
