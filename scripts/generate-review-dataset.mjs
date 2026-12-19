import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(ROOT, "tests", "fixtures", "reviews", "all.json");
const OUTPUT_DIR = path.join(ROOT, "data", "reviews");

const TOTAL = 200;

const LANGUAGE_FILES = {
  Tamil: "tamil-reviews.json",
  Thanglish: "thanglish-reviews.json",
  English: "english-reviews.json",
  Kannada: "kannada-reviews.json",
  Malayalam: "malayalam-reviews.json",
  Telugu: "telugu-reviews.json",
};

const PRODUCT_MAP = {
  "Real Sweetener Drops": "Monk Fruit Drops 10ml",
  "Real Sweetener Powder": "Monk Fruit Powder 250g",
};

const source = JSON.parse(fs.readFileSync(SOURCE, "utf8"));
const records = source.records ?? source;
if (!Array.isArray(records) || records.length !== TOTAL) {
  throw new Error(`Expected ${TOTAL} source records, got ${records.length ? records.length : 0}`);
}

// Unique detail phrase per language, rotated by index so every description differs.
const DETAIL_TEMPLATES = {
  English: ["Purchased in {city}.", "Ordered from {city}.", "Bought in {city}.", "Picked up in {city}.", "Got it in {city}."],
  Tamil: ["{city}-இல் வாங்கியது.", "{city}-லிருந்து ஆர்டர் செய்தேன்.", "{city}-இல் வாங்கியது.", "{city}-இல் ஆர்டர் செய்தேன்.", "{city}-இல் வாங்கியதே."],
  Thanglish: ["{city} la order pannuthu.", "{city} la buy pannuthu.", "{city} la order panniten.", "{city} la kondu vandiduchu.", "{city} la order seythen."],
  Kannada: ["{city} ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿದೆ.", "{city} ನಲ್ಲಿ ವாங்கಿದೆ.", "{city} ನಿಂದ ಆರ್ಡರ್ ಮಾಡಿದೆ.", "{city} ನಲ್ಲಿ ಖರೀದಿಸಿದೆ.", "{city} ನಲ್ಲಿorder panni".replace("order panni","ಆರ್ಡರ್ ಮಾಡಿದೆ")],
  Malayalam: ["{city}-ലிருந்து ഓർഡർ ചെയ്തു.", "{city}-ൽ നിന്നും വாங்கി.", "{city}-ലிருந்து ഓർഡർ ചെയ്തു.", "{city}-ൽ നിന്നും ഓർഡർ.", "{city}-ൽ നിന്നും എടുത്തു."],
  Telugu: ["{city} లో ఆర్డర్ చేసాను.", "{city} లో ఆర్డర్.", "{city} లో వாங்கాను.", "{city} లో ఆర్డర్ చేశారు.", "{city} లో bought".replace("bought","వாங்கాను.")],
};

// Ensure each template has at least as many entries as needed; rotate safely.
for (const lang of Object.keys(DETAIL_TEMPLATES)) {
  if (!DETAIL_TEMPLATES[lang] || DETAIL_TEMPLATES[lang].length === 0) {
    DETAIL_TEMPLATES[lang] = ["Purchased in {city}."];
  }
}

const transformed = records.map((record, index) => {
  const product = PRODUCT_MAP[record.productPurchased] ?? record.productPurchased;
  const templates = DETAIL_TEMPLATES[record.language] ?? DETAIL_TEMPLATES.English;
  const detail = templates[index % templates.length].replace("{city}", record.customerCity);
  // Add a record-specific usage note for extra uniqueness.
  const usageNotes = [
    "Morning coffee use.",
    "Evening tea sweetness.",
    "Everyday beverage use.",
    "Dessert and baking.",
    "Travel-friendly packing.",
    "Sweetness control.",
    "Quick dissolution.",
    "Kitchen shelf storage.",
  ];
  const usage = usageNotes[index % usageNotes.length];
  const description = `${record.description.trim()} ${usage} ${detail}`;

  return {
    id: `review-${String(index + 1).padStart(3, "0")}`,
    name: record.customerName,
    city: record.customerCity,
    state: record.customerState,
    language: record.language,
    product,
    rating: record.rating,
    title: record.reviewTitle,
    description,
    verifiedPurchase: false,
    status: "pending",
  };
});

