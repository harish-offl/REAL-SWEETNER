"use client";

import { useMemo, useState } from "react";
import { RecipeCard } from "@/components/recipe/recipe-card";
import { recipeCategories, recipes } from "@/lib/data/recipes";

export function RecipesBrowser({ initialCategory }: { initialCategory?: string }) {
  const valid = recipeCategories.some((item) => item === initialCategory)
    ? (initialCategory as string)
    : "All";
  const [category, setCategory] = useState(valid);

  const filtered = useMemo(
    () =>
      category === "All"
        ? recipes
        : recipes.filter((recipe) => recipe.category === category),
    [category],
  );

  return (
    <div>
      <div
        role="group"
        aria-label="Filter recipes by category"
        className="no-scrollbar -mx-[var(--page-gutter)] flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain px-[var(--page-gutter)] pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {(["All", ...recipeCategories] as const).map((item) => (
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
          </button>
        ))}
      </div>

      <div className="mt-7 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {filtered.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
