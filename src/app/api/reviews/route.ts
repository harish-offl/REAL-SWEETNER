import { NextResponse } from "next/server";
import { isSameOrigin, getClientKey } from "@/lib/server/admin-auth";
import {
  ComplianceValidationError,
  DuplicateReviewError,
  isDuplicateReviewSubmission,
  saveReviewImage,
  submitCustomerReview,
} from "@/lib/server/compliance-store";
import { storefrontProducts } from "@/lib/data/products";
import { isReviewLanguage } from "@/lib/data/languages";
import { isValidReviewLocation, isReviewState } from "@/lib/data/regions";

export const dynamic = "force-dynamic";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS = 5;
const submissions = new Map<string, { count: number; resetAt: number }>();

type RawPayload = {
  customerName?: unknown;
  customerEmail?: unknown;
  customerCity?: unknown;
  customerState?: unknown;
  language?: unknown;
  productPurchased?: unknown;
  rating?: unknown;
  reviewTitle?: unknown;
  description?: unknown;
  consent?: unknown;
  website?: unknown;
};

function isRateLimited(key: string): boolean {
  const entry = submissions.get(key);
  if (!entry) return false;
  if (Date.now() > entry.resetAt) {
    submissions.delete(key);
    return false;
  }
  return entry.count >= MAX_SUBMISSIONS;
}

function recordSubmission(key: string): void {
  const entry = submissions.get(key);
  if (!entry || Date.now() > entry.resetAt) {
    submissions.set(key, { count: 1, resetAt: Date.now() + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

function readText(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Request origin is not allowed." }, { status: 403 });
  }

  const clientKey = getClientKey(request);
  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { message: "Too many review submissions. Please try again later." },
      { status: 429 },
    );
  }

  const contentType = request.headers.get("content-type") ?? "";
  let payload: RawPayload;
  let imageFile: File | null = null;

  try {
    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      payload = {
        customerName: form.get("customerName"),
        customerEmail: form.get("customerEmail"),
        customerCity: form.get("customerCity"),
        customerState: form.get("customerState"),
        language: form.get("language"),
        productPurchased: form.get("productPurchased"),
        rating: form.get("rating"),
        reviewTitle: form.get("reviewTitle"),
        description: form.get("description"),
        consent: form.get("consent"),
        website: form.get("website"),
      };
      const file = form.get("image");
      if (file instanceof File && file.size > 0) imageFile = file;
    } else {
      payload = (await request.json()) as RawPayload;
    }
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return NextResponse.json({ ok: true, message: "Thank you for your review." });
  }

  const customerName = readText(payload.customerName);
  const customerEmail = readText(payload.customerEmail);
  const customerCity = readText(payload.customerCity);
  const customerState = readText(payload.customerState);
  const language = readText(payload.language);
  const productPurchased = readText(payload.productPurchased);
  const reviewTitle = readText(payload.reviewTitle);
  const rating = Number(payload.rating);
  const description = readText(payload.description);
  const consent = payload.consent === true || payload.consent === "true";

  if (!consent) {
    return NextResponse.json(
      { message: "Please confirm this is your own honest review." },
      { status: 400 },
    );
  }

  if (!isReviewState(customerState) || !isValidReviewLocation(customerCity, customerState)) {
    return NextResponse.json(
      { message: "Please select a valid state and city from the list." },
      { status: 400 },
    );
  }

  if (!isReviewLanguage(language)) {
    return NextResponse.json(
      { message: "Please select the language of your review." },
      { status: 400 },
    );
  }

  const product = storefrontProducts.find(
    (item) => item.name === productPurchased,
  );
  if (!product) {
    return NextResponse.json(
      { message: "Please select a product from the list." },
      { status: 400 },
    );
  }

  if (
    isDuplicateReviewSubmission({
      customerEmail,
      productPurchased,
      rating,
      description,
    })
  ) {
    return NextResponse.json(
      {
        message:
          "It looks like you have already submitted this review. Please wait for moderation before sending it again.",
      },
      { status: 409 },
    );
  }

  let imageUrl: string | null = null;
  if (imageFile) {
    try {
      const upload = await saveReviewImage(imageFile);
      imageUrl = `/api/reviews/image/${upload.filename}`;
    } catch (error) {
      if (error instanceof ComplianceValidationError) {
        return NextResponse.json({ message: error.message }, { status: 400 });
      }
      console.error("[reviews] Failed to store review image.", error);
      return NextResponse.json(
        { message: "Unable to upload your image right now. Please try again." },
        { status: 500 },
      );
    }
  }

  try {
    submitCustomerReview({
      customerName,
      customerEmail,
      customerCity,
      customerState,
      language,
      productPurchased,
      productId: product.id,
      rating,
      reviewTitle,
      description,
      imageUrl,
    });
  } catch (error) {
    if (error instanceof DuplicateReviewError) {
      return NextResponse.json({ message: error.message }, { status: 409 });
    }
    if (error instanceof ComplianceValidationError) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    console.error("[reviews] Failed to store review submission.", error);
    return NextResponse.json(
      { message: "Unable to submit your review right now. Please try again." },
      { status: 500 },
    );
  }

  recordSubmission(clientKey);
  return NextResponse.json(
    {
      ok: true,
      message:
        "Thank you — your review was submitted and will appear after it has been reviewed and approved.",
    },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}
