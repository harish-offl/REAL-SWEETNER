import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CheckoutView } from "@/components/checkout/checkout-view";
import { Container } from "@/components/ui/ui";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Real Sweetener order.",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <>
      <PageHero
        eyebrow="Almost there"
        title="Checkout"
        description="Add your delivery details and send your order request to us on WhatsApp."
        breadcrumbs={[{ label: "Bag", href: "/cart" }, { label: "Checkout" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <CheckoutView />
        </Container>
      </section>
    </>
  );
}
