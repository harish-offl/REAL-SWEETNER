import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import type { AdminRole, ComplianceSection } from "@/lib/types";
import {
  getAdminIdentity,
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
  "notificationSettings",
];

const SECTION_ROLES: Record<ComplianceSection, readonly AdminRole[]> = {
  licence: ["super_admin", "content_manager"],
  certifications: ["super_admin", "content_manager"],
  reviews: ["super_admin", "review_manager"],
  faqs: ["super_admin", "content_manager"],
  claims: ["super_admin", "content_manager"],
  products: ["super_admin", "content_manager"],
  notificationSettings: ["super_admin", "content_manager"],
};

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
  const admin = await getAdminIdentity();
  if (!admin) {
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
  const complianceSection = section as ComplianceSection;
  if (!SECTION_ROLES[complianceSection].includes(admin.role)) {
    return NextResponse.json(
      { message: "You do not have permission to update this section." },
      { status: 403, headers: NO_STORE },
    );
  }

  try {
    const data = applyComplianceUpdate(
      complianceSection,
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
