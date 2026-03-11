import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BookCover } from "@/components/ui/book-cover";
import { formatPrice, isMyanmarText } from "@/lib/utils";
import type { Book } from "@/lib/types";

type EditorialShelfProps = {
  eyebrow: string;
  title: string;
  description: string;
  books: Book[];
  href: string;
  linkLabel: string;
};

export function EditorialShelf({
  eyebrow,
  title,
  description,
  books,
  href,
  linkLabel,
}: EditorialShelfProps) {
  const titleIsMyanmar = isMyanmarText(title);
  const descriptionIsMyanmar = isMyanmarText(description);

  return (
    <section className="rounded-[2.5rem] border border-navy/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.8)_0%,rgba(249,244,236,0.96)_100%)] p-6 shadow-[0_24px_70px_rgba(26,35,51,0.08)] sm:p-8">
      <div className="flex flex-col gap-4 border-b border-navy/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-deep">
            {eyebrow}
          </p>
          <h3
            className={
              titleIsMyanmar
                ? "myanmar-heading text-3xl font-semibold text-navy sm:text-[2.35rem]"
                : "font-display text-4xl leading-none text-navy sm:text-[3rem]"
            }
          >
            {title}
          </h3>
          <p
            className={`max-w-2xl text-sm text-ink/76 sm:text-base ${
              descriptionIsMyanmar ? "myanmar-reading" : "leading-8"
            }`}
          >
            {description}
          </p>
        </div>
        <Link
          href={href}
          className="inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:text-gold-deep"
        >
          {linkLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="-mx-2 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-2 sm:gap-5">
        {books.map((book) => {
          const bookTitleIsMyanmar = isMyanmarText(book.title);
          const bookDescriptionIsMyanmar = isMyanmarText(book.shortDescription);

          return (
            <article
              key={book.id}
              className="min-w-[220px] max-w-[220px] snap-start rounded-[2rem] border border-navy/10 bg-white/92 p-3 shadow-[0_18px_40px_rgba(26,35,51,0.08)] sm:min-w-[240px] sm:max-w-[240px]"
            >
              <Link href={`/shop/${book.slug}`} className="block">
                <BookCover book={book} compact className="min-h-[330px]" />
              </Link>
              <div className="space-y-3 px-2 pb-2 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
                  {book.language}
                </p>
                <Link href={`/shop/${book.slug}`} className="block">
                  <h4
                    className={
                      bookTitleIsMyanmar
                        ? "myanmar-heading text-xl font-semibold text-navy"
                        : "font-display text-[2rem] leading-tight text-navy"
                    }
                  >
                    {book.title}
                  </h4>
                </Link>
                <p className="text-sm text-ink/66">{book.author}</p>
                <p
                  className={`line-clamp-3 text-sm text-ink/74 ${
                    bookDescriptionIsMyanmar ? "myanmar-reading" : "leading-7"
                  }`}
                >
                  {book.shortDescription}
                </p>
                <div className="flex items-center justify-between border-t border-navy/10 pt-4">
                  <p className="text-sm font-semibold text-navy">
                    {formatPrice(book.price, book.currency)}
                  </p>
                  <Link
                    href={`/shop/${book.slug}`}
                    className="text-sm font-semibold text-gold-deep transition hover:text-navy"
                  >
                    View
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
