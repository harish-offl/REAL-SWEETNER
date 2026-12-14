"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  Heart,
  Leaf,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/providers/store";
import { ProductVisual } from "@/components/ui/product-visual";
import { Button, DemoNote, Price, Stars } from "@/components/ui/ui";
import { discountPercent, formatINR } from "@/lib/format";
import { siteConfig } from "@/lib/site";
import type { Product } from "@/lib/types";

const galleryTints = ["#f8f5eb", "#eef4e6", "#f0ece0"];

export function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const router = useRouter();
  const [variantId, setVariantId] = useState<string | undefined>(product.variants?.[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const [tint, setTint] = useState(0);
  const [tab, setTab] = useState("Overview");

  const variant = product.variants?.find((item) => item.id === variantId);
  const price = variant?.price ?? product.price;
  const compareAt = variant?.compareAtPrice ?? product.compareAtPrice;
  const saved = discountPercent(price, compareAt);
  const wishlisted = isWishlisted(product.id);

  const tabs = ["Overview", "Ingredients", "How to use", "Specifications"];

  const buyNow = () => {
    addToCart(product.id, quantity, variantId);
    router.push("/checkout");
  };

  return (
    <>
      <div className="bg-cream pb-16 pt-6 sm:pb-20">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-6 text-[11px] text-muted">
            <Link href="/" className="hover:text-forest">
              Home
            </Link>
            <span className="mx-1.5">/</span>
            <Link href="/shop" className="hover:text-forest">
              Shop
            </Link>
            <span className="mx-1.5">/</span>
            <span className="text-forest">{product.shortName}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="group relative overflow-hidden rounded-[2rem] ring-1 ring-line">
                <ProductVisual
                  product={product}
                  scale={1.35}
                  background={galleryTints[tint]}
                  className="aspect-square w-full transition-transform duration-700 group-hover:scale-[1.04]"
                  key={tint}
                />
                {product.badge ? (
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-forest shadow-sm backdrop-blur">
                    {product.badge}
                  </span>
                ) : null}
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  aria-pressed={wishlisted}
                  className={`absolute right-4 top-4 grid size-10 place-items-center rounded-full shadow-sm backdrop-blur transition ${
                    wishlisted ? "bg-forest text-lime" : "bg-white/90 text-forest hover:bg-white"
                  }`}
                >
                  <Heart className={`size-4 ${wishlisted ? "fill-lime" : ""}`} aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-3">
                {galleryTints.map((color, index) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setTint(index)}
                    aria-label={`View packaging angle ${index + 1}`}
                    aria-pressed={tint === index}
                    className={`overflow-hidden rounded-2xl ring-1 transition ${
                      tint === index ? "ring-forest" : "ring-line hover:ring-forest/40"
                    }`}
                    style={{ backgroundColor: color }}
                  >
                    <ProductVisual
                      product={product}
                      scale={0.34}
                      background={color}
                      className="h-20 w-full bg-transparent"
                    />
                  </button>
                ))}
              </div>

              <div className="mt-3">
                <DemoNote>
                  Packaging images are temporary placeholders. Replace them with final
                  product photography in the admin dashboard.
                </DemoNote>
              </div>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-moss">
                {product.category} · {product.format}
              </p>
              <h1 className="mt-2 font-display text-[clamp(2rem,4vw,3.1rem)] font-semibold leading-[1.04] tracking-[-0.02em] text-forest">
                {product.name}
              </h1>

              {product.rating ? (
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <Stars rating={product.rating} />
                  <span className="text-xs font-semibold text-forest">
                    {product.rating.toFixed(1)}
                  </span>
                  <span className="text-xs text-muted">
                    ({product.reviewCount} reviews)
                  </span>
                </div>
              ) : null}

              <div className="mt-5">
                <Price price={price} compareAtPrice={compareAt} size="lg" />
                {saved ? (
                  <p className="mt-1 text-[11px] font-semibold text-moss">
                    You save {formatINR((compareAt ?? 0) - price)} ({saved}% off)
                  </p>
                ) : null}
                <p className="mt-1 text-[11px] text-muted">Inclusive of all taxes.</p>
              </div>

              <p className="mt-5 text-[15px] leading-7 text-muted">{product.description}</p>

              <ul className="mt-5 grid gap-2">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2.5 text-sm text-ink/80">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-sage text-forest">
                      <Check className="size-3" strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>

              {product.variants && product.variants.length > 1 ? (
                <div className="mt-6">
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                      Choose size
                    </p>
                    <span className="text-[11px] text-muted">{product.weight}</span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.variants.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setVariantId(item.id)}
                        className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                          variantId === item.id
                            ? "border-forest bg-forest text-white"
                            : "border-line bg-white text-forest hover:border-forest/30"
                        }`}
                      >
                        {item.label}
                        <span className="ml-2 text-[11px] font-normal opacity-75">
                          {formatINR(item.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center rounded-full border border-line bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                    aria-label="Decrease quantity"
                    className="grid size-11 place-items-center rounded-full text-forest hover:bg-forest/5"
                  >
                    −
                  </button>
                  <span className="w-9 text-center text-sm font-bold text-ink">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))}
                    aria-label="Increase quantity"
                    className="grid size-11 place-items-center rounded-full text-forest hover:bg-forest/5"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs font-semibold text-moss">
                  {product.inStock ? `In stock · ${product.stock} available` : "Out of stock"}
                </span>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                <Button
                  onClick={() => addToCart(product.id, quantity, variantId)}
                  disabled={!product.inStock}
                  size="lg"
                >
                  Add to bag
                </Button>
                <Button
                  onClick={buyNow}
                  disabled={!product.inStock}
                  variant="secondary"
                  size="lg"
                >
                  Buy now <ArrowRight className="size-3.5" aria-hidden="true" />
                </Button>
              </div>

              <div className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-line bg-white p-4">
                {[
                  { icon: Truck, label: `Free shipping over ${formatINR(siteConfig.shipping.freeThreshold)}` },
                  { icon: RotateCcw, label: "7-day easy returns" },
                  { icon: ShieldCheck, label: "Secure checkout" },
                ].map(({ icon: IconCmp, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1.5 text-center">
                    <IconCmp className="size-4 text-moss" aria-hidden="true" />
                    <span className="text-[10px] leading-tight text-muted">{label}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex items-center gap-2 text-[11px] text-muted">
                <Leaf className="size-3.5 text-moss" aria-hidden="true" />
                {product.tagline}
              </div>
            </div>
          </div>

          <div className="mt-14 rounded-[2rem] border border-line bg-white p-5 sm:p-8">
            <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-line pb-3">
              {tabs.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTab(item)}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition ${
                    tab === item
                      ? "bg-forest text-white"
                      : "text-muted hover:bg-forest/5 hover:text-forest"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-6">
              {tab === "Overview" ? (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-forest">
                      About this product
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-muted">{product.description}</p>
                    <p className="mt-3 text-sm leading-7 text-muted">{product.storage}</p>
                  </div>
                  <div className="rounded-2xl bg-cream p-5">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                      Why you&apos;ll love it
                    </h3>
                    <ul className="mt-3 grid gap-2">
                      {product.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className="flex items-center gap-2.5 text-sm text-ink/80"
                        >
                          <Check className="size-3.5 text-moss" aria-hidden="true" />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ) : null}

              {tab === "Ingredients" ? (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-forest">
                      Ingredients
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-muted">{product.ingredients}</p>
                    <div className="mt-4">
                      <DemoNote>
                        For the complete, current ingredient statement, always refer to
                        the pack label or contact our team.
                      </DemoNote>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-cream p-5">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                      Nutrition information
                    </h3>
                    <dl className="mt-3 grid gap-2">
                      {product.nutrition.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between border-b border-line pb-2 text-sm"
                        >
                          <dt className="text-muted">{item.label}</dt>
                          <dd className="font-semibold text-forest">{item.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              ) : null}

              {tab === "How to use" ? (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-forest">
                      How to use
                    </h2>
                    <ol className="mt-3 grid gap-3">
                      {product.howToUse.map((step, index) => (
                        <li key={step} className="flex gap-3 text-sm leading-6 text-ink/80">
                          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sage text-[11px] font-bold text-forest">
                            {index + 1}
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div className="rounded-2xl bg-cream p-5">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                      Storage
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted">{product.storage}</p>
                  </div>
                </div>
              ) : null}

              {tab === "Specifications" ? (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-forest">
                      Specifications
                    </h2>
                    <dl className="mt-3 grid gap-2">
                      {product.specifications.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center justify-between border-b border-line pb-2 text-sm"
                        >
                          <dt className="text-muted">{item.label}</dt>
                          <dd className="font-semibold text-forest">{item.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="rounded-2xl bg-cream p-5">
                    <h3 className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
                      Shipping & returns
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      Orders ship across India within 1–2 business days. Free shipping
                      over {formatINR(siteConfig.shipping.freeThreshold)}. Unopened products
                      can be returned within 7 days of delivery.
                    </p>
                    <Link
                      href="/shipping"
                      className="mt-2 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.12em] text-forest underline underline-offset-4"
                    >
                      Shipping policy <ArrowRight className="size-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {related.length > 0 ? (
            <div className="mt-14">
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                You may also like
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.slice(0, 3).map((item) => (
                  <Link
                    key={item.id}
                    href={`/shop/${item.slug}`}
                    className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-card"
                  >
                    <ProductVisual
                      product={item}
                      scale={0.55}
                      className="h-24 w-20 shrink-0 overflow-hidden rounded-xl"
                    />
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-muted">
                        {item.category}
                      </p>
                      <p className="mt-0.5 font-display text-base font-semibold text-forest">
                        {item.shortName}
                      </p>
                      <Price price={item.price} compareAtPrice={item.compareAtPrice} size="sm" />
                    </div>
                    <ArrowRight
                      className="ml-auto size-4 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-forest"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </>
  );
}
