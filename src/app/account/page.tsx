import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { AccountView } from "@/components/account/account-view";
import { Container } from "@/components/ui/ui";

export const metadata: Metadata = {
  title: "My Account",
  robots: { index: false, follow: true },
};

export default function AccountPage() {
  return (
    <>
      <PageHero
        eyebrow="Your account"
        title="My Account"
        description="View your orders, saved products and tracking details."
        breadcrumbs={[{ label: "Account" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <AccountView />
        </Container>
      </section>
    </>
  );
}
