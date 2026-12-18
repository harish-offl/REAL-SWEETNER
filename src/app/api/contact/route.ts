import { NextResponse } from "next/server";
import {
  getSupabaseAdmin,
  isMissingTableError,
} from "@/lib/server/supabase";

export async function POST(request: Request) {
  let payload: {
    name?: unknown;
    email?: unknown;
    phone?: unknown;
    subject?: unknown;
    message?: unknown;
  };

  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const subject = typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (name.length < 2) {
    return NextResponse.json({ message: "Please enter your name." }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { message: "Please enter a valid email address." },
      { status: 400 },
    );
  }
  if (message.length < 10) {
    return NextResponse.json(
      { message: "Please include a little more detail in your message." },
      { status: 400 },
    );
  }

  const supabase = getSupabaseAdmin();
  if (!supabase) {
    return NextResponse.json({
      ok: true,
      demo: true,
      message:
        "Demo mode: your message was not sent. Connect Supabase or an email provider to enable contact submissions.",
    });
  }

  const { error } = await supabase.from("contact_messages").insert({
    name,
    email,
    phone: phone || null,
    subject: subject || null,
    message,
  });

  if (error) {
    if (isMissingTableError(error)) {
      console.error("[contact] Supabase table is missing.", error.message);
      return NextResponse.json(
        {
          message:
            "Contact storage is not set up yet. Run supabase/schema.sql in the Supabase SQL editor.",
        },
        { status: 503 },
      );
    }
    console.error("[contact] Failed to store message.", error.message);
    return NextResponse.json(
      { message: "Unable to send your message right now. Please try again." },
      { status: 500 },
    );
  }

  return NextResponse.json({
    ok: true,
    message: "Thanks for reaching out. We'll get back to you soon.",
  });
}
