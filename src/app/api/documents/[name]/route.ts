import fs from "node:fs";
import { NextResponse } from "next/server";
import {
  getPublicCertifications,
  isLicencePublic,
} from "@/lib/compliance";
import {
  getComplianceData,
  resolveUpload,
} from "@/lib/server/compliance-store";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const data = getComplianceData();

  const licenceAllows =
    isLicencePublic(data.licence) && data.licence.documentUrl === name;
  const certAllows = getPublicCertifications(data.certifications).some(
    (cert) => cert.documentUrl === name,
  );
  if (!licenceAllows && !certAllows) {
    return NextResponse.json({ message: "Document not found." }, { status: 404 });
  }

  const upload = resolveUpload(name);
  if (!upload) {
    return NextResponse.json({ message: "Document not found." }, { status: 404 });
  }
  const buffer = fs.readFileSync(upload.filePath);
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": upload.mime,
      "Content-Length": String(buffer.length),
      "Content-Disposition": `inline; filename="${upload.filename}"`,
      "Cache-Control": "public, max-age=0, must-revalidate",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
