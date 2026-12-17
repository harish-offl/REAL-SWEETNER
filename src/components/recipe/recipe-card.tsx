import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { Icon } from "@/components/ui/icon";
import type { Recipe } from "@/lib/types";

const categoryIcon: Record<string, string> = {
  Tea: "Coffee",
  Coffee: "Coffee",
  Breakfast: "Croissant",
  Baking: "ChefHat",
  Desserts: "IceCreamBowl",
  Smoothies: "Citrus",
};

export function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-card sm:rounded-3xl">
      <Link
        href={`/recipes/${recipe.slug}`}
        className="relative block aspect-[4/3] overflow-hidden"
        aria-label={recipe.title}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(150deg, ${recipe.accent} 0%, color-mix(in srgb, ${recipe.accent} 55%, #102B1E) 100%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:16px_16px]"
        />
        <div
          aria-hidden="true"
          className="absolute -right-10 -top-10 size-40 rounded-full bg-white/10 transition group-hover:bg-white/20"
        />
        <span className="absolute left-3 top-3 rounded-full bg-forest/70 px-2.5 py-1 text-xs font-bold uppercase tracking-[0.06em] text-ivory backdrop-blur sm:left-4 sm:top-4">
          {recipe.category}
        </span>
        <span className="absolute bottom-3 left-3 grid size-10 place-items-center rounded-2xl bg-white/15 text-ivory backdrop-blur sm:bottom-4 sm:left-4 sm:size-11">
          <Icon name={categoryIcon[recipe.category] ?? "ChefHat"} className="size-5 sm:size-6" />
        </span>
        <span className="absolute bottom-3 right-3 rounded-full bg-ivory/95 px-2.5 py-1 text-xs font-bold uppercase tracking-[0.06em] text-forest sm:bottom-4 sm:right-4">
          {recipe.difficulty}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.06em] text-muted">
          <span className="inline-flex items-center gap-1">
            <Clock3 className="size-3.5 shrink-0" aria-hidden="true" /> {recipe.time}
          </span>
          <span aria-hidden="true" className="size-1 rounded-full bg-sand" />
          <span>Serves {recipe.servings}</span>
        </div>
        <h3 className="mt-2 font-display text-card-title font-semibold leading-snug text-forest">
          <Link
            href={`/recipes/${recipe.slug}`}
            className="hover:underline underline-offset-4"
          >
            {recipe.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-muted">{recipe.excerpt}</p>
        <Link
          href={`/recipes/${recipe.slug}`}
          className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-3 text-xs font-bold uppercase tracking-[0.08em] text-forest"
        >
          View Recipe
          <ArrowRight
            className="size-3.5 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
