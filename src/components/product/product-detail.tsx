"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Check,
  ClipboardCheck,
  Heart,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { useStore } from "@/components/providers/store";
import { ProductVisual } from "@/components/ui/product-visual";
import { Button, Container, Price } from "@/components/ui/ui";
import { discountPercent, formatINR, formatDate } from "@/lib/format";
import { siteConfig } from "@/config/site";
import type { Product, ProductCompliance } from "@/lib/types";

const galleryTints = ["#F8F6EF", "#DDE7D8", "#E7D5A6"];

const tabItems = [
  "Overview",
  "Ingredients & Composition",
  "How to use",
  "Specifications",
] as const;

type TabItem = (typeof tabItems)[number];

function InfoRow({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="flex flex-col gap-1 border-b border-line py-3 last:border-0 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
      <dt className="shrink-0 text-[11px] font-bold uppercase tracking-[0.1em] text-muted sm:pt-0.5">
        {label}
      </dt>
      <dd className="whitespace-pre-line text-sm leading-6 text-forest sm:text-right">
        {value && value.trim() ? value : "Refer to the pack label"}
      </dd>
    </div>
  );
}

export function ProductDetail({
  product,
  related,
  compliance,
}: {
  product: Product;
  related: Product[];
  compliance: ProductCompliance;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const router = useRouter();
  const [variantId, setVariantId] = useState<string | undefined>(product.variants?.[0]?.id);
  const [quantity, setQuantity] = useState(1);
  const [tint, setTint] = useState(0);
  const [tab, setTab] = useState<TabItem>("Overview");

  const variant = product.variants?.find((item) => item.id === variantId);
  const price = variant?.price ?? product.price;
  const compareAt = variant?.compareAtPrice ?? product.compareAtPrice;
  const saved = discountPercent(price, compareAt);
  const wishlisted = isWishlisted(product.id);
  const verified = compliance.verificationStatus === "VERIFIED";

  const buyNow = () => {
    addToCart(product.id, quantity, variantId);
    router.push("/checkout");
  };

  return (
    <>
      <div className="bg-cream pb-14 pt-4 sm:pb-20 sm:pt-6">
        <Container>
          <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-x-1.5 text-xs text-muted">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-forest">
              Home
            </Link>
            <span aria-hidden="true" className="text-muted/60">/</span>
            <Link href="/shop" className="inline-flex min-h-11 items-center hover:text-forest">
              Shop
            </Link>
            <span aria-hidden="true" className="text-muted/60">/</span>
            <span className="break-words py-2 text-forest">{product.shortName}</span>
          </nav>

          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">
            <div className="min-w-0 lg:sticky lg:top-24 lg:max-w-[480px] lg:self-start">
              <div className="group relative overflow-hidden rounded-2xl ring-1 ring-line sm:rounded-[2rem]">
                <ProductVisual
                  product={product}
                  scale={1.35}
                  fit={product.image ? "contain" : "cover"}
                  priority={Boolean(product.image)}
                  sizes="(min-width: 1024px) 46vw, 100vw"
                  background={product.image ? "#FFF3C4" : galleryTints[tint]}
                  className={
                    product.image
                      ? "aspect-[4/5] w-full"
                      : "aspect-square w-full transition-transform duration-700 [--pv-scale:1.05] group-hover:scale-[1.04] sm:[--pv-scale:1.4] lg:[--pv-scale:1.9]"
                  }
                  key={tint}
                />
                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  aria-pressed={wishlisted}
                  className={`absolute right-3 top-3 grid size-11 place-items-center rounded-full shadow-sm backdrop-blur transition sm:right-4 sm:top-4 ${
                    wishlisted ? "bg-forest text-champagne" : "bg-white/90 text-forest hover:bg-white"
                  }`}
                >
                  <Heart className={`size-4 ${wishlisted ? "fill-champagne" : ""}`} aria-hidden="true" />
                </button>
              </div>

              {product.image ? null : (
                <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
                  {galleryTints.map((color, index) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setTint(index)}
                      aria-label={`View packaging angle ${index + 1}`}
                      aria-pressed={tint === index}
                      className={`min-h-11 overflow-hidden rounded-2xl ring-1 transition ${
                        tint === index ? "ring-2 ring-champagne" : "ring-line hover:ring-champagne/40"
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
              )}

              <p className="mt-3 rounded-xl border border-dashed border-sand bg-white px-3 py-2.5 text-xs leading-5 text-muted">
                {product.image
                  ? "Packaging artwork shown is for illustration. Actual pack design and label information may differ; always refer to the physical pack label."
                  : "Packaging shown is a digital illustration. Actual pack design and label information may differ; always refer to the physical pack label."}
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-moss">
                {product.category} · {product.format}
              </p>
              <h1 className="mt-2 font-sans text-[clamp(2rem,4vw,3.1rem)] font-bold leading-[1.06] tracking-[-0.02em] text-forest">
                {product.name}
              </h1>

              <div className="mt-5">
                <Price price={price} compareAtPrice={compareAt} size="lg" />
                {saved ? (
                  <p className="mt-1 text-xs font-semibold text-moss">
                    You save {formatINR((compareAt ?? 0) - price)} ({saved}% off)
                  </p>
                ) : null}
                <p className="mt-1 text-xs text-muted">Inclusive of all taxes.</p>
              </div>

              <p className="mt-5 text-lead text-muted">{product.description}</p>

              <ul className="mt-5 grid gap-2.5">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm leading-6 text-ink/80 sm:items-center">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-sage text-forest sm:mt-0">
                      <Check className="size-3" strokeWidth={2.6} aria-hidden="true" />
                    </span>
                    {highlight}
                  </li>
                ))}
              </ul>

              {product.variants && product.variants.length > 1 ? (
                <div className="mt-6">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                      Choose size
                    </p>
                    <span className="text-xs text-muted">{product.weight}</span>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.variants.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setVariantId(item.id)}
                        className={`inline-flex min-h-11 flex-wrap items-center justify-center gap-x-2 rounded-2xl border px-4 py-2 text-sm font-semibold transition ${
                          variantId === item.id
                            ? "border-forest bg-forest text-white"
                            : "border-line bg-white text-forest hover:border-forest/30"
                        }`}
                      >
                        {item.label}
                        <span className="text-xs font-normal opacity-80">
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
                  <span className="w-8 text-center text-sm font-bold text-ink">{quantity}</span>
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
                  className="w-full"
                >
                  Add to bag
                </Button>
                <Button
                  onClick={buyNow}
                  disabled={!product.inStock}
                  variant="secondary"
                  size="lg"
                  className="w-full"
                >
                  Buy now <ArrowRight className="size-3.5" aria-hidden="true" />
                </Button>
              </div>

              <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl border border-line bg-white p-3 sm:gap-3 sm:p-4">
                {[
                  { icon: Truck, label: `Free shipping over ${formatINR(siteConfig.shipping.freeThreshold)}` },
                  { icon: RotateCcw, label: "7-day easy returns" },
                  { icon: ShieldCheck, label: "Secure checkout" },
                ].map(({ icon: IconCmp, label }) => (
                  <div key={label} className="flex min-w-0 flex-col items-center gap-1.5 text-center">
                    <IconCmp className="size-4 shrink-0 text-moss" aria-hidden="true" />
                    <span className="text-xs leading-4 text-muted">{label}</span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs leading-5 text-muted">{product.tagline}</p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-line bg-white p-4 sm:mt-12 sm:rounded-[2rem] sm:p-8">
            <div
              role="tablist"
              aria-label="Product information"
              className="no-scrollbar flex gap-1 overflow-x-auto overscroll-x-contain border-b border-line pb-3"
            >
              {tabItems.map((item) => (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={tab === item}
                  onClick={() => setTab(item)}
                  className={`inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.08em] transition ${
                    tab === item
                      ? "bg-forest text-white"
                      : "text-muted hover:bg-forest/5 hover:text-forest"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="mt-5 sm:mt-6" role="tabpanel">
              {tab === "Overview" ? (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-forest">
                      About this product
                    </h2>
                    <p className="mt-2 text-sm leading-7 text-muted">{product.description}</p>
                    <p className="mt-3 text-sm leading-7 text-muted">
                      {verified && compliance.storageInstructions
                        ? compliance.storageInstructions
                        : product.storage}
                    </p>
                    <div className="mt-5 rounded-2xl bg-cream p-5">
                      <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                        Highlights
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
                  <div className="rounded-2xl bg-cream p-5">
                    <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                      Product details
                    </h3>
                    <dl className="mt-3">
                      <InfoRow label="Format" value={product.format} />
                      <InfoRow label="Net quantity" value={product.weight} />
                      <InfoRow
                        label="Serving size"
                        value={verified ? compliance.servingSize : null}
                      />
                      <InfoRow
                        label="Information status"
                        value={verified ? "Verified" : "Pending verification"}
                      />
                      {verified && compliance.updatedAt ? (
                        <InfoRow
                          label="Last verified"
                          value={formatDate(compliance.updatedAt)}
                        />
                      ) : null}
                    </dl>
                    <Link
                      href="/quality#product-information"
                      className="mt-3 inline-flex min-h-11 items-center gap-1 text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
                    >
                      How we verify information{" "}
                      <ArrowRight className="size-3" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              ) : null}

              {tab === "Ingredients & Composition" ? (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-forest">
                      Ingredients &amp; Composition
                    </h2>
                    {verified ? (
                      <dl className="mt-3">
                        <InfoRow
                          label="Ingredient statement"
                          value={compliance.ingredientStatement}
                        />
                        <InfoRow
                          label="Ingredient quantities"
                          value={compliance.ingredientQuantities}
                        />
                        <InfoRow
                          label="Purpose / function"
                          value={compliance.ingredientFunction}
                        />
                        <InfoRow
                          label="Allergen information"
                          value={compliance.allergenInfo}
                        />
                        <InfoRow
                          label="Additives / preservatives"
                          value={compliance.additivesPreservatives}
                        />
                      </dl>
                    ) : (
                      <div className="mt-3 rounded-xl border border-dashed border-amber/40 bg-amber/10 p-4">
                        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-amber">
                          <ClipboardCheck className="size-3.5" aria-hidden="true" />
                          Information pending verification
                        </p>
                        <p className="mt-1.5 text-sm leading-6 text-ink/75">
                          Verified ingredient information for this product is not yet
                          published. Always refer to the pack label for the complete
                          ingredient statement.
                        </p>
                      </div>
                    )}
                    <p className="mt-4 text-xs leading-5 text-muted">
                      Ingredient details can change between pack sizes. For the
                      complete, current statement, always refer to the pack label.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-cream p-5">
                    <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                      Nutrition information
                    </h3>
                    {verified && compliance.nutritionalInfo ? (
                      <dl className="mt-3">
                        <InfoRow
                          label="Nutritional information"
                          value={compliance.nutritionalInfo}
                        />
                        <InfoRow label="Serving size" value={compliance.servingSize} />
                      </dl>
                    ) : (
                      <p className="mt-2 text-sm leading-7 text-muted">
                        Nutrition information is pending verification. Please refer to
                        the pack label for the complete nutrition panel.
                      </p>
                    )}
                    <Link
                      href="/quality#ingredients"
                      className="mt-3 inline-flex min-h-11 items-center gap-1 text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
                    >
                      All product information{" "}
                      <ArrowRight className="size-3" aria-hidden="true" />
                    </Link>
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
                    <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                      Storage
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      {verified && compliance.storageInstructions
                        ? compliance.storageInstructions
                        : product.storage}
                    </p>
                  </div>
                </div>
              ) : null}

              {tab === "Specifications" ? (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-forest">
                      Specifications
                    </h2>
                    <dl className="mt-3">
                      {product.specifications.map((item) => (
                        <InfoRow key={item.label} label={item.label} value={item.value} />
                      ))}
                    </dl>
                  </div>
                  <div className="rounded-2xl bg-cream p-5">
                    <h3 className="text-xs font-bold uppercase tracking-[0.1em] text-muted">
                      Shipping, returns &amp; support
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-muted">
                      Orders ship across India within 1–2 business days. Free shipping
                      over {formatINR(siteConfig.shipping.freeThreshold)}. Unopened
                      products can be returned within 7 days of delivery.
                    </p>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                      <Link
                        href="/shipping"
                        className="inline-flex min-h-11 items-center gap-1 text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
                      >
                        Shipping policy <ArrowRight className="size-3" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/returns"
                        className="inline-flex min-h-11 items-center gap-1 text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
                      >
                        Returns <ArrowRight className="size-3" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/contact"
                        className="inline-flex min-h-11 items-center gap-1 text-xs font-bold uppercase tracking-[0.08em] text-forest underline underline-offset-4"
                      >
                        Contact support <ArrowRight className="size-3" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {related.length > 0 ? (
            <div className="mt-10 sm:mt-14">
              <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">
                You may also like
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
                {related.slice(0, 3).map((item) => (
                  <Link
                    key={item.id}
                    href={`/shop/${item.slug}`}
                    className="group flex min-h-11 items-center gap-4 rounded-2xl border border-line bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-card sm:p-4"
                  >
                    <ProductVisual
                      product={item}
                      scale={0.55}
                      className="h-24 w-20 shrink-0 overflow-hidden rounded-xl"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-[0.06em] text-muted">
                        {item.category}
                      </p>
                      <p className="mt-0.5 font-display text-base font-semibold text-forest">
                        {item.shortName}
                      </p>
                      <Price price={item.price} compareAtPrice={item.compareAtPrice} size="sm" />
                    </div>
                    <ArrowRight
                      className="size-4 shrink-0 text-muted transition group-hover:translate-x-1 group-hover:text-forest"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </Container>
      </div>
    </>
  );
}
