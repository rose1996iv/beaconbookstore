import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Return & Refund Policy",
  description: "Return and refund policy for Beacon Bookstore.",
  path: "/refund-policy",
});

export default function RefundPolicyPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-4xl rounded-[2.5rem] border border-navy/10 bg-white/85 p-10 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Policy</p>
        <h1 className="mt-4 font-display text-5xl leading-none text-navy">
          Return and Refund Policy
        </h1>
        <div className="mt-8 space-y-5 text-base leading-8 text-ink/78">
          <p>
            Customers should contact Beacon Bookstore promptly if a book arrives
            damaged or the wrong item is delivered.
          </p>
          <p>
            Refund and replacement decisions should be based on product condition,
            order accuracy, and local shipping realities. Clear communication is
            essential for trust.
          </p>
          <p>
            Before public launch, replace this placeholder with your exact operational
            refund timeline, eligibility conditions, and support process.
          </p>
        </div>
      </div>
    </Container>
  );
}

