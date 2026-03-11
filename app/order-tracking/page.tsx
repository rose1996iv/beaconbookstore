import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Order Tracking",
  description: "Order tracking placeholder for future fulfillment updates.",
  path: "/order-tracking",
});

export default function OrderTrackingPage() {
  return (
    <Container className="py-16">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2.5rem] border border-navy/10 bg-white/82 p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
          <SectionHeading
            eyebrow="Order tracking"
            title="Track an order"
            description="This placeholder is ready for a future order lookup flow once checkout persistence and fulfillment data are connected."
          />
        </div>
        <form className="rounded-[2.5rem] border border-navy/10 bg-white/82 p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
          <div className="grid gap-4">
            <input
              type="text"
              placeholder="Order number"
              className="h-12 rounded-full border border-navy/12 bg-white px-5 text-sm outline-none placeholder:text-ink/40 focus:border-gold/60"
            />
            <input
              type="email"
              placeholder="Email address"
              className="h-12 rounded-full border border-navy/12 bg-white px-5 text-sm outline-none placeholder:text-ink/40 focus:border-gold/60"
            />
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory transition hover:bg-navy-soft"
            >
              Track order
            </button>
          </div>
        </form>
      </div>
    </Container>
  );
}

