import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { RecipesBrowser } from "@/components/recipe/recipes-browser";
import { Container } from "@/components/ui/ui";

export const metadata: Metadata = {
  title: "Recipes & Lifestyle",
  description:
    "Explore everyday recipes made with Real Sweetner — from lemon tea and cold coffee to overnight oats, banana bread and smoothies.",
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
        description="Explore delicious everyday ideas and discover new ways to bring Real Sweetner into your kitchen."
        breadcrumbs={[{ label: "Recipes" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <RecipesBrowser initialCategory={category} />
        </Container>
      </section>
    </>
  );
}
