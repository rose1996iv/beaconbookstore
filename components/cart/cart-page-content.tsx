"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";

import { useCart } from "@/components/providers/cart-provider";
import { EmptyState } from "@/components/ui/empty-state";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { BookCover } from "@/components/ui/book-cover";
import { formatPrice } from "@/lib/utils";

export function CartPageContent() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <EmptyState
        title="Your cart is still waiting"
        description="Browse the shelves and gather books for study, devotion, and gifting. Your selected books will appear here."
        actionHref="/shop"
        actionLabel="Browse books"
      />
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
      <div className="grid gap-5">
        {items.map((item) => (
          <article
            key={item.id}
            className="grid gap-5 rounded-[2rem] border border-navy/10 bg-white/85 p-4 shadow-[0_20px_50px_rgba(26,35,51,0.08)] sm:grid-cols-[180px_1fr]"
          >
            <BookCover
              book={item}
              compact
              className="min-h-[220px] max-w-[220px]"
            />
            <div className="flex flex-col justify-between gap-5">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-gold-deep">
                  {item.author}
                </p>
                <h2 className="mt-2 font-display text-3xl leading-tight text-navy">
                  {item.title}
                </h2>
                <p className="mt-4 text-lg font-semibold text-navy">
                  {formatPrice(item.price, item.currency)}
                </p>
                <p className="mt-2 text-sm text-ink/68">{item.variantLabel}</p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                {item.deliveryType === "physical" ? (
                  <QuantityStepper
                    value={item.quantity}
                    max={item.stock}
                    onChange={(quantity) => updateQuantity(item.cartKey, quantity)}
                  />
                ) : (
                  <div className="inline-flex h-12 items-center rounded-full border border-navy/12 bg-white px-5 text-sm font-semibold text-navy">
                    PDF Qty 1
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => removeItem(item.cartKey)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-ink/65 transition hover:text-rose-700"
                >
                  <Trash2 className="h-4 w-4" />
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <aside className="rounded-[2rem] border border-navy/10 bg-white/85 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Order summary</p>
        <div className="mt-6 space-y-4 text-sm text-ink/72">
          <div className="flex items-center justify-between">
            <span>Subtotal</span>
            <span className="font-semibold text-navy">{formatPrice(subtotal, "MMK")}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>Shipping</span>
            <span>
              {items.some((item) => item.deliveryType === "physical")
                ? "Calculated at checkout"
                : "No shipping for PDF-only orders"}
            </span>
          </div>
          <div className="border-t border-navy/10 pt-4">
            <p className="text-xs leading-6 text-ink/60">
              Sign in is required before payment. Stripe Checkout is scaffolded and
              ready for your live keys, and PDF purchases are already modeled as
              digital products for future account-library delivery.
            </p>
          </div>
        </div>
        <Link
          href="/checkout"
          className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-navy-soft"
        >
          Proceed to checkout
        </Link>
      </aside>
    </div>
  );
}

