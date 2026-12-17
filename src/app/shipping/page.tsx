import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description:
    "Shipping timelines, charges and delivery information for Real Sweetener orders across India.",
  alternates: { canonical: "/shipping" },
};

export default function ShippingPage() {
  return (
    <LegalPage
      title="Shipping Policy"
      description="Everything you need to know about how we pack, ship and deliver your order."
      updated="December 2026"
      sections={[
        {
          heading: "Where we ship",
          paragraphs: [
            "We currently ship across India. Delivery availability to specific PIN codes is shown at checkout, and cash on delivery may be limited to certain locations.",
          ],
        },
        {
          heading: "Processing time",
          paragraphs: [
            "Orders are typically processed within 1–2 business days of confirmation. Orders placed on Sundays or public holidays are processed on the next working day.",
          ],
        },
        {
          heading: "Delivery time",
          paragraphs: [
            "Most orders arrive within 3–7 business days depending on your location. Remote areas may take a little longer. Delivery timelines are estimates and not guarantees.",
          ],
        },
        {
          heading: "Shipping charges",
          items: [
            "Free shipping on orders over ₹799.",
            "A flat shipping fee applies to orders below ₹799, shown at checkout.",
            "Any taxes or fees are displayed before you confirm your order.",
          ],
        },
        {
          heading: "Order tracking",
          paragraphs: [
            "Once your order ships, you will receive tracking details by email and SMS. You can also follow your order using the Track Order page.",
          ],
        },
        {
          heading: "Failed deliveries",
          paragraphs: [
            "Please ensure your address and phone number are correct. If a delivery cannot be completed, our courier partner will attempt to contact you. Repeated failed deliveries may result in the order being returned to us.",
          ],
        },
        {
          heading: "Damaged or missing items",
          paragraphs: [
            "If your order arrives damaged or an item is missing, contact us within 48 hours with your order ID and clear photos. We will arrange a replacement or refund as appropriate.",
          ],
        },
      ]}
    />
  );
}
