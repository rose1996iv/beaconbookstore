import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "Learn about the mission behind Beacon Bookstore and its commitment to Gospel-centered books for Myanmar readers.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Container className="py-16">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2.5rem] border border-navy/10 bg-navy p-8 text-ivory shadow-[0_24px_70px_rgba(21,34,56,0.16)] sm:p-10">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">About Beacon</p>
          <h1 className="mt-5 font-display text-5xl leading-none">
            A bookstore shaped by reverence, trust, and useful reading.
          </h1>
        </div>
        <div className="rounded-[2.5rem] border border-navy/10 bg-white/82 p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)] sm:p-10">
          <p className="text-base leading-8 text-ink/80">
            Beacon Bookstore was imagined as a quiet and trustworthy place for
            Christians in Myanmar to discover books that strengthen faith, clarify
            doctrine, and support everyday discipleship.
          </p>
          <p className="mt-5 text-base leading-8 text-ink/80">
            We believe books can serve the local church. That is why our catalog is
            intentionally curated around Gospel-centered teaching, Myanmar-language
            accessibility, and readable design on mobile as well as desktop.
          </p>
        </div>
      </div>

      <section className="mt-14 grid gap-8 lg:grid-cols-3">
        {[
          {
            title: "Trustworthy selection",
            text: "We prioritize titles that are biblically faithful, pastorally warm, and genuinely useful for believers, families, and churches.",
          },
          {
            title: "Bilingual accessibility",
            text: "Myanmar and English shelves are both essential, helping readers choose books that suit their comfort, study context, and gifting needs.",
          },
          {
            title: "Prepared for growth",
            text: "The storefront is structured to grow into a full production system with Prisma, PostgreSQL, and richer operational tooling later.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-[2rem] border border-navy/10 bg-white/82 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]"
          >
            <h2 className="font-display text-3xl text-navy">{item.title}</h2>
            <p className="mt-4 text-sm leading-7 text-ink/76">{item.text}</p>
          </div>
        ))}
      </section>

      <section className="mt-14 rounded-[2.5rem] border border-navy/10 bg-[linear-gradient(135deg,#fbf7f1_0%,#efe4d1_100%)] p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)] sm:p-10">
        <SectionHeading
          eyebrow="For churches and families"
          title="We want the bookstore to feel like a thoughtful reading room"
          description="Peaceful to browse, simple to trust, and rich with books that serve prayer, teaching, hospitality, discipleship, and mission."
        />
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/shop">Browse the shop</ButtonLink>
          <ButtonLink href="/contact" variant="secondary">
            Contact us
          </ButtonLink>
        </div>
      </section>
    </Container>
  );
}

