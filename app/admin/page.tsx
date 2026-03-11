import { BookOpenText, FileText, PanelsTopLeft } from "lucide-react";

import { AdminShell } from "@/components/admin/admin-shell";
import {
  getCmsBooks,
  getCmsPosts,
  getCmsSiteContent,
} from "@/lib/cms/repository";

export default async function AdminOverviewPage() {
  const [books, posts, site] = await Promise.all([
    getCmsBooks(),
    getCmsPosts(),
    getCmsSiteContent(),
  ]);

  return (
    <AdminShell
      title="Overview"
      description="Manage the storefront, editorial content, and API-backed resources from one place. The admin experience is now organized for day-to-day content editing, while the repository layer stays ready for a future Prisma/PostgreSQL backend."
    >
      <div className="grid gap-5 md:grid-cols-3">
        {[
          {
            icon: BookOpenText,
            label: "Books",
            value: String(books.length),
            text: "Catalog items ready for storefront and mobile API usage.",
          },
          {
            icon: FileText,
            label: "Posts",
            value: String(posts.length),
            text: "Editorial content for reading guides, updates, and ministry posts.",
          },
          {
            icon: PanelsTopLeft,
            label: "Site content",
            value: site.contact.email,
            text: "Homepage and contact content managed centrally.",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-[2rem] border border-navy/10 bg-white/85 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]"
          >
            <item.icon className="h-5 w-5 text-gold-deep" />
            <p className="mt-4 text-xs uppercase tracking-[0.26em] text-gold-deep">
              {item.label}
            </p>
            <p className="mt-3 font-display text-4xl text-navy">{item.value}</p>
            <p className="mt-3 text-sm leading-7 text-ink/75">{item.text}</p>
          </div>
        ))}
      </div>
    </AdminShell>
  );
}
