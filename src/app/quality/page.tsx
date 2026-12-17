import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ClipboardCheck,
  FileText,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { FaqAccordion } from "@/components/faq-accordion";
import { FinalCta } from "@/components/home/final-cta";
import { Reveal } from "@/components/reveal";
import { Container, Eyebrow } from "@/components/ui/ui";
import { formatDate } from "@/lib/format";
import { getPublicCompliance, getPublicProductCompliance } from "@/lib/server/public-data";
import { storefrontProducts } from "@/lib/data/products";
import type { Product, ProductCompliance } from "@/lib/types";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Quality & Transparency",
  description:
    "Verified documentation, product information, ingredient details, nutritional and manufacturing information for Real Sweetener products.",
  alternates: { canonical: "/quality" },
};

const sections = [
  { id: "product-information", label: "Product Information" },
  { id: "ingredients", label: "Ingredients" },
  { id: "quality-documentation", label: "Quality Documentation" },
  { id: "nutritional-information", label: "Nutritional Information" },
  { id: "manufacturing-information", label: "Manufacturing Information" },
  { id: "faq", label: "FAQ" },
] as const;

function PendingNotice() {
  return (
    <div className="rounded-xl border border-dashed border-amber/40 bg-amber/10 p-4">
      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber">
        Information pending verification
      </p>
      <p className="mt-1 text-sm leading-6 text-ink/75">
        Verified ingredient information for this product is not yet published. Always
        refer to the pack label for the complete, current information.
      </p>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string | null }) {
  return (
    <div className="grid gap-1 border-b border-line py-3 last:border-0 sm:grid-cols-[0.8fr_1.2fr] sm:gap-4">
      <dt className="text-[10px] font-bold uppercase tracking-[0.12em] text-muted">
        {label}
      </dt>
      <dd className="whitespace-pre-line text-sm leading-6 text-ink/85">
        {value && value.trim() ? value : "Refer to the pack label"}
      </dd>
    </div>
  );
}