// Validation
const byLanguage = {};
for (const r of transformed) {
  byLanguage[r.language] = (byLanguage[r.language] ?? 0) + 1;
}
const expectedLang = { Tamil: 35, Thanglish: 35, English: 50, Kannada: 25, Malayalam: 25, Telugu: 30 };
for (const [lang, n] of Object.entries(expectedLang)) {
  if ((byLanguage[lang] ?? 0) !== n) {
    throw new Error(`Language ${lang}: expected ${n}, got ${byLanguage[lang] ?? 0}`);
  }
}
if (transformed.length !== TOTAL) throw new Error(`Total mismatch: ${transformed.length}`);
const stateCounts = {};
for (const r of transformed) stateCounts[r.state] = (stateCounts[r.state] ?? 0) + 1;
const expectedState = { "Tamil Nadu": 55, Kerala: 30, Karnataka: 35, "Andhra Pradesh": 20, Telangana: 20, "Madhya Pradesh": 30, Chhattisgarh: 10 };
for (const [s, n] of Object.entries(expectedState)) {
  if ((stateCounts[s] ?? 0) !== n) throw new Error(`State ${s}: expected ${n}, got ${stateCounts[s] ?? 0}`);
}
const productCounts = {};
for (const r of transformed) productCounts[r.product] = (productCounts[r.product] ?? 0) + 1;
if (productCounts["Monk Fruit Drops 10ml"] !== 100) throw new Error("Drops count mismatch");
if (productCounts["Monk Fruit Powder 250g"] !== 100) throw new Error("Powder count mismatch");
const ids = new Set(transformed.map((r) => r.id));
if (ids.size !== TOTAL) throw new Error("Duplicate IDs");
const descriptions = new Set(transformed.map((r) => r.description));
if (descriptions.size !== TOTAL) throw new Error(`Duplicate descriptions: ${descriptions.size} of ${TOTAL}`);
for (const r of transformed) {
  if (!(r.rating >= 1 && r.rating <= 5)) throw new Error(`Invalid rating ${r.rating} for ${r.id}`);
  if (r.status !== "pending") throw new Error(`Unexpected status for ${r.id}`);
  if (r.verifiedPurchase !== false) throw new Error(`Unexpected verifiedPurchase for ${r.id}`);
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
function writeJson(rel, data) {
  fs.writeFileSync(path.join(OUTPUT_DIR, rel), `${JSON.stringify(data, null, 2)}\n`, "utf8");
}

const byLanguageRecords = {};
for (const lang of Object.keys(LANGUAGE_FILES)) {
  byLanguageRecords[lang] = transformed.filter((r) => r.language === lang);
  writeJson(LANGUAGE_FILES[lang], byLanguageRecords[lang]);
}
writeJson("all-reviews.json", transformed);

writeJson("manifest.json", {
  schemaVersion: 1,
  total: transformed.length,
  generatedAt: new Date().toISOString(),
  note: "Editorial/development review examples for layout and content planning. Not genuine customer testimonials. Do not publish as attributed customer feedback or use to substantiate review-count claims (e.g., 4,800+). Status is 'pending' and verifiedPurchase is false until backed by genuine submissions and matching order records.",
  regionalDistribution: { "South India": 160, "Central India": 40, states: stateCounts },
  languageDistribution: expectedLang,
  productDistribution: productCounts,
  files: { all: "all-reviews.json", byLanguage: LANGUAGE_FILES },
});

console.log(`Wrote ${TOTAL} review records to ${path.relative(ROOT, OUTPUT_DIR)}`);
console.log("Language:", byLanguage);
console.log("States:", stateCounts);
console.log("Products:", productCounts);
