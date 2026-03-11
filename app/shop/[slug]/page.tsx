import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { BookGrid } from "@/components/books/book-grid";
import { BookPurchasePanel } from "@/components/books/book-purchase-panel";
import { BookCover } from "@/components/ui/book-cover";
import { Container } from "@/components/ui/container";
import {
  getCategoryBySlug,
  getRelatedBooks,
} from "@/lib/cms/queries";
import { getCmsBookBySlug } from "@/lib/cms/repository";
import { createMetadata } from "@/lib/site";
import { cn, isMyanmarText } from "@/lib/utils";

type BookDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: BookDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const book = await getCmsBookBySlug(slug);

  if (!book) {
    return createMetadata({
      title: "Book not found",
      description: "The requested book could not be found.",
      path: `/shop/${slug}`,
    });
  }

  return createMetadata({
    title: book.title,
    description: book.shortDescription,
    path: `/shop/${book.slug}`,
  });
}

export default async function BookDetailPage({ params }: BookDetailPageProps) {
  const { slug } = await params;
  const book = await getCmsBookBySlug(slug);

  if (!book) {
    notFound();
  }

  const relatedBooks = await getRelatedBooks(book);
  const categoryNames = await Promise.all(
    book.categories.map(async (categorySlug) => {
      const category = await getCategoryBySlug(categorySlug);
      return category?.name ?? categorySlug;
    }),
  );
  const titleIsMyanmar = isMyanmarText(book.title);
  const descriptionIsMyanmar = isMyanmarText(book.description);

  return (
    <Container className="py-16">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
        <BookCover book={book} className="mx-auto min-h-[520px] w-full max-w-md" />

        <div className="space-y-8">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">
              {book.author}
            </p>
            <h1
              className={cn(
                "mt-4 text-navy",
                titleIsMyanmar
                  ? "myanmar-heading font-sans text-4xl font-semibold sm:text-5xl"
                  : "font-display text-5xl leading-none",
              )}
            >
              {book.title}
            </h1>
            <p
              className={cn(
                "mt-5 max-w-3xl text-base leading-8 text-ink/80",
                descriptionIsMyanmar && "myanmar-reading",
              )}
            >
              {book.description}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[1.75rem] border border-navy/10 bg-white/80 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">Details</p>
              <dl className="mt-4 space-y-3 text-sm text-ink/75">
                <div className="flex justify-between gap-4">
                  <dt>Language</dt>
                  <dd className="font-semibold text-navy">{book.language}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Format</dt>
                  <dd className="font-semibold text-navy">{book.format}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Pages</dt>
                  <dd className="font-semibold text-navy">{book.pages}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Published</dt>
                  <dd className="font-semibold text-navy">{book.publishedYear}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Purchase formats</dt>
                  <dd className="font-semibold text-navy">Print and PDF</dd>
                </div>
              </dl>
            </div>
            <div className="rounded-[1.75rem] border border-navy/10 bg-white/80 p-5">
              <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">Book data</p>
              <dl className="mt-4 space-y-3 text-sm text-ink/75">
                <div className="space-y-1">
                  <dt>Categories</dt>
                  <dd className="font-semibold text-navy">
                    {categoryNames.join(" · ")}
                  </dd>
                </div>
                <div className="space-y-1">
                  <dt>ISBN</dt>
                  <dd className="font-semibold text-navy">{book.isbn}</dd>
                </div>
                <div className="space-y-1">
                  <dt>Stock status</dt>
                  <dd className="font-semibold text-navy">
                    {book.stock > 0 ? "In stock" : "Out of stock"}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          <BookPurchasePanel book={book} />
        </div>
      </div>

      <section className="mt-20 space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Related books</p>
          <h2 className="mt-3 font-display text-4xl text-navy">
            More books from the same reading path
          </h2>
        </div>
        <BookGrid books={relatedBooks} />
      </section>
    </Container>
  );
}
