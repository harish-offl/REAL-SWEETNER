import { NextResponse } from "next/server";
import {
  getAdminIdentity,
  isSameOrigin,
} from "@/lib/server/admin-auth";
import {
  ComplianceValidationError,
  saveUpload,
} from "@/lib/server/compliance-store";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ message: "Request origin is not allowed." }, { status: 403 });
  }
  const admin = await getAdminIdentity();
  if (!admin) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }
  if (admin.role !== "super_admin" && admin.role !== "content_manager") {
    return NextResponse.json(
      { message: "You do not have permission to upload files." },
      { status: 403 },
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ message: "Invalid upload request." }, { status: 400 });
  }
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ message: "No file was uploaded." }, { status: 400 });
  }

  try {
    const stored = await saveUpload(file);
    return NextResponse.json(
      { ok: true, upload: stored },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    if (error instanceof ComplianceValidationError) {
      return NextResponse.json({ message: error.message }, { status: 400 });
    }
    console.error("[admin/uploads] Failed to store upload.", error);
    return NextResponse.json({ message: "Unable to upload the file right now." }, { status: 500 });
  }
}
