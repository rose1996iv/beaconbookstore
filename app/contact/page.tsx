import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getCmsSiteContent } from "@/lib/cms/repository";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Contact",
  description:
    "Reach out to Beacon Bookstore for order help, bookstore questions, and ministry partnerships.",
  path: "/contact",
});

export default async function ContactPage() {
  const site = await getCmsSiteContent();

  return (
    <Container className="py-16">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2.5rem] border border-navy/10 bg-white/82 p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
          <SectionHeading
            eyebrow="Contact"
            title="We’d be glad to help"
            description="If you have questions about books, shipping, or church orders, send us a message and we’ll reply as soon as we can."
          />
          <div className="mt-8 space-y-4 text-sm leading-7 text-ink/76">
            <p>
              <span className="font-semibold text-navy">Email:</span> {site.contact.email}
            </p>
            <p>
              <span className="font-semibold text-navy">Location:</span> {site.contact.location}
            </p>
            <p>
              <span className="font-semibold text-navy">Hours:</span> {site.contact.hours}
            </p>
          </div>
        </div>

        <form className="rounded-[2.5rem] border border-navy/10 bg-white/82 p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
          <div className="grid gap-4">
            <input type="text" placeholder="Your name" className="h-12 rounded-full border border-navy/12 bg-white px-5 text-sm outline-none placeholder:text-ink/40 focus:border-gold/60" />
            <input type="email" placeholder="Email address" className="h-12 rounded-full border border-navy/12 bg-white px-5 text-sm outline-none placeholder:text-ink/40 focus:border-gold/60" />
            <input type="text" placeholder="Subject" className="h-12 rounded-full border border-navy/12 bg-white px-5 text-sm outline-none placeholder:text-ink/40 focus:border-gold/60" />
            <textarea placeholder="How can we help?" rows={6} className="rounded-[1.5rem] border border-navy/12 bg-white px-5 py-4 text-sm outline-none placeholder:text-ink/40 focus:border-gold/60" />
            <button type="submit" className="inline-flex h-12 items-center justify-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory transition hover:bg-navy-soft">
              Send message
            </button>
          </div>
        </form>
      </div>
    </Container>
  );
}
