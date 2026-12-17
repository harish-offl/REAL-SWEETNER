import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Real Sweetener collects, uses and protects your personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="This policy explains what information we collect, how we use it and the choices you have."
      updated="December 2026"
      sections={[
        {
          heading: "Information we collect",
          paragraphs: [
            "We collect information you share with us when you place an order, contact us or subscribe to updates. This can include your name, email address, phone number, delivery address and order details.",
            "We also collect limited technical information automatically, such as your browser type and pages visited, to keep the site secure and improve the experience.",
          ],
        },
        {
          heading: "How we use your information",
          items: [
            "To process and deliver your orders.",
            "To respond to enquiries and provide customer support.",
            "To send order updates and, where you have opted in, occasional product news.",
            "To maintain the security and performance of our website.",
          ],
        },
        {
          heading: "Sharing your information",
          paragraphs: [
            "We share information only with service providers who help us operate the store — for example payment processors, delivery partners and hosting providers. They may only use your information to provide those services.",
            "We do not sell your personal information.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "We use essential cookies and local storage to keep your shopping bag and preferences working. Where analytics or marketing cookies are used, we will provide appropriate notice and choices.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "You can request access to, correction of, or deletion of the personal information we hold about you. To make a request, contact us at hello@realsweetner.com.",
          ],
        },
        {
          heading: "Contact",
          paragraphs: [
            "For privacy questions, email hello@realsweetner.com. We aim to respond within one working day.",
          ],
        },
      ]}
    />
  );
}
