import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { BookGrid } from "@/components/books/book-grid";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { getBooksByCategory, getCategoryBySlug } from "@/lib/cms/queries";
import { createMetadata } from "@/lib/site";

type CategoryPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return createMetadata({
      title: "Category not found",
      description: "The requested category could not be found.",
      path: `/categories/${slug}`,
    });
  }

  return createMetadata({
    title: category.name,
    description: category.description,
    path: `/categories/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const books = await getBooksByCategory(category.slug);

  return (
    <Container className="py-16">
      <div className={`rounded-[2.5rem] bg-gradient-to-br ${category.accent} p-[1px] shadow-[0_20px_50px_rgba(26,35,51,0.08)]`}>
        <div className="rounded-[calc(2.5rem-1px)] bg-white/92 p-8 sm:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Category</p>
          <h1 className="mt-4 font-display text-5xl leading-none text-navy">
            {category.name}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-ink/80">
            {category.description}
          </p>
        </div>
      </div>

      <div className="mt-10">
        {books.length ? (
          <BookGrid books={books} />
        ) : (
          <EmptyState
            title="No books in this category yet"
            description="This shelf is ready for more titles. Browse the full shop while the collection grows."
            actionHref="/shop"
            actionLabel="Visit the shop"
          />
        )}
      </div>
    </Container>
  );
}
