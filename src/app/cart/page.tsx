import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CartView } from "@/components/cart/cart-view";
import { Container } from "@/components/ui/ui";

export const metadata: Metadata = {
  title: "Shopping Bag",
  robots: { index: false, follow: true },
};

export default function CartPage() {
  return (
    <>
      <PageHero
        eyebrow="Your selection"
        title="Shopping Bag"
        description="Review your items, apply a coupon and continue to a secure checkout."
        breadcrumbs={[{ label: "Shop", href: "/shop" }, { label: "Bag" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <CartView />
        </Container>
      </section>
    </>
  );
}
