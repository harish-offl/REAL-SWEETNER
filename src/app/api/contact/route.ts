import { NextResponse } from "next/server";

export async function POST(request: Request) {
  let payload: {
    name?: string;
    email?: string;
    phone?: string;
    subject?: string;
    message?: string;
  };

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const name = String(payload.name ?? "").trim();
  const email = String(payload.email ?? "").trim();
  const message = String(payload.message ?? "").trim();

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

  const configured = Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY,
  );

  if (!configured) {
    return NextResponse.json({
      ok: true,
      demo: true,
      message:
        "Demo mode: your message was not sent. Connect Supabase or an email provider to enable contact submissions.",
    });
  }

  // Production wiring: store the enquiry (e.g. Supabase table) and/or send via
  // an email provider such as Resend. Not enabled in this build.
  return NextResponse.json({
    ok: true,
    demo: true,
    message:
      "Backend is configured, but contact delivery is not wired up yet in this build.",
  });
}
