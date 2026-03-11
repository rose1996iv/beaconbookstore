import type { Metadata } from "next";
import Link from "next/link";

import { BookGrid } from "@/components/books/book-grid";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCmsCategories } from "@/lib/cms/repository";
import { queryBooks } from "@/lib/cms/queries";
import { createMetadata } from "@/lib/site";

type ShopPageProps = {
  searchParams?: Promise<{
    q?: string;
    category?: string;
    language?: string;
    sort?: string;
  }>;
};

export const metadata: Metadata = createMetadata({
  title: "Shop",
  description:
    "Browse Christian books in Myanmar and English across devotionals, theology, prayer, leadership, and family life.",
  path: "/shop",
});

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = (await searchParams) ?? {};
  const books = await queryBooks({
    search: params.q,
    category: params.category,
    language: params.language,
    sort: params.sort,
  });
  const categories = getCmsCategories();

  return (
    <Container className="py-16">
      <div className="rounded-[2.5rem] border border-navy/10 bg-white/75 p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)] sm:p-10">
        <SectionHeading
          eyebrow="Shop"
          title="A calm shelf of Gospel-centered books for Myanmar readers"
          description="Search by title or author, filter by category or language, and sort the catalog according to your reading season."
        />
        <form className="mt-8 grid gap-4 xl:grid-cols-[1.4fr_repeat(3,0.8fr)_auto_auto]">
          <input type="search" name="q" defaultValue={params.q} placeholder="Search books, authors, or topics" className="h-12 rounded-full border border-navy/12 bg-white px-5 text-sm text-ink outline-none placeholder:text-ink/40 focus:border-gold/60" />
          <select name="category" defaultValue={params.category ?? ""} className="h-12 rounded-full border border-navy/12 bg-white px-5 text-sm text-ink outline-none focus:border-gold/60">
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category.slug} value={category.slug}>
                {category.name}
              </option>
            ))}
          </select>
          <select name="language" defaultValue={params.language ?? ""} className="h-12 rounded-full border border-navy/12 bg-white px-5 text-sm text-ink outline-none focus:border-gold/60">
            <option value="">All languages</option>
            <option value="Myanmar">Myanmar</option>
            <option value="English">English</option>
          </select>
          <select name="sort" defaultValue={params.sort ?? ""} className="h-12 rounded-full border border-navy/12 bg-white px-5 text-sm text-ink outline-none focus:border-gold/60">
            <option value="">Featured</option>
            <option value="newest">Newest</option>
            <option value="title">Title A-Z</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
          <button type="submit" className="inline-flex h-12 items-center justify-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory transition hover:bg-navy-soft">
            Apply
          </button>
          <Link href="/shop" className="inline-flex h-12 items-center justify-center rounded-full border border-navy/12 bg-white px-6 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand">
            Reset
          </Link>
        </form>
      </div>

      <div className="mt-10">
        {books.length ? (
          <>
            <p className="mb-6 text-sm text-ink/65">
              Showing {books.length} book{books.length === 1 ? "" : "s"}
            </p>
            <BookGrid books={books} />
          </>
        ) : (
          <EmptyState
            title="No books matched your search"
            description="Try widening your search, choosing another category, or browsing the full catalog."
            actionHref="/shop"
            actionLabel="See all books"
          />
        )}
      </div>
    </Container>
  );
}
