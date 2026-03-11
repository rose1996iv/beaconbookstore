import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "FAQ",
  description:
    "Read common questions about Beacon Bookstore ordering, shipping, languages, returns, and payment.",
  path: "/faq",
});

const faqs = [
  {
    question: "Do you offer both Myanmar and English books?",
    answer:
      "Yes. The bookstore is designed for Myanmar readers and includes both Myanmar-language and English-language titles across many categories.",
  },
  {
    question: "How does payment work?",
    answer:
      "This demo uses Stripe Checkout. In production you can connect your Stripe account and later extend payment options as needed.",
  },
  {
    question: "Can I buy PDF versions as well as printed books?",
    answer:
      "Yes. The storefront now models both printed editions and PDF downloads. PDFs are treated as digital purchases so they can later be tied to a signed-in account library.",
  },
  {
    question: "Do I need an account before checkout?",
    answer:
      "Yes. Beacon Bookstore now requires authentication before checkout so order history, print purchases, and future PDF downloads can stay connected to a reader account.",
  },
  {
    question: "Can churches place larger orders?",
    answer:
      "Yes. Use the contact page for ministry, school, or church orders, and we can discuss quantity availability and fulfillment.",
  },
  {
    question: "Will this store support a real database later?",
    answer:
      "Yes. The mock catalog is already separated into reusable data and query layers so Prisma + PostgreSQL can be introduced with minimal UI changes.",
  },
];

export const dynamic = "force-static";

export default function FAQPage() {
  return (
    <Container className="py-16">
      <SectionHeading
        eyebrow="FAQ"
        title="Common questions from readers"
        description="A few quick answers about ordering, payment, catalog languages, and how this storefront is structured."
      />
      <div className="mt-10 grid gap-4">
        {faqs.map((faq) => (
          <details
            key={faq.question}
            className="rounded-[2rem] border border-navy/10 bg-white/82 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]"
          >
            <summary className="cursor-pointer list-none font-display text-2xl text-navy">
              {faq.question}
            </summary>
            <p className="mt-4 text-sm leading-7 text-ink/76">{faq.answer}</p>
          </details>
        ))}
      </div>
    </Container>
  );
}

