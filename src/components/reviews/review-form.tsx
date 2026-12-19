"use client";

import Image from "next/image";
import { CheckCircle2, ImagePlus, Loader2, Send, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import PeekRating from "@/components/ui/PeekRating";
import {
  citiesForState,
  isValidReviewLocation,
  REVIEW_STATES,
} from "@/lib/data/regions";
import {
  isReviewLanguage,
  REVIEW_LANGUAGES,
  type ReviewLanguage,
} from "@/lib/data/languages";

const inputClass =
  "min-h-11 w-full rounded-2xl border border-line bg-white px-4 py-3 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-forest/40 disabled:opacity-60 sm:text-sm";

const labelClass =
  "mb-1.5 block text-xs font-bold uppercase tracking-[0.08em] text-muted";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const ACCEPTED_IMAGE_TYPES = ["image/png", "image/jpeg", "image/webp"];

export function ReviewForm({ productNames }: { productNames: string[] }) {
  const id = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerState, setCustomerState] = useState("");
  const [customerCity, setCustomerCity] = useState("");
  const [language, setLanguage] = useState<"" | ReviewLanguage>("");
  const [productPurchased, setProductPurchased] = useState("");
  const [rating, setRating] = useState(0);
  const [reviewTitle, setReviewTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState<{ file: File; url: string } | null>(null);
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const cityOptions = citiesForState(customerState);

  function clearError() {
    if (status === "error") setStatus("idle");
  }

  function onSelectImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      if (image) URL.revokeObjectURL(image.url);
      setImage(null);
      return;
    }
    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      setStatus("error");
      setMessage("Please upload a PNG, JPG or WebP image.");
      event.target.value = "";
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setStatus("error");
      setMessage("The image is too large. Please choose one under 4 MB.");
      event.target.value = "";
      return;
    }
    if (image) URL.revokeObjectURL(image.url);
    setImage({ file, url: URL.createObjectURL(file) });
    clearError();
  }

  function removeImage() {
    if (image) URL.revokeObjectURL(image.url);
    setImage(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "loading") return;

    if (customerName.trim().length < 2) {
      setStatus("error");
      setMessage("Please enter your name (2–80 characters).");
      return;
    }
    if (!EMAIL_PATTERN.test(customerEmail.trim())) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    if (!customerState) {
      setStatus("error");
      setMessage("Please select your state.");
      return;
    }
    if (!customerCity || !isValidReviewLocation(customerCity, customerState)) {
      setStatus("error");
      setMessage("Please select your city for the chosen state.");
      return;
    }
    if (!isReviewLanguage(language)) {
      setStatus("error");
      setMessage("Please select the language of your review.");
      return;
    }
    if (!productPurchased) {
      setStatus("error");
      setMessage("Please select the product you purchased.");
      return;
    }
    if (rating < 1 || rating > 5) {
      setStatus("error");
      setMessage("Please choose a rating from 1 to 5 stars.");
      return;
    }
    if (reviewTitle.trim().length < 3) {
      setStatus("error");
      setMessage("Please add a review title (3–100 characters).");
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

    const body = new FormData();
    body.append("customerName", customerName.trim());
    body.append("customerEmail", customerEmail.trim());
    body.append("customerState", customerState);
    body.append("customerCity", customerCity);
    body.append("language", language);
    body.append("productPurchased", productPurchased);
    body.append("rating", String(rating));
    body.append("reviewTitle", reviewTitle.trim());
    body.append("description", description.trim());
    body.append("consent", String(consent));
    body.append("website", honeypot);
    if (image) body.append("image", image.file);

    setStatus("loading");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        body,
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
      setCustomerEmail("");
      setCustomerState("");
      setCustomerCity("");
      setLanguage("");
      setProductPurchased("");
      setRating(0);
      setReviewTitle("");
      setDescription("");
      setConsent(false);
      removeImage();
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
        Tried Real Sweetener? Tell us how you used it — in tea, coffee, baking or
        everyday recipes. Write in Tamil, Thanglish, English, Kannada, Malayalam or
        Telugu. Reviews from customers across India are published after approval.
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
            <label htmlFor={`${id}-name`} className={labelClass}>
              Your name
            </label>
            <input
              id={`${id}-name`}
              type="text"
              autoComplete="name"
              value={customerName}
              onChange={(event) => {
                setCustomerName(event.target.value);
                clearError();
              }}
              placeholder="Display name"
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor={`${id}-email`} className={labelClass}>
              Email address
            </label>
            <input
              id={`${id}-email`}
              type="email"
              autoComplete="email"
              inputMode="email"
              value={customerEmail}
              onChange={(event) => {
                setCustomerEmail(event.target.value);
                clearError();
              }}
              placeholder="you@example.com"
              className={inputClass}
            />
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-state`} className={labelClass}>
              State
            </label>
            <select
              id={`${id}-state`}
              autoComplete="address-level1"
              value={customerState}
              onChange={(event) => {
                setCustomerState(event.target.value);
                setCustomerCity("");
                clearError();
              }}
              className={inputClass}
            >
              <option value="">Select state</option>
              {REVIEW_STATES.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`${id}-city`} className={labelClass}>
              City
            </label>
            <select
              id={`${id}-city`}
              autoComplete="address-level2"
              value={customerCity}
              disabled={!customerState}
              onChange={(event) => {
                setCustomerCity(event.target.value);
                clearError();
              }}
              className={inputClass}
            >
              <option value="">{customerState ? "Select city" : "Select state first"}</option>
              {cityOptions.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${id}-product`} className={labelClass}>
              Product purchased
            </label>
            <select
              id={`${id}-product`}
              value={productPurchased}
              onChange={(event) => {
                setProductPurchased(event.target.value);
                clearError();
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
          <div>
            <label htmlFor={`${id}-language`} className={labelClass}>
              Review language
            </label>
            <select
              id={`${id}-language`}
              value={language}
              onChange={(event) => {
                setLanguage(event.target.value as ReviewLanguage | "");
                clearError();
              }}
              className={inputClass}
            >
              <option value="">Select language</option>
              {REVIEW_LANGUAGES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <p className={labelClass}>Rating</p>
          <div className="flex flex-wrap items-center gap-3">
            <PeekRating
              value={rating}
              onChange={(next: number) => {
                setRating(next);
                clearError();
              }}
              size={30}
              label="Your rating"
            />
            <span className="text-sm font-semibold text-forest">
              {rating > 0 ? `${rating} / 5` : "Select a rating"}
            </span>
          </div>
        </div>

        <div>
          <label htmlFor={`${id}-title`} className={labelClass}>
            Review title
          </label>
          <input
            id={`${id}-title`}
            type="text"
            maxLength={100}
            value={reviewTitle}
            onChange={(event) => {
              setReviewTitle(event.target.value);
              clearError();
            }}
            placeholder="Sum up your experience"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor={`${id}-description`} className={labelClass}>
            Your review
          </label>
          <textarea
            id={`${id}-description`}
            rows={4}
            maxLength={1500}
            value={description}
            onChange={(event) => {
              setDescription(event.target.value);
              clearError();
            }}
            placeholder="How did you use it? Tell us about the taste, dosage, packaging, delivery or support experience."
            className={`${inputClass} min-h-28`}
          />
          <p className="mt-1 text-right text-[11px] text-muted">
            {description.length}/1500
          </p>
        </div>

        <div>
          <p className={labelClass}>Product photo (optional)</p>
          <input
            ref={fileInputRef}
            id={`${id}-image`}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={onSelectImage}
            className="sr-only"
          />
          {image ? (
            <div className="relative mt-1 w-full max-w-xs overflow-hidden rounded-2xl border border-line">
              <Image
                src={image.url}
                alt="Selected product photo preview"
                width={320}
                height={200}
                unoptimized
                className="h-36 w-full object-cover"
              />
              <button
                type="button"
                onClick={removeImage}
                aria-label="Remove selected image"
                className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-forest/85 text-white transition hover:bg-forest"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
          ) : (
            <label
              htmlFor={`${id}-image`}
              className="mt-1 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-dashed border-sand bg-cream px-4 py-2.5 text-xs font-semibold text-forest transition hover:border-forest/40"
            >
              <ImagePlus className="size-4" aria-hidden="true" />
              Add a photo
            </label>
          )}
          <p className="mt-1 text-[11px] text-muted">
            PNG, JPG or WebP, up to 4 MB. Photos are published only with approved reviews.
          </p>
        </div>

        <label className="flex items-start gap-2.5 text-xs leading-5 text-muted">
          <input
            type="checkbox"
            checked={consent}
            onChange={(event) => {
              setConsent(event.target.checked);
              clearError();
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
