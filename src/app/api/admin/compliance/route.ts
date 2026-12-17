import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import type { ComplianceSection } from "@/lib/types";
import {
  isAdminAuthenticated,
  isSameOrigin,
} from "@/lib/server/admin-auth";
import {
  applyComplianceUpdate,
  ComplianceValidationError,
  getComplianceData,
} from "@/lib/server/compliance-store";

export const dynamic = "force-dynamic";

const SECTIONS: ComplianceSection[] = [
  "licence",
  "certifications",
  "reviews",
  "faqs",
  "claims",
  "products",
];

const NO_STORE = { "Cache-Control": "no-store" };

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }
  return NextResponse.json({ data: getComplianceData() }, { headers: NO_STORE });
}

export async function PUT(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Request origin is not allowed." }, { status: 403 });
  }
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json({ message: "Expected a JSON request." }, { status: 415 });
  }

  let payload: { section?: unknown; value?: unknown; summary?: unknown };
  try {
    payload = (await request.json()) as typeof payload;
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }

  const section = payload.section;
  if (typeof section !== "string" || !SECTIONS.includes(section as ComplianceSection)) {
    return NextResponse.json({ message: "Unknown compliance section." }, { status: 400 });
  }

  try {
    const data = applyComplianceUpdate(
      section as ComplianceSection,
      payload.value,
      typeof payload.summary === "string" ? payload.summary : undefined,
    );
    revalidatePath("/", "layout");
    return NextResponse.json({ data }, { headers: NO_STORE });
  } catch (error) {
    if (error instanceof ComplianceValidationError) {
      return NextResponse.json({ message: error.message }, { status: 400, headers: NO_STORE });
    }
    console.error("[admin/compliance] Failed to update compliance data.", error);
    return NextResponse.json(
      { message: "Unable to save changes right now. Please try again." },
      { status: 500, headers: NO_STORE },
    );
  }
}
