import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "data", "reviews", "monk-200-reviews.json");
const TARGET = path.join(ROOT, "data", "compliance.json");

const PRODUCT_ID_MAP = {
  "The Monk by Real Sweetener – Drops 10ml": "p-drops-30",
  "The Monk by Real Sweetener – Powder 250g": "p-powder-250",
  "The Monk by Real Sweetener – Everyday Sachets": "p-sachet-100",
  "The Monk by Real Sweetener – Powder Jar 500g": "p-jar-500",
  "The Monk by Real Sweetener – Drops Refill 60ml": "p-drops-60",
};

const source = JSON.parse(fs.readFileSync(SOURCE, "utf8"));
const records = Array.isArray(source) ? source : source.reviews ?? [];
if (records.length !== 200) {
  throw new Error(`Expected 200 records, got ${records.length}`);
}

const compliance = JSON.parse(fs.readFileSync(TARGET, "utf8"));

const existingIds = new Set((compliance.reviews || []).map((r) => r.id));
const added = [];
let skipped = 0;

for (const r of records) {
  if (existingIds.has(r.id)) {
    skipped += 1;
    continue;
  }
  added.push({
    id: r.id,
    customerName: r.name,
    customerCity: r.city,
    customerState: r.state,
    language: r.language,
    productPurchased: r.product,
    productId: PRODUCT_ID_MAP[r.product] || null,
    reviewTitle: r.title,
    description: r.description,
    rating: r.rating,
    reviewDate: r.reviewDate,
    verifiedPurchase: false,
    status: "pending",
    customerEmail: null,
    imageUrl: null,
  });
  existingIds.add(r.id);
}

compliance.reviews = [...(compliance.reviews || []), ...added];
compliance.updatedAt = new Date().toISOString();

fs.writeFileSync(TARGET, `${JSON.stringify(compliance, null, 2)}\n`, "utf8");

console.log(`Added ${added.length} reviews to compliance store (skipped ${skipped} already present).`);
console.log(`Total reviews now: ${compliance.reviews.length}`);
console.log(`Pending: ${compliance.reviews.filter((r) => r.status === "pending").length}`);
console.log(`Approved: ${compliance.reviews.filter((r) => r.status === "APPROVED").length}`);
