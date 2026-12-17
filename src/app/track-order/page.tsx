import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { TrackOrderView } from "@/components/order/track-order-view";
import { Container } from "@/components/ui/ui";

export const metadata: Metadata = {
  title: "Track Your Order",
  description: "Check the status of your Real Sweetener order.",
  alternates: { canonical: "/track-order" },
  robots: { index: false, follow: true },
};

export default function TrackOrderPage() {
  return (
    <>
      <PageHero
        eyebrow="Order support"
        title="Track Your Order"
        description="Enter your order ID to see the latest status of your delivery."
        breadcrumbs={[{ label: "Track Order" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <TrackOrderView />
        </Container>
      </section>
    </>
  );
}
