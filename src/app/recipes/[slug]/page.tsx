import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock3, Lightbulb, Users } from "lucide-react";
import { RecipeCard } from "@/components/recipe/recipe-card";
import { ProductVisual } from "@/components/ui/product-visual";
import { Button, Container, Price } from "@/components/ui/ui";
import { Icon } from "@/components/ui/icon";
import { getProductBySlug } from "@/lib/data/products";
import { getRecipeBySlug, recipes } from "@/lib/data/recipes";
import { siteConfig } from "@/config/site";

export function generateStaticParams() {
  return recipes.map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) return { title: "Recipe not found" };
  return {
    title: recipe.title,
    description: recipe.excerpt,
    alternates: { canonical: `/recipes/${recipe.slug}` },
    openGraph: {
      title: `${recipe.title} · Real Sweetener`,
      description: recipe.excerpt,
      url: `/recipes/${recipe.slug}`,
    },
  };
}

const categoryIcon: Record<string, string> = {
  Tea: "Coffee",
  Coffee: "Coffee",
  Breakfast: "Croissant",
  Baking: "ChefHat",
  Desserts: "IceCreamBowl",
  Smoothies: "Citrus",
};

export default async function RecipePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);
  if (!recipe) notFound();

  const product = getProductBySlug(recipe.productSlug);
  const related = [
    ...recipes.filter((item) => item.category === recipe.category && item.id !== recipe.id),
    ...recipes.filter((item) => item.category !== recipe.category && item.id !== recipe.id),
  ].slice(0, 3);

  const recipeJsonLd = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.excerpt,
    author: { "@type": "Organization", name: "Real Sweetener" },
    recipeCategory: recipe.category,
    recipeYield: recipe.servings,
    totalTime: recipe.time,
    recipeIngredient: recipe.ingredients,
    recipeInstructions: recipe.steps.map((step) => ({
      "@type": "HowToStep",
      text: step,
    })),
    url: `${siteConfig.url}/recipes/${recipe.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(recipeJsonLd) }}
      />

      <section className="border-b border-line bg-cream">
        <Container className="py-8 sm:py-12">
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs text-muted sm:mb-6"
          >
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-forest">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/recipes" className="inline-flex min-h-11 items-center hover:text-forest">
              Recipes
            </Link>
            <span aria-hidden="true">/</span>
            <span className="break-words py-2 text-forest">{recipe.title}</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="min-w-0">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-[0.06em] text-forest ring-1 ring-line">
                <Icon name={categoryIcon[recipe.category] ?? "ChefHat"} className="size-4 shrink-0" />
                {recipe.category}
              </span>
              <h1 className="mt-4 font-display text-[clamp(1.9rem,5vw,3.4rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-forest text-balance">
                {recipe.title}
              </h1>
              <p className="mt-3 max-w-xl text-lead text-muted">{recipe.intro}</p>
              <div className="mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-2.5">
                {[
                  { icon: Clock3, label: `Time · ${recipe.time}` },
                  { icon: Users, label: `Serves ${recipe.servings}` },
                  { icon: Lightbulb, label: recipe.difficulty },
                ].map(({ icon: IconCmp, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-2 text-xs font-semibold text-forest"
                  >
                    <IconCmp className="size-3.5 shrink-0 text-moss" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-2xl sm:rounded-[2rem]"
              style={{
                background: `linear-gradient(150deg, ${recipe.accent} 0%, color-mix(in srgb, ${recipe.accent} 55%, #0e2a1c) 100%)`,
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]"
              />
              <div aria-hidden="true" className="absolute -right-12 -top-12 size-44 rounded-full bg-white/10" />
              <span className="grid size-20 place-items-center rounded-full border border-white/25 bg-white/10 text-cream backdrop-blur sm:size-24">
                <Icon name={categoryIcon[recipe.category] ?? "ChefHat"} className="size-10 sm:size-12" />
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="section-space-sm">
        <Container className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-line bg-white p-5 sm:p-6">
              <h2 className="font-display text-card-title font-semibold text-forest sm:text-xl">Ingredients</h2>
              <ul className="mt-4 grid gap-2.5">
                {recipe.ingredients.map((ingredient) => (
                  <li key={ingredient} className="flex gap-2.5 text-sm leading-6 text-ink/80">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-lime" />
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>

            {product ? (
              <div className="mt-4 rounded-3xl border border-line bg-sage/50 p-4 sm:p-5">
                <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
                  Made with
                </p>
                <div className="mt-2 flex items-center gap-3">
                  <ProductVisual
                    product={product}
                    scale={0.4}
                    className="h-20 w-16 shrink-0 overflow-hidden rounded-xl"
                  />
                  <div className="min-w-0">
                    <p className="font-display text-base font-semibold text-forest">
                      {product.shortName}
                    </p>
                    <Price price={product.price} compareAtPrice={product.compareAtPrice} size="sm" />
                  </div>
                </div>
                <Button href={`/shop/${product.slug}`} size="sm" className="mt-3 w-full">
                  View product
                </Button>
              </div>
            ) : null}
          </aside>

          <div className="min-w-0">
            <h2 className="font-display text-section-title text-forest">
              Method
            </h2>
            <ol className="mt-5 grid gap-3 sm:mt-6 sm:gap-4">
              {recipe.steps.map((step, index) => (
                <li
                  key={step}
                  className="flex gap-3 rounded-2xl border border-line bg-white p-4 sm:gap-4 sm:p-5"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest font-display text-sm font-semibold text-lime">
                    {index + 1}
                  </span>
                  <p className="min-w-0 pt-1.5 text-sm leading-7 text-ink/80">{step}</p>
                </li>
              ))}
            </ol>

            {recipe.tips && recipe.tips.length > 0 ? (
              <div className="mt-6 rounded-2xl border border-lime/40 bg-lime/10 p-4 sm:p-5">
                <h3 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-forest">
                  <Lightbulb className="size-4 shrink-0" aria-hidden="true" /> Tips
                </h3>
                <ul className="mt-2 grid gap-1.5">
                  {recipe.tips.map((tip) => (
                    <li key={tip} className="text-sm leading-6 text-ink/75">
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </Container>
      </section>

      <section className="section-space-sm border-t border-line bg-white">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
              More recipes to try
            </h2>
            <Link
              href="/recipes"
              className="hidden min-h-11 items-center gap-1.5 text-xs font-bold uppercase tracking-[0.08em] text-forest hover:underline sm:inline-flex"
            >
              All recipes <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {related.map((item) => (
              <RecipeCard key={item.id} recipe={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
