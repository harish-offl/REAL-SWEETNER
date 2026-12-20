import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply when you use the Real Sweetener website and store.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="Please read these terms carefully before using our website or placing an order."
      updated="December 2026"
      sections={[
        {
          heading: "Using our website",
          paragraphs: [
            "By accessing this website you agree to these terms. You must use the site lawfully and must not attempt to disrupt it, gain unauthorised access or misuse its content.",
          ],
        },
        {
          heading: "Product information",
          paragraphs: [
            "We work to keep product information accurate and current. Ingredient, nutrition and packaging details may change, and the information printed on the pack you receive is the definitive source. Always refer to the pack label before use.",
          ],
        },
        {
          heading: "Orders and pricing",
          paragraphs: [
            "All prices are shown in Indian Rupees (INR) and include applicable taxes unless stated otherwise. We reserve the right to refuse or cancel an order where there is an error in pricing, availability or payment.",
            "An order is confirmed only once you receive a confirmation from us.",
          ],
        },
        {
          heading: "Payment",
          items: [
            "Orders are requested through WhatsApp and are confirmed by our team.",
            "Razorpay online payments are not currently available.",
            "You are responsible for providing accurate payment and delivery details.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            "The Real Sweetener name, logo, product names, text, design and graphics on this site are owned by us or our licensors and may not be copied or reused without permission.",
          ],
        },
        {
          heading: "Limitation of liability",
          paragraphs: [
            "To the extent permitted by law, we are not liable for indirect or consequential loss arising from use of this website. Nothing in these terms limits rights you have under applicable consumer law.",
          ],
        },
        {
          heading: "Governing law",
          paragraphs: [
            "These terms are governed by the laws of India, and disputes are subject to the jurisdiction of the courts of Kerala.",
          ],
        },
      ]}
    />
  );
}
