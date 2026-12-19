export const REVIEW_LANGUAGES = [
  "Tamil",
  "Thanglish",
  "English",
  "Kannada",
  "Malayalam",
  "Telugu",
] as const;

export type ReviewLanguage = (typeof REVIEW_LANGUAGES)[number];

export const DEFAULT_REVIEW_LANGUAGE: ReviewLanguage = "English";

export function isReviewLanguage(value: unknown): value is ReviewLanguage {
  return (
    typeof value === "string" &&
    (REVIEW_LANGUAGES as readonly string[]).includes(value)
  );
}
