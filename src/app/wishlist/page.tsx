import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { WishlistView } from "@/components/wishlist/wishlist-view";
import { Container } from "@/components/ui/ui";

export const metadata: Metadata = {
  title: "Wishlist",
  robots: { index: false, follow: true },
};

export default function WishlistPage() {
  return (
    <>
      <PageHero
        eyebrow="Saved for later"
        title="Your Wishlist"
        description="A little collection of the products you're considering."
        breadcrumbs={[{ label: "Wishlist" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <WishlistView />
        </Container>
      </section>
    </>
  );
}
