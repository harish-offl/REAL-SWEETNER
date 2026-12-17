import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { AdminDashboard } from "@/components/admin/admin-dashboard";
import { Container } from "@/components/ui/ui";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <>
      <PageHero
        eyebrow="Store management"
        title="Admin Dashboard"
        description="Internal management for demo orders, inventory and verified compliance information."
        breadcrumbs={[{ label: "Admin" }]}
      />
      <section className="py-10 sm:py-14">
        <Container>
          <AdminDashboard />
        </Container>
      </section>
    </>
  );
}
