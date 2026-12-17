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
import { siteConfig } from "@/lib/site";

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
        <Container className="py-10 sm:py-14">
          <nav aria-label="Breadcrumb" className="mb-6 text-[11px] text-muted">
            <Link href="/" className="hover:text-forest">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <Link href="/recipes" className="hover:text-forest">
              Recipes
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-forest">{recipe.title}</span>
          </nav>

          <div className="grid items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-forest ring-1 ring-line">
                <Icon name={categoryIcon[recipe.category] ?? "ChefHat"} className="size-3.5" />
                {recipe.category}
              </span>
              <h1 className="mt-4 font-display text-[clamp(2.2rem,4.8vw,3.8rem)] font-semibold leading-[1.02] tracking-[-0.025em] text-forest text-balance">
                {recipe.title}
              </h1>
              <p className="mt-3 max-w-xl text-[15px] leading-7 text-muted">{recipe.intro}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  { icon: Clock3, label: `Time · ${recipe.time}` },
                  { icon: Users, label: `Serves ${recipe.servings}` },
                  { icon: Lightbulb, label: recipe.difficulty },
                ].map(({ icon: IconCmp, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3.5 py-2 text-[11px] font-semibold text-forest"
                  >
                    <IconCmp className="size-3.5 text-moss" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>
            </div>

            <div
              className="relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-[2rem]"
              style={{
                background: `linear-gradient(150deg, ${recipe.accent} 0%, color-mix(in srgb, ${recipe.accent} 55%, #0e2a1c) 100%)`,
              }}
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:18px_18px]"
              />
              <div aria-hidden="true" className="absolute -right-12 -top-12 size-44 rounded-full bg-white/10" />
              <span className="grid size-24 place-items-center rounded-full border border-white/25 bg-white/10 text-cream backdrop-blur">
                <Icon name={categoryIcon[recipe.category] ?? "ChefHat"} className="size-12" />
              </span>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl border border-line bg-white p-6">
              <h2 className="font-display text-xl font-semibold text-forest">Ingredients</h2>
              <ul className="mt-4 grid gap-2.5">
                {recipe.ingredients.map((ingredient) => (
                  <li key={ingredient} className="flex gap-2.5 text-sm leading-6 text-ink/80">
                    <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-lime" />
                    {ingredient}
                  </li>
                ))}
              </ul>
            </div>

            {product ? (
              <div className="mt-4 rounded-3xl border border-line bg-sage/50 p-5">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted">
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

          <div>
            <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
              Method
            </h2>
            <ol className="mt-5 grid gap-4">
              {recipe.steps.map((step, index) => (
                <li
                  key={step}
                  className="flex gap-4 rounded-2xl border border-line bg-white p-4"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-forest font-display text-sm font-semibold text-lime">
                    {index + 1}
                  </span>
                  <p className="pt-1.5 text-sm leading-7 text-ink/80">{step}</p>
                </li>
              ))}
            </ol>

            {recipe.tips && recipe.tips.length > 0 ? (
              <div className="mt-6 rounded-2xl border border-lime/40 bg-lime/10 p-5">
                <h3 className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-forest">
                  <Lightbulb className="size-4" aria-hidden="true" /> Tips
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

      <section className="border-t border-line bg-white py-14 sm:py-20">
        <Container>
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
              More recipes to try
            </h2>
            <Link
              href="/recipes"
              className="hidden items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-forest hover:underline sm:inline-flex"
            >
              All recipes <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <RecipeCard key={item.id} recipe={item} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
