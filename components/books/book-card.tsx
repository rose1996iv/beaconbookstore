import Link from "next/link";
import { ArrowUpRight, ShoppingBag } from "lucide-react";

import { BookCover } from "@/components/ui/book-cover";
import { getLowestBookPrice } from "@/lib/catalog";
import { cn, formatPrice, isMyanmarText } from "@/lib/utils";
import type { Book } from "@/lib/types";

export function BookCard({ book }: { book: Book }) {
  const titleIsMyanmar = isMyanmarText(book.title);
  const authorIsMyanmar = isMyanmarText(book.author);
  const descriptionIsMyanmar = isMyanmarText(book.shortDescription);
  const lowestPrice = getLowestBookPrice(book);

  return (
    <article className="group flex h-full flex-col rounded-[2rem] border border-navy/10 bg-white/90 p-4 shadow-[0_20px_50px_rgba(26,35,51,0.08)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_70px_rgba(26,35,51,0.12)]">
      <Link href={`/shop/${book.slug}`} className="block">
        <BookCover book={book} compact className="min-h-[320px]" />
      </Link>
      <div className="flex flex-1 flex-col px-2 pb-2 pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold-deep">
              {book.language}
            </p>
            <Link href={`/shop/${book.slug}`} className="mt-2 block">
              <h3
                className={cn(
                  "text-navy transition group-hover:text-gold-deep",
                  titleIsMyanmar
                    ? "myanmar-heading font-sans text-[1.6rem] font-semibold"
                    : "font-display text-2xl leading-tight",
                )}
              >
                {book.title}
              </h3>
            </Link>
          </div>
          <ArrowUpRight className="mt-1 h-5 w-5 text-navy/35 transition group-hover:text-gold-deep" />
        </div>
        <p className={cn("mt-3 text-sm text-ink/70", authorIsMyanmar && "myanmar-reading")}>
          {book.author}
        </p>
        <p
          className={cn(
            "mt-4 flex-1 text-sm leading-7 text-ink/80",
            descriptionIsMyanmar && "myanmar-reading",
          )}
        >
          {book.shortDescription}
        </p>
        <p className="mt-3 text-xs uppercase tracking-[0.22em] text-ink/48">
          Print + PDF available
        </p>
        <div className="mt-6 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-ink/45">From</p>
            <p className="text-lg font-semibold text-navy">
              {formatPrice(lowestPrice, book.currency)}
            </p>
          </div>
          <Link
            href={`/shop/${book.slug}`}
            className="inline-flex items-center gap-2 rounded-full border border-navy/12 px-4 py-2 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
          >
            <ShoppingBag className="h-4 w-4" />
            View book
          </Link>
        </div>
      </div>
    </article>
  );
}

