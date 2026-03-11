import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Terms & Conditions",
  description: "Terms and conditions for Beacon Bookstore.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-4xl rounded-[2.5rem] border border-navy/10 bg-white/85 p-10 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Policy</p>
        <h1 className="mt-4 font-display text-5xl leading-none text-navy">
          Terms and Conditions
        </h1>
        <div className="mt-8 space-y-5 text-base leading-8 text-ink/78">
          <p>
            By using Beacon Bookstore, customers agree to provide accurate order
            information and to use the site respectfully and lawfully.
          </p>
          <p>
            Product availability, pricing, and shipping timelines may change as the
            catalog grows. Orders are subject to confirmation and stock availability.
          </p>
          <p>
            This demo storefront is a production-minded scaffold and should be
            reviewed with your legal and operational requirements before public
            launch.
          </p>
        </div>
      </div>
    </Container>
  );
}

