# Review fixture dataset (test and content preparation only)

This folder contains **200 synthetic review records** used only for layout, filtering, pagination, language rendering and content-preparation testing.

These records are **not customer feedback** and must never be:

- imported into `data/compliance.json` or `public.customer_reviews`;
- displayed on the storefront or counted in review statistics;
- used to support a "4,800+ reviews" or any other customer claim;
- used for purchase-verification badges.

Every record has `fixtureOnly: true`, `status: "FIXTURE_NOT_FOR_PUBLICATION"`, `verifiedPurchase: false`, and no customer email address. The application does not import anything from this folder.

## Files

- `all.json` — all 200 records.
- `manifest.json` — counts and file index.
- `by-region/south-india.json` — 160 records.
- `by-region/central-india.json` — 40 records.
- `by-language/{tamil,thanglish,english,kannada,malayalam,telugu}.json` — language splits.

## Distribution

| State | Region | Records |
| --- | --- | --- |
| Tamil Nadu | South India | 55 |
| Kerala | South India | 30 |
| Karnataka | South India | 35 |
| Andhra Pradesh | South India | 20 |
| Telangana | South India | 20 |
| Madhya Pradesh | Central India | 30 |
| Chhattisgarh | Central India | 10 |

| Language | Records |
| --- | --- |
| Tamil | 35 |
| Thanglish | 35 |
| English | 50 |
| Kannada | 25 |
| Malayalam | 25 |
| Telugu | 30 |

Products use the storefront's real product identifiers: `Real Sweetener Drops` (`p-drops-30`) and `Real Sweetener Powder` (`p-powder-250`).

## Regenerate

```bash
node scripts/generate-review-fixtures.mjs
```

The script asserts every regional, state, language and product count before writing files.

Production review display remains connected only to approved customer submissions stored through `src/lib/server/compliance-store.ts`.
