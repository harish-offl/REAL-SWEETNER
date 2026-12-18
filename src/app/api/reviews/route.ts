import { NextResponse } from "next/server";
import { isSameOrigin, getClientKey } from "@/lib/server/admin-auth";
import {
  ComplianceValidationError,
  submitCustomerReview,
} from "@/lib/server/compliance-store";
import { storefrontProducts } from "@/lib/data/products";

export const dynamic = "force-dynamic";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_SUBMISSIONS = 5;
const submissions = new Map<string, { count: number; resetAt: number }>();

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

  let payload: {
    customerName?: unknown;
    productPurchased?: unknown;
    rating?: unknown;
    description?: unknown;
    consent?: unknown;
    website?: unknown;
  };
  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return NextResponse.json({ ok: true, message: "Thank you for your review." });
  }

  const customerName =
    typeof payload.customerName === "string" ? payload.customerName.trim() : "";
  const productPurchased =
    typeof payload.productPurchased === "string" ? payload.productPurchased.trim() : "";
  const rating = Number(payload.rating);
  const description =
    typeof payload.description === "string" ? payload.description.trim() : "";
  const consent = payload.consent === true;

  if (!consent) {
    return NextResponse.json(
      { message: "Please confirm this is your own honest review." },
      { status: 400 },
    );
  }

  const allowedProducts = new Set(storefrontProducts.map((product) => product.name));
  if (!allowedProducts.has(productPurchased)) {
    return NextResponse.json(
      { message: "Please select a product from the list." },
      { status: 400 },
    );
  }

  try {
    submitCustomerReview({
      customerName,
      productPurchased,
      rating,
      description,
    });
  } catch (error) {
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
