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
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
        {(["All", ...recipeCategories] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={`whitespace-nowrap rounded-full border px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.12em] transition ${
              category === item
                ? "border-forest bg-forest text-white"
                : "border-line bg-white text-forest hover:border-forest/30"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}
