import type { Metadata } from "next";

import { CheckoutSuccessReset } from "@/components/checkout/checkout-success-reset";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Order Success",
  description: "Beacon Bookstore order completed successfully.",
  path: "/checkout/success",
});

export default function CheckoutSuccessPage() {
  return (
    <Container className="py-16">
      <CheckoutSuccessReset />
      <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-navy/10 bg-white/85 p-10 text-center shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Order received</p>
        <h1 className="mt-4 font-display text-5xl leading-none text-navy">
          Thank you for your order
        </h1>
        <p className="mt-5 text-base leading-8 text-ink/78">
          Your payment was completed through Stripe Checkout. In a real production
          setup, this page is where you would confirm fulfillment details, save the
          order to your database, and attach purchased PDF files to the reader
          account for download.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/account">Go to account</ButtonLink>
          <ButtonLink href="/order-tracking" variant="secondary">
            Track print orders
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}

