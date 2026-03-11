import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Shipping Policy",
  description: "Shipping policy for Beacon Bookstore orders in Myanmar.",
  path: "/shipping-policy",
});

export default function ShippingPolicyPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-4xl rounded-[2.5rem] border border-navy/10 bg-white/85 p-10 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Policy</p>
        <h1 className="mt-4 font-display text-5xl leading-none text-navy">
          Shipping Policy
        </h1>
        <div className="mt-8 space-y-5 text-base leading-8 text-ink/78">
          <p>
            Beacon Bookstore aims to ship orders across Myanmar with care and clear
            communication. Estimated delivery times depend on destination and courier
            availability.
          </p>
          <p>
            PDF products are digital items and do not require shipping. They should
            be delivered through the customer account area once download fulfillment
            is connected.
          </p>
          <p>
            Once order persistence is connected, customers can receive shipment
            updates and tracking details through the order tracking page.
          </p>
          <p>
            Packaging should protect books from moisture and handling damage,
            especially during long-distance delivery.
          </p>
        </div>
      </div>
    </Container>
  );
}

