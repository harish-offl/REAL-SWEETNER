import fs from "node:fs";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/server/admin-auth";
import { resolveUpload } from "@/lib/server/compliance-store";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "Unauthorized." }, { status: 401 });
  }
  const { name } = await params;
  const upload = resolveUpload(name);
  if (!upload) {
    return NextResponse.json({ message: "Document not found." }, { status: 404 });
  }
  const data = fs.readFileSync(upload.filePath);
  return new NextResponse(new Uint8Array(data), {
    headers: {
      "Content-Type": upload.mime,
      "Content-Length": String(data.length),
      "Content-Disposition": `inline; filename="${upload.filename}"`,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
