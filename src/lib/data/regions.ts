export const REVIEW_REGIONS = ["South India", "Central India"] as const;
export type ReviewRegion = (typeof REVIEW_REGIONS)[number];

export const REGION_STATES: Record<ReviewRegion, readonly string[]> = {
  "South India": ["Tamil Nadu", "Kerala", "Karnataka", "Andhra Pradesh", "Telangana"],
  "Central India": ["Madhya Pradesh", "Chhattisgarh"],
};

export const STATE_CITIES = {
  "Tamil Nadu": [
    "Chennai",
    "Madurai",
    "Coimbatore",
    "Trichy",
    "Salem",
    "Tirunelveli",
    "Erode",
    "Thanjavur",
    "Dindigul",
  ],
  Kerala: ["Kochi", "Thrissur", "Kozhikode", "Thiruvananthapuram", "Palakkad"],
  Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Davanagere"],
  "Andhra Pradesh": ["Vijayawada", "Visakhapatnam", "Tirupati", "Guntur"],
  Telangana: ["Hyderabad", "Warangal", "Karimnagar", "Nizamabad"],
  "Madhya Pradesh": ["Bhopal", "Indore", "Jabalpur", "Gwalior", "Ujjain", "Sagar"],
  Chhattisgarh: ["Raipur", "Bilaspur", "Bhilai", "Durg"],
} as const;

export type ReviewState = keyof typeof STATE_CITIES;

export const REVIEW_STATES = Object.keys(STATE_CITIES) as ReviewState[];

export function isReviewRegion(value: string): value is ReviewRegion {
  return (REVIEW_REGIONS as readonly string[]).includes(value);
}

export function isReviewState(value: string): value is ReviewState {
  return Object.prototype.hasOwnProperty.call(STATE_CITIES, value);
}

export function citiesForState(state: string): string[] {
  if (!isReviewState(state)) return [];
  return [...STATE_CITIES[state]];
}

export function regionForState(state: string): ReviewRegion | null {
  for (const region of REVIEW_REGIONS) {
    if (REGION_STATES[region].includes(state)) return region;
  }
  return null;
}

export function statesForRegion(region: ReviewRegion | "all"): string[] {
  if (region === "all") return [...REVIEW_STATES];
  return [...REGION_STATES[region]];
}

export function isValidReviewLocation(city: string, state: string): boolean {
  if (!isReviewState(state)) return false;
  return (STATE_CITIES[state] as readonly string[]).includes(city.trim());
}

export function reviewLocation(city: string, state: string): string {
  return [city.trim(), state.trim()].filter(Boolean).join(", ");
}
