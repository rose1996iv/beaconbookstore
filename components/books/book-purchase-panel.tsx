"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag } from "lucide-react";

import { getBookPurchaseOptions } from "@/lib/catalog";
import { QuantityStepper } from "@/components/ui/quantity-stepper";
import { useCart } from "@/components/providers/cart-provider";
import { formatPrice } from "@/lib/utils";
import type { Book, PurchaseVariant } from "@/lib/types";

export function BookPurchasePanel({ book }: { book: Book }) {
  const { addItem } = useCart();
  const [variant, setVariant] = useState<PurchaseVariant>("print");
  const [quantity, setQuantity] = useState(1);
  const options = getBookPurchaseOptions(book);
  const selectedOption =
    options.find((option) => option.key === variant) ?? options[0];
  const inStock =
    selectedOption.deliveryType === "digital"
      ? true
      : (selectedOption.stock ?? 0) > 0;
  const resolvedQuantity =
    selectedOption.deliveryType === "digital" ? 1 : quantity;

  return (
    <div className="rounded-[2rem] border border-navy/10 bg-white/85 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-deep">
        {book.language} edition
      </p>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {options.map((option) => (
          <button
            key={option.key}
            type="button"
            onClick={() => setVariant(option.key)}
            className={`rounded-[1.5rem] border p-4 text-left transition ${
              variant === option.key
                ? "border-gold/70 bg-sand/70 shadow-[0_12px_28px_rgba(26,35,51,0.06)]"
                : "border-navy/10 bg-white hover:border-gold/40"
            }`}
          >
            <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">
              {option.label}
            </p>
            <p className="mt-3 text-xl font-semibold text-navy">
              {formatPrice(option.price, option.currency)}
            </p>
            <p className="mt-2 text-sm leading-7 text-ink/72">{option.note}</p>
          </button>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between gap-6">
        <div>
          <p className="text-3xl font-semibold text-navy">
            {formatPrice(selectedOption.price, selectedOption.currency)}
          </p>
          <p className="mt-1 text-sm text-ink/70">
            {selectedOption.deliveryType === "digital"
              ? "Delivered as a PDF to the signed-in account"
              : inStock
                ? `${selectedOption.stock} copies available`
                : "Currently out of stock"}
          </p>
        </div>
        {selectedOption.deliveryType === "physical" ? (
          <QuantityStepper
            value={quantity}
            max={selectedOption.stock || 1}
            onChange={setQuantity}
          />
        ) : (
          <div className="inline-flex h-12 items-center rounded-full border border-navy/12 bg-white px-5 text-sm font-semibold text-navy">
            Qty 1
          </div>
        )}
      </div>
      <div className="mt-6 grid gap-3">
        <button
          type="button"
          onClick={() => addItem(book, variant, resolvedQuantity)}
          disabled={!inStock}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-navy-soft disabled:cursor-not-allowed disabled:bg-navy/30"
        >
          <ShoppingBag className="h-4 w-4" />
          Add to cart
        </button>
        <Link
          href={
            inStock
              ? `/checkout?buyNow=${book.slug}&variant=${variant}&quantity=${resolvedQuantity}`
              : "#"
          }
          aria-disabled={!inStock}
          className="inline-flex items-center justify-center rounded-full border border-navy/12 bg-white px-5 py-3 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand aria-disabled:pointer-events-none aria-disabled:opacity-50"
        >
          Buy now
        </Link>
      </div>
      <p className="mt-4 text-xs leading-6 text-ink/58">
        Sign-in is required at checkout so printed orders and PDF downloads stay
        connected to your reader account.
      </p>
    </div>
  );
}

