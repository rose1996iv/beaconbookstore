import type { Metadata } from "next";
import Link from "next/link";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCmsCategories } from "@/lib/cms/repository";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Categories",
  description:
    "Browse Beacon Bookstore categories including Bible study, prayer, theology, youth, family, Myanmar books, and English books.",
  path: "/categories",
});

export default function CategoriesPage() {
  const categories = getCmsCategories();

  return (
    <Container className="py-16">
      <SectionHeading
        eyebrow="Categories"
        title="Browse the bookstore by subject, audience, and language"
        description="Choose a reading path that fits your season, from careful Bible study to children’s story books and family discipleship."
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/categories/${category.slug}`}
            className={`rounded-[2rem] bg-gradient-to-br ${category.accent} p-[1px] shadow-[0_20px_50px_rgba(26,35,51,0.08)] transition hover:-translate-y-1`}
          >
            <div className="h-full rounded-[calc(2rem-1px)] bg-white/92 p-6">
              <p className="text-xs uppercase tracking-[0.26em] text-gold-deep">
                Category
              </p>
              <h2 className="mt-4 font-display text-3xl text-navy">{category.name}</h2>
              <p className="mt-3 text-sm leading-7 text-ink/75">
                {category.description}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