function ProductInfoCard({
  product,
  compliance,
  children,
}: {
  product: Product;
  compliance: ProductCompliance;
  children: React.ReactNode;
}) {
  const verified = compliance.verificationStatus === "VERIFIED";
  return (
    <article className="rounded-3xl border border-line bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
            {product.category} · {product.weight}
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-forest">
            {product.name}
          </h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] ${
            verified ? "bg-sage text-forest" : "bg-amber/15 text-amber"
          }`}
        >
          {verified ? (
            <ShieldCheck className="size-3.5" aria-hidden="true" />
          ) : (
            <ClipboardCheck className="size-3.5" aria-hidden="true" />
          )}
          {verified ? "Verified" : "Pending verification"}
        </span>
      </div>
      <div className="mt-4">{children}</div>
      {verified && compliance.updatedAt ? (
        <p className="mt-4 text-[10px] text-muted">
          Last verified: {formatDate(compliance.updatedAt)}
        </p>
      ) : null}
    </article>
  );
}

export default function QualityPage() {
  const { licence, certifications, faqs } = getPublicCompliance();
  const complianceByProduct = new Map(
    storefrontProducts.map((product) => [product.id, getPublicProductCompliance(product.id)]),
  );

  return (
    <>
      <PageHero
        eyebrow="Quality & transparency"
        title="Quality You Can Trust"
        description="Verified documentation, product information and the details behind what we make — shared only once they have been confirmed."
        breadcrumbs={[{ label: "Quality" }]}
      />

      <div className="sticky top-[64px] z-30 border-b border-line bg-ivory/95 backdrop-blur sm:top-[72px] lg:top-[88px]">
        <Container>
          <nav
            aria-label="Quality page sections"
            className="no-scrollbar flex gap-1 overflow-x-auto py-2.5"
          >
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="whitespace-nowrap rounded-full px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-forest/75 transition hover:bg-sage hover:text-forest"
              >
                {section.label}
              </a>
            ))}
          </nav>
        </Container>
      </div>

      <section id="product-information" className="scroll-mt-40 py-14 sm:py-20">
        <Container>
          <Reveal>
            <Eyebrow>Product information</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-forest">
              Only verified details are published
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted">
              We publish ingredient, nutritional and manufacturing information for a
              product only after it has been checked against documented pack
              information and marked verified. If a detail is still being confirmed,
              we say so rather than filling the gap.
            </p>
          </Reveal>

          <div className="mt-9 overflow-hidden rounded-3xl border border-line bg-white">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left text-sm">
                <thead>
                  <tr className="border-b border-line text-[10px] uppercase tracking-[0.12em] text-muted">
                    <th className="p-4">Product</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Pack size</th>
                    <th className="p-4">Published information</th>
                    <th className="p-4">Product page</th>
                  </tr>
                </thead>
                <tbody>
                  {storefrontProducts.map((product) => {
                    const compliance = complianceByProduct.get(product.id);
                    const verified = compliance?.verificationStatus === "VERIFIED";
                    return (
                      <tr
                        key={product.id}
                        className="border-b border-line/60 last:border-0"
                      >
                        <td className="p-4 font-semibold text-forest">{product.name}</td>
                        <td className="p-4 text-muted">{product.category}</td>
                        <td className="p-4 text-muted">{product.weight}</td>
                        <td className="p-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.1em] ${
                              verified ? "bg-sage text-forest" : "bg-amber/15 text-amber"
                            }`}
                          >
                            {verified ? "Verified" : "Pending verification"}
                          </span>
                        </td>
                        <td className="p-4">
                          <Link
                            href={`/shop/${product.slug}`}
                            className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.1em] text-forest underline underline-offset-4"
                          >
                            View <ArrowUpRight className="size-3.5" aria-hidden="true" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      <section
        id="ingredients"
        className="scroll-mt-40 border-y border-line bg-white py-14 sm:py-20"
      >
        <Container>
          <Reveal>
            <Eyebrow>Ingredients</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-forest">
              What goes into each product
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted">
              Ingredient statements, allergen information and additive details are
              shown per product once verified. Each pack is different, so always check
              the label on the pack you have.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 lg:grid-cols-2">
            {storefrontProducts.map((product) => {
              const compliance = complianceByProduct.get(product.id);
              if (!compliance) return null;
              const verified = compliance.verificationStatus === "VERIFIED";
              return (
                <ProductInfoCard key={product.id} product={product} compliance={compliance}>
                  {verified ? (
                    <dl>
                      <DetailRow
                        label="Ingredient statement"
                        value={compliance.ingredientStatement}
                      />
                      <DetailRow
                        label="Ingredient quantities"
                        value={compliance.ingredientQuantities}
                      />
                      <DetailRow
                        label="Purpose / function"
                        value={compliance.ingredientFunction}
                      />
                      <DetailRow
                        label="Allergen information"
                        value={compliance.allergenInfo}
                      />
                      <DetailRow
                        label="Additives / preservatives"
                        value={compliance.additivesPreservatives}
                      />
                    </dl>
                  ) : (
                    <PendingNotice />
                  )}
                </ProductInfoCard>
              );
            })}
          </div>
        </Container>
      </section>

      <section
        id="quality-documentation"
        className="scroll-mt-40 bg-sage py-14 sm:py-20"
      >
        <Container>
          <Reveal>
            <Eyebrow>Quality documentation</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-forest">
              Licence &amp; certifications
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted">
              Only documents that have been issued, verified and are within their
              validity period are published here. Expired, pending or unverified
              documents are never displayed.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 lg:grid-cols-2">
            <div className="rounded-3xl border border-line bg-white p-6">
              <h3 className="font-display text-xl font-semibold text-forest">
                FSSAI Licence
              </h3>
              {licence ? (
                <>
                  <dl className="mt-3">
                    <DetailRow label="Licence number" value={licence.licenceNumber} />
                    <DetailRow label="Licence holder" value={licence.licenceHolder} />
                    <DetailRow label="Category" value={licence.licenceCategory} />
                    <DetailRow
                      label="Valid from"
                      value={licence.validityFrom ? formatDate(licence.validityFrom) : null}
                    />
                    <DetailRow
                      label="Valid to"
                      value={licence.validityTo ? formatDate(licence.validityTo) : null}
                    />
                  </dl>
                  {licence.documentUrl ? (
                    <a
                      href={`/api/documents/${encodeURIComponent(licence.documentUrl)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-forest-light"
                    >
                      <FileText className="size-3.5" aria-hidden="true" /> View licence
                      document
                    </a>
                  ) : null}
                </>
              ) : (
                <p className="mt-3 rounded-xl border border-dashed border-sand bg-cream p-4 text-sm leading-6 text-muted">
                  No verified FSSAI licence details have been published yet. No licence
                  number or approval claim is shown on this site until the document has
                  been verified.
                </p>
              )}
            </div>

            <div className="rounded-3xl border border-line bg-white p-6">
              <h3 className="font-display text-xl font-semibold text-forest">
                Certifications
              </h3>
              {certifications.length > 0 ? (
                <div className="mt-3 grid gap-3">
                  {certifications.map((certificate) => (
                    <article
                      key={certificate.id}
                      className="rounded-2xl border border-line bg-cream/60 p-4"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-sm font-semibold text-forest">
                            {certificate.title}
                          </h4>
                          {certificate.authority ? (
                            <p className="mt-0.5 text-[11px] text-muted">
                              {certificate.authority}
                            </p>
                          ) : null}
                          {certificate.product ? (
                            <p className="text-[11px] text-muted">{certificate.product}</p>
                          ) : null}
                        </div>
                        <span className="rounded-full bg-sage px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-forest">
                          Verified
                        </span>
                      </div>
                      <dl className="mt-3 grid gap-1 text-[11px] text-muted sm:grid-cols-2">
                        {certificate.issueDate ? (
                          <div>
                            <dt className="inline">Issued: </dt>
                            <dd className="inline font-semibold text-forest">
                              {formatDate(certificate.issueDate)}
                            </dd>
                          </div>
                        ) : null}
                        {certificate.expiryDate ? (
                          <div>
                            <dt className="inline">Valid to: </dt>
                            <dd className="inline font-semibold text-forest">
                              {formatDate(certificate.expiryDate)}
                            </dd>
                          </div>
                        ) : null}
                      </dl>
                      {certificate.documentUrl ? (
                        <a
                          href={`/api/documents/${encodeURIComponent(certificate.documentUrl)}`}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-forest underline underline-offset-4"
                        >
                          <FileText className="size-3.5" aria-hidden="true" /> View
                          document
                        </a>
                      ) : null}
                    </article>
                  ))}
                </div>
              ) : (
                <p className="mt-3 rounded-xl border border-dashed border-sand bg-cream p-4 text-sm leading-6 text-muted">
                  No verified certifications are published yet. We do not display
                  certification badges or claims until the certificate has been issued
                  and verified.
                </p>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section id="nutritional-information" className="scroll-mt-40 py-14 sm:py-20">
        <Container>
          <Reveal>
            <Eyebrow>Nutritional information</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-forest">
              Nutrition, per product
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted">
              Nutritional values and serving sizes are published only from verified
              product documentation. For products still pending verification, refer to
              the pack label.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 lg:grid-cols-2">
            {storefrontProducts.map((product) => {
              const compliance = complianceByProduct.get(product.id);
              if (!compliance) return null;
              const verified = compliance.verificationStatus === "VERIFIED";
              return (
                <ProductInfoCard key={product.id} product={product} compliance={compliance}>
                  {verified ? (
                    <dl>
                      <DetailRow
                        label="Nutritional information"
                        value={compliance.nutritionalInfo}
                      />
                      <DetailRow label="Serving size" value={compliance.servingSize} />
                    </dl>
                  ) : (
                    <PendingNotice />
                  )}
                </ProductInfoCard>
              );
            })}
          </div>
        </Container>
      </section>

      <section id="manufacturing-information" className="scroll-mt-40 py-14 sm:py-20">
        <Container>
          <Reveal>
            <Eyebrow>Manufacturing information</Eyebrow>
            <h2 className="mt-4 max-w-2xl font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-forest">
              Manufacturing &amp; storage
            </h2>
            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-muted">
              Manufacturer details are shared per product once verified. Batch and
              manufacturing details for the pack you have are printed on the pack label.
            </p>
          </Reveal>

          <div className="mt-9 grid gap-5 lg:grid-cols-2">
            {storefrontProducts.map((product) => {
              const compliance = complianceByProduct.get(product.id);
              if (!compliance) return null;
              const verified = compliance.verificationStatus === "VERIFIED";
              return (
                <ProductInfoCard key={product.id} product={product} compliance={compliance}>
                  {verified ? (
                    <dl>
                      <DetailRow
                        label="Manufacturer / marketer"
                        value={compliance.manufacturerDetails}
                      />
                      <DetailRow
                        label="Storage instructions"
                        value={compliance.storageInstructions}
                      />
                    </dl>
                  ) : (
                    <div className="rounded-xl border border-dashed border-amber/40 bg-amber/10 p-4">
                      <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-amber">
                        Information pending verification
                      </p>
                      <p className="mt-1 text-sm leading-6 text-ink/75">
                        Verified manufacturing information for this product is not yet
                        published. Please refer to the pack label.
                      </p>
                    </div>
                  )}
                </ProductInfoCard>
              );
            })}
          </div>
        </Container>
      </section>

      <section
        id="faq"
        className="scroll-mt-40 border-t border-line bg-white py-14 sm:py-20"
      >
        <Container className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <Eyebrow>Quality FAQ</Eyebrow>
            <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.05] tracking-[-0.02em] text-forest">
              Questions about our products
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-muted">
              Published answers are reviewed before they appear here. For anything we
              have not answered yet, please contact our team.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/faq"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-white"
              >
                All FAQs <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-champagne px-5 py-3 text-[10px] font-bold uppercase tracking-[0.12em] text-forest"
              >
                Contact support
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            {faqs.length > 0 ? (
              <FaqAccordion items={faqs.slice(0, 6)} />
            ) : (
              <div className="rounded-3xl border border-dashed border-sand bg-white p-8 text-sm leading-7 text-muted">
                Published answers will appear here as they are approved.
              </div>
            )}
          </Reveal>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
