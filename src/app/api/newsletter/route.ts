import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let email = "";
  try {
    const body = (await request.json()) as { email?: string };
    email = String(body.email ?? "").trim();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { message: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const configured = Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY,
  );

  if (!configured) {
    return NextResponse.json({
      ok: true,
      demo: true,
      message:
        "Demo mode: connect Supabase to store newsletter subscribers. Your address was not saved.",
    });
  }

  // Production wiring: insert into the newsletter_subscribers table using the
  // Supabase service role key. See supabase/schema.sql and README notes.
  return NextResponse.json({
    ok: true,
    demo: true,
    message:
      "Supabase is configured, but the newsletter insert is not wired up yet in this build.",
  });
}
