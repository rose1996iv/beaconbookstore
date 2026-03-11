import Link from "next/link";
import {
  ArrowRight,
  BookOpenText,
  HeartHandshake,
  Newspaper,
  ShieldCheck,
} from "lucide-react";

import { BookGrid } from "@/components/books/book-grid";
import { EditorialShelf } from "@/components/home/editorial-shelf";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import {
  getCmsCollections,
  getCmsPosts,
  getCmsSiteContent,
  getCmsTestimonials,
} from "@/lib/cms/repository";
import {
  getBestSellers,
  getFeaturedBooks,
  getNewArrivals,
} from "@/lib/cms/queries";
import { getCmsCategories } from "@/lib/cms/repository";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Beacon Bookstore",
  description:
    "Discover thoughtful Christian books in Myanmar and English for devotion, Bible study, family life, and ministry.",
  path: "/",
});

export default async function HomePage() {
  const [featuredBooks, newArrivals, bestSellers, site, posts] = await Promise.all([
    getFeaturedBooks(),
    getNewArrivals(),
    getBestSellers(),
    getCmsSiteContent(),
    getCmsPosts(),
  ]);
  const featuredCategories = getCmsCategories().slice(0, 6);
  const collections = getCmsCollections();
  const testimonials = getCmsTestimonials();
  const recentPosts = posts.filter((post) => post.status === "published").slice(0, 3);

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden py-12 sm:py-16 lg:py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
            <div className="animate-fade-up space-y-7">
              <p className="inline-flex rounded-full border border-gold/35 bg-white/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
                {site.home.heroEyebrow}
              </p>
              <div className="space-y-5">
                <h1 className="max-w-4xl font-display text-5xl leading-none text-navy sm:text-6xl lg:text-7xl">
                  {site.home.heroTitle}
                </h1>
                <p className="max-w-2xl text-base leading-8 text-ink/80 sm:text-lg">
                  {site.home.heroDescription}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/shop">Shop the collection</ButtonLink>
                <ButtonLink href="/journal" variant="secondary">
                  Read the journal
                </ButtonLink>
              </div>
              <div className="grid gap-4 pt-4 sm:grid-cols-3">
                {[
                  {
                    icon: BookOpenText,
                    label: "Bilingual catalog",
                    text: "Myanmar and English titles curated for church life.",
                  },
                  {
                    icon: ShieldCheck,
                    label: "Trusted selection",
                    text: "Carefully chosen books grounded in Scripture.",
                  },
                  {
                    icon: HeartHandshake,
                    label: "Pastoral tone",
                    text: "Reading that feels reverent, warm, and useful.",
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[1.75rem] border border-navy/10 bg-white/75 p-5 shadow-[0_18px_40px_rgba(26,35,51,0.07)]"
                  >
                    <item.icon className="h-5 w-5 text-gold-deep" />
                    <p className="mt-4 text-sm font-semibold text-navy">{item.label}</p>
                    <p className="mt-2 text-sm leading-7 text-ink/72">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="animate-fade-up rounded-[2.75rem] border border-white/45 bg-[linear-gradient(145deg,#1a2b4b_0%,#24385f_48%,#b18d57_120%)] p-6 text-ivory shadow-[0_35px_90px_rgba(21,34,56,0.18)] [animation-delay:120ms]">
              <div className="grid gap-5 sm:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-[2rem] border border-white/12 bg-white/7 p-6">
                  <p className="text-xs uppercase tracking-[0.28em] text-gold">
                    Featured shelf
                  </p>
                  <h2 className="mt-5 font-display text-4xl leading-none">
                    Myanmar devotionals and study guides for everyday faith.
                  </h2>
                  <p className="mt-4 text-sm leading-7 text-ivory/78">
                    From quiet-hour reflections to Bible study companions, our
                    collection is chosen to nourish prayer, discipleship, and
                    faithful reading habits.
                  </p>
                  <Link
                    href="/categories/myanmar-books"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition hover:text-white"
                  >
                    Browse Myanmar books
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="grid gap-4">
                  <div className="rounded-[1.75rem] border border-white/12 bg-white/7 p-5">
                    <p className="text-xs uppercase tracking-[0.24em] text-gold">
                      New arrivals
                    </p>
                    <p className="mt-3 font-display text-3xl">
                      Prayerful, readable, and book-first on every screen.
                    </p>
                  </div>
                  <div className="rounded-[1.75rem] border border-white/12 bg-[#f6efe4] p-5 text-navy">
                    <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">
                      Reader note
                    </p>
                    <p className="mt-3 text-sm leading-7 text-navy/78">
                      {site.home.readerNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Featured books"
            title="A thoughtful shelf for study, prayer, and Christian living"
            description="Carefully selected books that pair theological depth with pastoral warmth for Myanmar readers."
          />
          <BookGrid books={featuredBooks} />
        </Container>
      </section>

      <section className="py-12">
        <Container className="space-y-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Browse by category"
              title="Discover books by the kind of reading season you’re in"
            />
            <ButtonLink href="/categories" variant="ghost">
              View all categories
            </ButtonLink>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {featuredCategories.map((category) => (
              <Link
                key={category.slug}
                href={`/categories/${category.slug}`}
                className={`rounded-[2rem] bg-gradient-to-br ${category.accent} p-[1px] shadow-[0_20px_50px_rgba(26,35,51,0.08)] transition hover:-translate-y-1`}
              >
                <div className="h-full rounded-[calc(2rem-1px)] bg-white/92 p-6">
                  <p className="text-xs uppercase tracking-[0.26em] text-gold-deep">
                    Category
                  </p>
                  <h3 className="mt-4 font-display text-3xl text-navy">
                    {category.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-ink/74">
                    {category.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="rounded-[3rem] border border-navy/10 bg-[linear-gradient(180deg,rgba(255,251,245,0.75)_0%,rgba(239,228,209,0.52)_100%)] p-4 shadow-[0_28px_80px_rgba(26,35,51,0.08)] sm:p-6 lg:p-8">
            <div className="grid gap-6 xl:grid-cols-2">
              <EditorialShelf
                eyebrow="New arrivals"
                title="Fresh releases for quiet mornings and deeper study"
                description="Newly added titles for devotional reading, church study, and steady encouragement in Myanmar and English."
                books={newArrivals}
                href="/shop?sort=newest"
                linkLabel="Browse new books"
              />
              <EditorialShelf
                eyebrow="Best sellers"
                title="Books readers return to again and again"
                description="Trusted shelves shaped by repeat orders, family recommendations, and books that serve the church well."
                books={bestSellers}
                href="/shop"
                linkLabel="See best sellers"
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container className="space-y-8">
          <SectionHeading
            eyebrow="Special collections"
            title="Curated shelves for particular church and family needs"
          />
          <div className="grid gap-5 lg:grid-cols-3">
            {collections.map((collection, index) => (
              <div
                key={collection.slug}
                className="rounded-[2rem] border border-navy/10 bg-white/85 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]"
              >
                <p className="text-xs uppercase tracking-[0.26em] text-gold-deep">
                  Collection {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-4 font-display text-3xl text-navy">
                  {collection.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-ink/75">
                  {collection.description}
                </p>
                <Link
                  href={`/shop?category=${collection.categorySlugs[0]}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:text-gold-deep"
                >
                  Explore collection
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="rounded-[2.25rem] border border-navy/10 bg-navy p-8 text-ivory shadow-[0_24px_70px_rgba(21,34,56,0.16)]">
            <p className="text-xs uppercase tracking-[0.28em] text-gold">Our mission</p>
            <h2 className="mt-5 font-display text-5xl leading-none">
              {site.home.missionTitle}
            </h2>
          </div>
          <div className="rounded-[2.25rem] border border-navy/10 bg-white/82 p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
            <p className="text-sm leading-8 text-ink/78">{site.ministry.title}</p>
            <p className="mt-5 text-sm leading-8 text-ink/78">{site.ministry.body}</p>
            <p className="mt-5 text-sm leading-8 text-ink/78">{site.home.missionBody}</p>
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container className="space-y-8">
          <SectionHeading eyebrow="Journal" title="Reading guides and bookstore updates" />
          <div className="grid gap-5 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <article
                key={post.id}
                className="rounded-[2rem] border border-navy/10 bg-white/85 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]"
              >
                <Newspaper className="h-5 w-5 text-gold-deep" />
                <h3 className="mt-4 font-display text-3xl text-navy">{post.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/76">{post.excerpt}</p>
                <Link
                  href={`/journal/${post.slug}`}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-navy transition hover:text-gold-deep"
                >
                  Read post
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container className="space-y-8">
          <SectionHeading eyebrow="Testimonials" title="What readers are saying" align="center" />
          <div className="grid gap-5 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="rounded-[2rem] border border-navy/10 bg-white/85 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]"
              >
                <p className="text-sm leading-8 text-ink/78">“{testimonial.quote}”</p>
                <div className="mt-6 border-t border-navy/10 pt-4">
                  <p className="font-semibold text-navy">{testimonial.name}</p>
                  <p className="text-sm text-ink/62">{testimonial.location}</p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12">
        <Container>
          <div className="rounded-[2.5rem] border border-navy/10 bg-[linear-gradient(135deg,#fbf7f1_0%,#efe4d1_100%)] p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)] sm:p-10">
            <SectionHeading
              eyebrow="Newsletter"
              title={site.newsletter.title}
              description={site.newsletter.description}
            />
            <form className="mt-8 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="h-12 flex-1 rounded-full border border-navy/12 bg-white px-5 text-sm text-ink outline-none ring-0 placeholder:text-ink/40 focus:border-gold/70"
              />
              <button
                type="submit"
                className="inline-flex h-12 items-center justify-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory transition hover:bg-navy-soft"
              >
                Join newsletter
              </button>
            </form>
          </div>
        </Container>
      </section>
    </div>
  );
}
