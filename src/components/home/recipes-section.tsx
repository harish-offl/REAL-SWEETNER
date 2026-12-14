import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { RecipeCard } from "@/components/recipe/recipe-card";
import { Reveal } from "@/components/reveal";
import { Container, SectionHeading } from "@/components/ui/ui";
import { recipes } from "@/lib/data/recipes";

export function RecipesSection() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Recipes & lifestyle"
              title="Made for Your Favourite Recipes"
              description="Explore delicious everyday ideas and discover new ways to bring Real Sweetner into your kitchen."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Link
              href="/recipes"
              className="group inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-forest underline-offset-4 hover:underline"
            >
              Explore All Recipes
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.slice(0, 3).map((recipe, index) => (
            <Reveal key={recipe.id} delay={Math.min(index * 0.06, 0.2)}>
              <RecipeCard recipe={recipe} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
