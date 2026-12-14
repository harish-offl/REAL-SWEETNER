import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { OrderView } from "@/components/order/order-view";
import { Container } from "@/components/ui/ui";

export const metadata: Metadata = {
  title: "Order Confirmation",
  robots: { index: false, follow: false },
};

export default async function OrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      <PageHero
        eyebrow="Thank you"
        title="Your order"
        description="Here are the details of your order. Keep your order ID handy to track its progress."
        breadcrumbs={[{ label: "Order" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <OrderView id={id} />
        </Container>
      </section>
    </>
  );
}
