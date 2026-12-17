"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

type Status = "idle" | "loading" | "success" | "demo" | "error";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    setStatus("loading");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await response.json()) as { message?: string; demo?: boolean };
      if (!response.ok) throw new Error(data.message ?? "Something went wrong");
      setStatus(data.demo ? "demo" : "success");
      setMessage(
        data.message ??
          (data.demo
            ? "Demo mode: connect Supabase to store subscribers."
            : "You're on the list. Watch your inbox."),
      );
      if (!data.demo) setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="w-full" noValidate>
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <div className="flex items-center gap-2 rounded-full border border-champagne/30 bg-white/10 p-1.5 transition focus-within:border-champagne/70">
        <input
          id="newsletter-email"
          type="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status !== "idle") setStatus("idle");
          }}
          placeholder="Your email address"
          className="min-h-11 min-w-0 flex-1 bg-transparent px-3 py-2 text-base text-ivory placeholder:text-ivory/50 focus:outline-none sm:text-sm"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-1.5 rounded-full bg-champagne px-4 py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-forest transition hover:bg-soft-gold disabled:opacity-60"
        >
          {status === "loading" ? (
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRight className="size-3.5" aria-hidden="true" />
          )}
          Join
        </button>
      </div>
      {status === "error" ? (
        <p className="mt-2 text-xs leading-5 text-red-200">{message}</p>
      ) : null}
      {status === "success" || status === "demo" ? (
        <p className="mt-2 flex items-start gap-1.5 text-xs leading-5 text-ivory/75">
          <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-champagne" aria-hidden="true" />
          {message}
        </p>
      ) : null}
    </form>
  );
}
