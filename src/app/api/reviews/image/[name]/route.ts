import fs from "node:fs";
import { NextResponse } from "next/server";
import {
  getComplianceData,
  resolveReviewImage,
} from "@/lib/server/compliance-store";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const imageUrl = `/api/reviews/image/${name}`;

  const data = getComplianceData();
  const isPublished = data.reviews.some(
    (review) => review.status === "APPROVED" && review.imageUrl === imageUrl,
  );
  if (!isPublished) {
    return NextResponse.json({ message: "Image not found." }, { status: 404 });
  }

  const upload = resolveReviewImage(name);
  if (!upload) {
    return NextResponse.json({ message: "Image not found." }, { status: 404 });
  }

  const buffer = fs.readFileSync(upload.filePath);
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": upload.mime,
      "Content-Length": String(buffer.length),
      "Cache-Control": "public, max-age=86400, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
