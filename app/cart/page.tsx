import type { Metadata } from "next";

import { CartPageContent } from "@/components/cart/cart-page-content";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Cart",
  description: "Review selected books before continuing to checkout.",
  path: "/cart",
});

export default function CartPage() {
  return (
    <Container className="py-16">
      <SectionHeading
        eyebrow="Cart"
        title="Your selected books"
        description="Review quantities, remove items, and continue to Stripe Checkout when you’re ready."
      />
      <div className="mt-10">
        <CartPageContent />
      </div>
    </Container>
  );
}

