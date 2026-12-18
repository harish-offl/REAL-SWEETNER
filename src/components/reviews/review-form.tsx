"use client";

import { CheckCircle2, Loader2, Send, Star } from "lucide-react";
import { useId, useState } from "react";

const inputClass =
  "min-h-11 w-full rounded-2xl border border-line bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-forest/40 sm:text-sm";

export function ReviewForm({ productNames }: { productNames: string[] }) {
  const id = useId();
  const [customerName, setCustomerName] = useState("");
  const [productPurchased, setProductPurchased] = useState("");
  const [rating, setRating] = useState(5);
  const [description, setDescription] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    if (customerName.trim().length < 2) {
      setStatus("error");
      setMessage("Please enter your name (2–80 characters).");
      return;
    }
    if (!productPurchased) {
      setStatus("error");
      setMessage("Please select the product you purchased.");
      return;
    }
    if (description.trim().length < 10) {
      setStatus("error");
      setMessage("Please write at least 10 characters about your experience.");
      return;
    }
    if (!consent) {
      setStatus("error");
      setMessage("Please confirm this is your own honest review.");
      return;
    }

    const form = event.currentTarget;
    const honeypot = String(new FormData(form).get("website") ?? "");

    setStatus("loading");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customerName.trim(),
          productPurchased,
          rating,
          description: description.trim(),
          consent,
          website: honeypot,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { message?: string };
      if (!response.ok) {
        throw new Error(result.message ?? "Unable to submit your review.");
      }
      setStatus("success");
      setMessage(
        result.message ??
          "Thank you — your review was submitted and will appear after it has been reviewed and approved.",
      );
      setCustomerName("");
      setProductPurchased("");
      setRating(5);
      setDescription("");
      setConsent(false);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Please try again.");
    }
  }

  return (
    <div>
      <h3 className="font-display text-xl font-semibold text-forest sm:text-2xl">
        Share your experience
      </h3>
      <p className="mt-1.5 text-sm leading-6 text-muted">
        Tried Real Sweetener? Tell us about it. Reviews are checked before they are
        published, and sample or invented reviews are never shown.
      </p>

      <form onSubmit={onSubmit} className="mt-5 grid gap-3.5" noValidate>
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="sr-only"
        />
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${id}-name`}
              className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted"
            >
              Your name
            </label>
            <input
              id={`${id}-name`}
              type="text"
              autoComplete="name"
              value={customerName}
              onChange={(event) => {
                setCustomerName(event.target.value);
                if (status === "error") setStatus("idle");
              }}
              placeholder="Display name"
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor={`${id}-product`}
              className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted"
            >
              Product purchased
            </label>
            <select
              id={`${id}-product`}
              value={productPurchased}
              onChange={(event) => {
                setProductPurchased(event.target.value);
                if (status === "error") setStatus("idle");
              }}
              className={inputClass}
            >
              <option value="">Select a product</option>
              {productNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <p className="mb-1.5 text-xs font-bold uppercase tracking-[0.08em] text-muted">
            Rating
          </p>
          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Rating">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                aria-label={`${value} star${value === 1 ? "" : "s"}`}
                aria-pressed={rating === value}
                className="grid size-11 place-items-center rounded-full text-forest transition hover:bg-sage/60"
              >
                <Star
                  className={`size-6 ${
                    value <= rating ? "fill-amber text-amber" : "fill-transparent text-sand"
                  }`}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
              </button>
            ))}
            <span className="ml-1 text-sm font-semibold text-forest">{rating} / 5</span>
          </div>
        </div>

        <div>
          <label
            htmlFor={`${id}-description`}
            className="mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted"
          >
            Your review
          </label>
          <textarea
            id={`${id}-description`}
            rows={4}
            maxLength={1500}
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              if (status === "error") setStatus("idle");
            }}
            placeholder="What did you think of the product? How did you use it?"
            className={`${inputClass} min-h-28`}
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-5 text-muted">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) => {
              setConsent(event.target.checked);
              if (status === "error") setStatus("idle");
            }}
            className="mt-0.5 size-4 shrink-0 accent-forest"
          />
          I confirm this is my own honest review and I agree to it being published after
          approval.
        </label>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-muted">
            Approved reviews appear on this page and on the matching product page.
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
            Submit review
          </button>
        </div>

        {status === "error" ? (
          <p role="alert" className="text-xs text-red-700">
            {message}
          </p>
        ) : null}
        {status === "success" ? (
          <p
            role="status"
            className="flex items-start gap-2 rounded-xl bg-sage px-4 py-3 text-xs text-forest"
          >
            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-moss" aria-hidden="true" />
            {message}
          </p>
        ) : null}
      </form>
    </div>
  );
}
