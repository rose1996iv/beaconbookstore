import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Checkout Cancelled",
  description: "Stripe Checkout was cancelled before the order was completed.",
  path: "/checkout/cancel",
});

export default function CheckoutCancelPage() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-3xl rounded-[2.5rem] border border-navy/10 bg-white/85 p-10 text-center shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Checkout cancelled</p>
        <h1 className="mt-4 font-display text-5xl leading-none text-navy">
          Your order has not been placed
        </h1>
        <p className="mt-5 text-base leading-8 text-ink/78">
          You can return to the cart, adjust your selection, or continue browsing
          the bookstore when you’re ready.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/cart">Return to cart</ButtonLink>
          <ButtonLink href="/shop" variant="secondary">
            Keep browsing
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}

