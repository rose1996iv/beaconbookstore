import { notFound } from "next/navigation";
import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { createMetadata } from "@/lib/site";
import { getCmsPostBySlug } from "@/lib/cms/repository";

type JournalDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: JournalDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getCmsPostBySlug(slug);

  if (!post) {
    return createMetadata({
      title: "Post not found",
      description: "The requested post could not be found.",
      path: `/journal/${slug}`,
    });
  }

  return createMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/journal/${slug}`,
  });
}

export default async function JournalDetailPage({
  params,
}: JournalDetailPageProps) {
  const { slug } = await params;
  const post = await getCmsPostBySlug(slug);

  if (!post || post.status !== "published") {
    notFound();
  }

  return (
    <Container className="py-16">
      <article className="mx-auto max-w-4xl rounded-[2.5rem] border border-navy/10 bg-white/85 p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)] sm:p-10">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">
          {post.publishedAt}
        </p>
        <h1 className="mt-4 font-display text-5xl leading-none text-navy">
          {post.title}
        </h1>
        <p className="mt-4 text-sm text-ink/65">{post.author}</p>
        <div className="mt-8 space-y-5 text-base leading-8 text-ink/80">
          {post.content.split("\n\n").map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </article>
    </Container>
  );
}
