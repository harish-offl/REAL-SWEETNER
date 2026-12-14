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
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-card">
      <Link
        href={`/recipes/${recipe.slug}`}
        className="relative block aspect-[4/3] overflow-hidden"
        aria-label={recipe.title}
      >
        <div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(150deg, ${recipe.accent} 0%, color-mix(in srgb, ${recipe.accent} 55%, #0e2a1c) 100%)`,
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
        <span className="absolute left-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-cream backdrop-blur">
          {recipe.category}
        </span>
        <span className="absolute bottom-4 left-4 grid size-12 place-items-center rounded-2xl bg-white/15 text-cream backdrop-blur">
          <Icon name={categoryIcon[recipe.category] ?? "ChefHat"} className="size-6" />
        </span>
        <span className="absolute bottom-4 right-4 rounded-full bg-cream/95 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-forest">
          {recipe.difficulty}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
          <span className="inline-flex items-center gap-1">
            <Clock3 className="size-3.5" aria-hidden="true" /> {recipe.time}
          </span>
          <span aria-hidden="true" className="size-1 rounded-full bg-sand" />
          <span>Serves {recipe.servings}</span>
        </div>
        <h3 className="mt-2 font-display text-xl font-semibold leading-snug text-forest">
          <Link href={`/recipes/${recipe.slug}`} className="hover:underline underline-offset-4">
            {recipe.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-6 text-muted">{recipe.excerpt}</p>
        <Link
          href={`/recipes/${recipe.slug}`}
          className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[10px] font-bold uppercase tracking-[0.16em] text-forest"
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
