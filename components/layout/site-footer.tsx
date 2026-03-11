import Link from "next/link";

import { Container } from "@/components/ui/container";
import { getCmsSiteContent } from "@/lib/cms/repository";
import { siteConfig } from "@/lib/site";

export async function SiteFooter() {
  const site = await getCmsSiteContent();

  return (
    <footer className="border-t border-navy/8 bg-navy text-ivory">
      <Container className="grid gap-12 py-14 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div className="space-y-5">
          <p className="font-display text-3xl">Beacon Bookstore</p>
          <p className="max-w-md text-sm leading-7 text-ivory/72">
            Gospel-centered books for Myanmar readers, churches, families, and
            students. Thoughtfully chosen titles in Myanmar and English.
          </p>
          <div className="rounded-[1.5rem] border border-white/12 bg-white/6 p-5">
            <p className="text-xs uppercase tracking-[0.28em] text-gold">Contact</p>
            <p className="mt-3 text-sm text-ivory/80">{site.contact.email}</p>
            <p className="mt-1 text-sm text-ivory/80">{site.contact.location}</p>
          </div>
        </div>

        {siteConfig.footerGroups.map((group) => (
          <div key={group.title}>
            <p className="text-xs uppercase tracking-[0.26em] text-gold">
              {group.title}
            </p>
            <div className="mt-5 grid gap-3">
              {group.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-ivory/75 transition hover:text-white"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </Container>
      <Container className="border-t border-white/10 py-5 text-xs uppercase tracking-[0.24em] text-ivory/48">
        {new Date().getFullYear()} Beacon Bookstore. Read deeply. Walk faithfully.
      </Container>
    </footer>
  );
}
