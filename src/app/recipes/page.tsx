import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { RecipesBrowser } from "@/components/recipe/recipes-browser";
import { Container } from "@/components/ui/ui";

export const metadata: Metadata = {
  title: "Recipes & Lifestyle",
  description:
    "Explore everyday recipe ideas using Real Sweetener — from lemon tea and cold coffee to overnight oats, banana bread and smoothies.",
  alternates: { canonical: "/recipes" },
};

export default async function RecipesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  return (
    <>
      <PageHero
        eyebrow="Recipes & lifestyle"
        title="Made for Your Favourite Recipes"
        description="Explore everyday recipe ideas and discover new ways to bring Real Sweetener into your kitchen."
        breadcrumbs={[{ label: "Recipes" }]}
      />
      <section className="section-space-sm">
        <Container>
          <RecipesBrowser initialCategory={category} />
        </Container>
      </section>
    </>
  );
}
