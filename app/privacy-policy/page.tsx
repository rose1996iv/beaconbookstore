import type { Metadata } from "next";

import { Container } from "@/components/ui/container";
import { createMetadata } from "@/lib/site";

export const metadata: Metadata = createMetadata({
  title: "Privacy Policy",
  description: "Privacy policy for Beacon Bookstore.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      paragraphs={[
        "Beacon Bookstore collects only the information needed to process orders, respond to customer support requests, and improve the reading experience on the site.",
        "When checkout is enabled, payment details are handled securely by Stripe. We do not store full card details on this application.",
        "Customer data should be stored responsibly, used only for bookstore operations, and never sold to third parties. In a production launch, this page should be updated with your exact legal and operational practices.",
      ]}
    />
  );
}

function PolicyPage({
  title,
  paragraphs,
}: {
  title: string;
  paragraphs: string[];
}) {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-4xl rounded-[2.5rem] border border-navy/10 bg-white/85 p-10 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Policy</p>
        <h1 className="mt-4 font-display text-5xl leading-none text-navy">{title}</h1>
        <div className="mt-8 space-y-5 text-base leading-8 text-ink/78">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Container>
  );
}

