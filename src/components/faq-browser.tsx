"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { FaqAccordion } from "@/components/faq-accordion";
import type { Faq, FaqCategory } from "@/lib/types";

const categories: (FaqCategory | "All")[] = [
  "All",
  "Products",
  "Usage",
  "Orders",
  "Shipping",
  "Support",
];

export function FaqBrowser({ items }: { items: Faq[] }) {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    for (const faq of items) {
      map.set(faq.category, (map.get(faq.category) ?? 0) + 1);
    }
    return map;
  }, [items]);

  const visibleCategories = categories.filter(
    (item) => item === "All" || (counts.get(item) ?? 0) > 0,
  );

  const term = query.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      items.filter((faq) => {
        if (category !== "All" && faq.category !== category) return false;
        if (!term) return true;
        const haystack = `${faq.question} ${faq.answer ?? ""} ${faq.category}`.toLowerCase();
        return haystack.includes(term);
      }),
    [items, category, term],
  );

  const reset = () => {
    setCategory("All");
    setQuery("");
  };

  return (
    <div>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search questions…"
          aria-label="Search frequently asked questions"
          className="min-h-11 w-full rounded-full border border-line bg-white py-3 pl-11 pr-12 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-forest/40 sm:text-sm"
        />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-forest/5 hover:text-forest"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        ) : null}
      </div>

      <div
        role="group"
        aria-label="Filter questions by category"
        className="no-scrollbar -mx-[var(--page-gutter)] mt-4 flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain px-[var(--page-gutter)] pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {visibleCategories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
            className={`inline-flex min-h-11 shrink-0 snap-start items-center whitespace-nowrap rounded-full border px-4 py-2.5 text-xs font-bold uppercase tracking-[0.08em] transition ${
              category === item
                ? "border-forest bg-forest text-white"
                : "border-line bg-white text-forest hover:border-forest/30"
            }`}
          >
            {item}
            {item !== "All" ? (
              <span className="ml-1.5 opacity-60">{counts.get(item) ?? 0}</span>
            ) : null}
          </button>
        ))}
      </div>

      <p className="mt-5 text-xs text-muted" role="status">
        {filtered.length} {filtered.length === 1 ? "question" : "questions"}
      </p>

      <div className="mt-3">
        {filtered.length > 0 ? (
          <FaqAccordion key={`${category}-${term}`} items={filtered} defaultOpen={-1} />
        ) : (
          <div className="rounded-3xl border border-dashed border-sand bg-white p-6 text-center sm:p-8">
            <p className="font-display text-lg font-semibold text-forest">
              No matching questions
            </p>
            <p className="mt-1 text-sm text-muted">
              Try a different search term or category.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-4 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-bold uppercase tracking-[0.08em] text-white"
            >
              Clear search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
