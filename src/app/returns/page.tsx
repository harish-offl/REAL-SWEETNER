import type { Metadata } from "next";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata: Metadata = {
  title: "Returns & Refunds",
  description:
    "How to return an item and how refunds are processed for Real Sweetener orders.",
  alternates: { canonical: "/returns" },
};

export default function ReturnsPage() {
  return (
    <LegalPage
      title="Returns & Refund Policy"
      description="We want you to be happy with your purchase. Here is how returns and refunds work."
      updated="December 2026"
      sections={[
        {
          heading: "Return window",
          paragraphs: [
            "Unopened products in their original packaging can be returned within 7 days of delivery. For hygiene and food-safety reasons, opened products cannot be returned unless they are damaged or incorrect.",
          ],
        },
        {
          heading: "Eligibility",
          items: [
            "The product is unopened and in its original packaging.",
            "The request is made within 7 days of delivery.",
            "Proof of purchase or order ID is provided.",
            "The item is damaged, defective or not what you ordered.",
          ],
        },
        {
          heading: "How to start a return",
          paragraphs: [
            "Contact us at hello@realsweetner.com with your order ID and a short description of the issue. If the item was damaged, please include photos. Our team will confirm the next steps.",
          ],
        },
        {
          heading: "Refund processing",
          paragraphs: [
            "Once an approved return is received and inspected, refunds are processed to the original payment method within 5–7 business days. Cash on delivery orders may be refunded via bank transfer.",
            "Shipping charges are refunded only where the return is due to our error or a damaged item.",
          ],
        },
        {
          heading: "Exchanges",
          paragraphs: [
            "If you received the wrong item, we will arrange a replacement where stock is available. If a replacement is not possible, we will issue a refund.",
          ],
        },
        {
          heading: "Non-returnable items",
          items: [
            "Opened or partially used products.",
            "Products damaged after delivery due to misuse or improper storage.",
            "Items purchased during final-sale promotions where stated.",
          ],
        },
      ]}
    />
  );
}
