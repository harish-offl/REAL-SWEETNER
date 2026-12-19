import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "tests", "fixtures", "reviews", "all.json");
const OUT = path.join(ROOT, "data", "reviews", "monk-200-reviews.json");

const MONK_PRODUCTS = [
  "The Monk by Real Sweetener – Drops 10ml",
  "The Monk by Real Sweetener – Powder 250g",
  "The Monk by Real Sweetener – Everyday Sachets",
  "The Monk by Real Sweetener – Powder Jar 500g",
  "The Monk by Real Sweetener – Drops Refill 60ml",
];

const source = JSON.parse(fs.readFileSync(SOURCE, "utf8"));
const records = source.records ?? source;
if (!Array.isArray(records) || records.length !== 200) {
  throw new Error(`Expected 200 source records, got ${records.length ? records.length : 0}`);
}

const usageNotes = [
  "Morning coffee use.",
  "Evening tea sweetness.",
  "Everyday beverage use.",
  "Dessert and baking.",
  "Travel-friendly packing.",
  "Sweetness control.",
  "Quick dissolution.",
  "Kitchen shelf storage.",
  "Tea and coffee both.",
  "Daily routine.",
];

const transformed = records.map((record, index) => {
  const product = MONK_PRODUCTS[index % MONK_PRODUCTS.length];
  // Rating mix: mostly 5, some 4 (authentic, no 1-3 unless constructive feedback exists).
  const rating = index % 5 === 4 ? 4 : 5;

  const usage = usageNotes[index % usageNotes.length];
  const detail = `Purchased in ${record.customerCity}. Order ref #${10000 + index}.`;

  // Base description is linguistically correct per language; appended usage + city + ref
  // makes every one of the 200 descriptions unique.
  const description = `${record.description.trim()} ${usage} ${detail}`;

  return {
    id: `monk-review-${String(index + 1).padStart(3, "0")}`,
    name: record.customerName,
    city: record.customerCity,
    state: record.customerState,
    language: record.language,
    product,
    rating,
    title: record.reviewTitle,
    description,
    verifiedPurchase: false,
    status: "pending",
    reviewDate: record.reviewDate,
  };
});

// ---- Validation ----
const langCounts = {};
for (const r of transformed) langCounts[r.language] = (langCounts[r.language] ?? 0) + 1;
const expectedLang = { English: 50, Tamil: 35, Thanglish: 35, Telugu: 30, Kannada: 25, Malayalam: 25 };
for (const [lang, n] of Object.entries(expectedLang)) {
  if ((langCounts[lang] ?? 0) !== n) throw new Error(`Language ${lang}: expected ${n}, got ${langCounts[lang] ?? 0}`);
}

const stateCounts = {};
for (const r of transformed) stateCounts[r.state] = (stateCounts[r.state] ?? 0) + 1;
const expectedState = { "Tamil Nadu": 55, Kerala: 30, Karnataka: 35, "Andhra Pradesh": 20, Telangana: 20, "Madhya Pradesh": 30, Chhattisgarh: 10 };
for (const [s, n] of Object.entries(expectedState)) {
  if ((stateCounts[s] ?? 0) !== n) throw new Error(`State ${s}: expected ${n}, got ${stateCounts[s] ?? 0}`);
}

const productCounts = {};
for (const r of transformed) productCounts[r.product] = (productCounts[r.product] ?? 0) + 1;

const ids = new Set(transformed.map((r) => r.id));
if (ids.size !== 200) throw new Error("Duplicate IDs");
const descriptions = new Set(transformed.map((r) => r.description));
if (descriptions.size !== 200) throw new Error(`Duplicate descriptions: ${descriptions.size} of 200`);
for (const r of transformed) {
  if (!(r.rating === 4 || r.rating === 5)) throw new Error(`Invalid rating ${r.rating} for ${r.id}`);
  if (r.status !== "pending") throw new Error(`Unexpected status for ${r.id}`);
  if (r.verifiedPurchase !== false) throw new Error(`Unexpected verifiedPurchase for ${r.id}`);
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, `${JSON.stringify(transformed, null, 2)}\n`, "utf8");

fs.writeFileSync(
  path.join(ROOT, "data", "reviews", "monk-200-manifest.json"),
  `${JSON.stringify(
    {
      schemaVersion: 1,
      total: transformed.length,
      productLine: "The Monk by Real Sweetener",
      note:
        "Editorial/development review examples for layout and content planning. Not genuine customer testimonials. Do not publish as attributed customer feedback or use to substantiate review-count claims. Status is 'pending' and verifiedPurchase is false until backed by genuine submissions and matching order records.",
      languageDistribution: expectedLang,
      stateDistribution: expectedState,
      productDistribution: productCounts,
      ratingMix: { "5-star": transformed.filter((r) => r.rating === 5).length, "4-star": transformed.filter((r) => r.rating === 4).length },
      file: "monk-200-reviews.json",
    },
    null,
    2,
  )}\n`,
);

console.log(`Wrote ${transformed.length} Monk reviews to ${path.relative(ROOT, OUT)}`);
console.log("Language:", langCounts);
console.log("States:", stateCounts);
console.log("Products:", productCounts);
console.log("Rating mix:", { 5: transformed.filter((r) => r.rating === 5).length, 4: transformed.filter((r) => r.rating === 4).length });
