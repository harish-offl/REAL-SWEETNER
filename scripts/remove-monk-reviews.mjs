import fs from "node:fs";
import path from "node:path";

const TARGET = path.join("data", "compliance.json");
const compliance = JSON.parse(fs.readFileSync(TARGET, "utf8"));

const toRemove = new Set(["monk-review-001", "monk-review-002"]);
const before = compliance.reviews.length;
compliance.reviews = compliance.reviews.filter((r) => !toRemove.has(r.id));
compliance.updatedAt = new Date().toISOString();

fs.writeFileSync(TARGET, `${JSON.stringify(compliance, null, 2)}\n`, "utf8");

console.log(`Removed ${before - compliance.reviews.length} review(s).`);
console.log(`Total reviews now: ${compliance.reviews.length}`);
console.log(`APPROVED: ${compliance.reviews.filter((r) => r.status === "APPROVED").length}`);
console.log(`PENDING: ${compliance.reviews.filter((r) => r.status === "pending").length}`);
