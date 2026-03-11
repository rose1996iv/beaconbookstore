import Link from "next/link";
import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { SectionHeading } from "@/components/ui/section-heading";
import { getPublishedCmsPosts } from "@/lib/cms/repository";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Journal",
  description:
    "Read Beacon Bookstore journal posts, reading guides, and ministry reflections.",
  path: "/journal",
});

export default async function JournalPage() {
  const posts = await getPublishedCmsPosts();

  return (
    <Container className="py-16">
      <SectionHeading
        eyebrow="Journal"
        title="Reading guides, ministry notes, and bookstore updates"
        description="Editorial content managed through the CMS and exposed through the future-proof API layer."
      />
      <div className="mt-10">
        {posts.length ? (
          <div className="grid gap-5 lg:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-[2rem] border border-navy/10 bg-white/85 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">
                  {post.publishedAt}
                </p>
                <h2 className="mt-3 font-display text-4xl text-navy">{post.title}</h2>
                <p className="mt-4 text-sm leading-7 text-ink/76">{post.excerpt}</p>
                <Link
                  href={`/journal/${post.slug}`}
                  className="mt-5 inline-flex rounded-full border border-navy/12 px-4 py-2 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
                >
                  Read post
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No published posts yet"
            description="New reading guides and bookstore updates will appear here once they are published."
            actionHref="/shop"
            actionLabel="Browse books"
          />
        )}
      </div>
    </Container>
  );
}
