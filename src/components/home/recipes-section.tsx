import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { RecipeCard } from "@/components/recipe/recipe-card";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui/ui";
import { recipes } from "@/lib/data/recipes";

export function RecipesSection() {
  return (
    <section className="section-space bg-white">
      <Container>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Recipes & lifestyle"
              title="Made for Your Favourite Recipes"
              description="Explore everyday recipe ideas and discover new ways to bring Real Sweetener into your kitchen."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/recipes"
              className="group inline-flex min-h-11 items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-forest underline-offset-4 hover:underline"
            >
              Explore All Recipes
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {recipes.slice(0, 3).map((recipe, index) => (
            <Reveal key={recipe.id} delay={Math.min(index * 0.06, 0.2)} className="h-full">
              <RecipeCard recipe={recipe} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
