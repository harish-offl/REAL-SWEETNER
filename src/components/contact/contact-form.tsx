"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

type Status = "idle" | "loading" | "success" | "demo" | "error";

const subjects = [
  "General enquiry",
  "Product question",
  "Order support",
  "Wholesale enquiry",
  "Press & partnerships",
];

const inputClass =
  "min-h-11 w-full rounded-2xl border border-line bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-forest/40 sm:text-sm";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const body = String(data.get("message") ?? "").trim();

    if (name.length < 2) {
      setStatus("error");
      setMessage("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    if (body.length < 10) {
      setStatus("error");
      setMessage("Please include a little more detail in your message.");
      return;
    }

    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: String(data.get("phone") ?? ""),
          subject: String(data.get("subject") ?? "General enquiry"),
          message: body,
        }),
      });
      const result = (await response.json()) as { message?: string; demo?: boolean };
      if (!response.ok) throw new Error(result.message ?? "Something went wrong");
      setStatus(result.demo ? "demo" : "success");
      setMessage(
        result.message ??
          (result.demo
            ? "Demo mode: your message was not sent. Connect Supabase or email to enable submissions."
            : "Thank you — we'll be in touch within one working day."),
      );
      if (!result.demo) form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
            Full name
          </label>
          <input id="contact-name" name="name" className={inputClass} placeholder="Your name" autoComplete="name" />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
            Email
          </label>
          <input id="contact-email" name="email" type="email" className={inputClass} placeholder="you@example.com" autoComplete="email" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
            Phone <span className="font-normal normal-case tracking-normal">(optional)</span>
          </label>
          <input id="contact-phone" name="phone" type="tel" className={inputClass} placeholder="+91 90000 00000" autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
            Subject
          </label>
          <select id="contact-subject" name="subject" className={inputClass}>
            {subjects.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          className={`${inputClass} min-h-32`}
          placeholder="How can we help?"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-muted">
          By sending, you agree to our privacy policy.
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-bold uppercase tracking-[0.08em] text-white transition hover:bg-forest-dark disabled:opacity-60 sm:w-auto"
        >
          {status === "loading" ? (
            <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="size-4" aria-hidden="true" />
          )}
          Send message
        </button>
      </div>

      {status === "error" ? (
        <p className="text-xs text-red-700">{message}</p>
      ) : null}
      {status === "success" || status === "demo" ? (
        <p className="flex items-start gap-2 rounded-xl bg-sage px-4 py-3 text-xs text-forest">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-moss" aria-hidden="true" />
          {message}
        </p>
      ) : null}
    </form>
  );
}
