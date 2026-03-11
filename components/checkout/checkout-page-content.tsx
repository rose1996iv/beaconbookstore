"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

import { useCart } from "@/components/providers/cart-provider";
import { EmptyState } from "@/components/ui/empty-state";
import { BookCover } from "@/components/ui/book-cover";
import { getPurchaseOption } from "@/lib/catalog";
import { formatPrice } from "@/lib/utils";
import type { Book, CartItem, PurchaseVariant } from "@/lib/types";

type CheckoutPageContentProps = {
  buyNowBook?: Book | null;
  buyNowVariant?: PurchaseVariant;
  quantity?: number;
};

export function CheckoutPageContent({
  buyNowBook,
  buyNowVariant = "print",
  quantity = 1,
}: CheckoutPageContentProps) {
  const { items } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkoutItems = useMemo<CartItem[]>(() => {
    if (buyNowBook) {
      const option = getPurchaseOption(buyNowBook, buyNowVariant);

      return [
        {
          cartKey: `${buyNowBook.id}:${buyNowVariant}`,
          id: `${buyNowBook.id}:${buyNowVariant}`,
          bookId: buyNowBook.id,
          slug: buyNowBook.slug,
          title: buyNowBook.title,
          author: buyNowBook.author,
          language: buyNowBook.language,
          variant: buyNowVariant,
          variantLabel: option.label,
          formatLabel: option.formatLabel,
          deliveryType: option.deliveryType,
          price: option.price,
          currency: option.currency,
          stripeAmount: option.stripeAmount,
          stripeCurrency: option.stripeCurrency,
          quantity:
            option.deliveryType === "digital"
              ? 1
              : Math.min(quantity, option.stock ?? buyNowBook.stock),
          stock: option.stock ?? 1,
          coverTheme: buyNowBook.coverTheme,
        },
      ];
    }

    return items;
  }, [buyNowBook, buyNowVariant, items, quantity]);

  const subtotal = checkoutItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  async function handleCheckout() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items: checkoutItems }),
      });

      const payload = (await response.json()) as {
        url?: string;
        error?: string;
      };

      if (!response.ok || !payload.url) {
        throw new Error(
          payload.error ?? "We could not create a Stripe Checkout session.",
        );
      }

      window.location.href = payload.url;
    } catch (checkoutError) {
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Unexpected checkout error.",
      );
      setLoading(false);
    }
  }

  if (checkoutItems.length === 0) {
    return (
      <EmptyState
        title="There’s nothing to check out yet"
        description="Add a few books to your cart first, or return to the shop to discover Myanmar and English Gospel resources."
        actionHref="/shop"
        actionLabel="Return to shop"
      />
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr]">
      <section className="rounded-[2rem] border border-navy/10 bg-white/85 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Checkout</p>
        <h1 className="mt-4 font-display text-4xl text-navy">Complete your order</h1>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-ink/75">
          This demo uses Stripe Checkout for payment. Reader authentication is
          already required before payment so printed orders and PDF purchases can
          stay attached to the same account.
        </p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-[1.5rem] border border-navy/10 bg-sand/55 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">Fulfillment</p>
            <p className="mt-3 text-lg font-semibold text-navy">Print + PDF ready</p>
            <p className="mt-2 text-sm leading-7 text-ink/72">
              Printed books can be shipped across Myanmar, and PDF purchases can be
              delivered through the signed-in account once digital fulfillment is
              connected.
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-navy/10 bg-sand/55 p-5">
            <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">Need help?</p>
            <p className="mt-3 text-lg font-semibold text-navy">hello@beaconbookstore.com</p>
            <p className="mt-2 text-sm leading-7 text-ink/72">
              If Stripe keys are not configured yet, the API will return a helpful
              error instead of silently failing.
            </p>
          </div>
        </div>

        {error ? (
          <div className="mt-6 rounded-[1.5rem] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        ) : null}

        <button
          type="button"
          onClick={handleCheckout}
          disabled={loading}
          className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-navy-soft disabled:cursor-not-allowed disabled:bg-navy/40"
        >
          {loading ? "Redirecting to Stripe..." : "Pay with Stripe Checkout"}
        </button>
        <Link
          href={buyNowBook ? `/shop/${buyNowBook.slug}` : "/cart"}
          className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-navy/12 bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
        >
          {buyNowBook ? "Back to book" : "Back to cart"}
        </Link>
      </section>

      <aside className="rounded-[2rem] border border-navy/10 bg-white/85 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Order summary</p>
        <div className="mt-6 grid gap-5">
          {checkoutItems.map((item) => (
            <div key={item.cartKey} className="grid grid-cols-[96px_1fr] gap-4">
              <BookCover book={item} compact className="min-h-[140px]" />
              <div className="space-y-2">
                <h2 className="font-display text-2xl leading-tight text-navy">
                  {item.title}
                </h2>
                <p className="text-sm text-ink/70">{item.author}</p>
                <p className="text-sm text-ink/70">{item.variantLabel}</p>
                <p className="text-sm text-ink/70">Quantity: {item.quantity}</p>
                <p className="text-lg font-semibold text-navy">
                  {formatPrice(item.price * item.quantity, item.currency)}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 space-y-3 border-t border-navy/10 pt-5 text-sm text-ink/72">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span className="font-semibold text-navy">{formatPrice(subtotal, "MMK")}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Tax & shipping</span>
            <span>
              {checkoutItems.some((item) => item.deliveryType === "physical")
                ? "Added by Stripe"
                : "No shipping for PDF-only orders"}
            </span>
          </div>
        </div>
      </aside>
    </div>
  );
}
