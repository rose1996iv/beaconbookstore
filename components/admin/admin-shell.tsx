import Link from "next/link";
import type { ReactNode } from "react";

import { AdminNav } from "@/components/admin/admin-nav";
import { Container } from "@/components/ui/container";

export function AdminShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Container className="py-10 sm:py-14">
      <div className="grid gap-8 xl:grid-cols-[320px_1fr]">
        <aside className="space-y-5 xl:sticky xl:top-24 xl:self-start">
          <div className="rounded-[2.5rem] border border-navy/10 bg-navy p-6 text-ivory shadow-[0_24px_70px_rgba(21,34,56,0.16)]">
            <p className="text-xs uppercase tracking-[0.28em] text-gold">Admin Portal</p>
            <p className="mt-4 font-display text-4xl leading-none">
              Beacon Bookstore CMS
            </p>
            <p className="myanmar-reading mt-4 text-sm text-ivory/78">
              စာအုပ်များ၊ posts များနဲ့ homepage content တွေကို code မထိဘဲ ဒီနေရာကနေ
              အလွယ်တကူစီမံနိုင်ပါတယ်။
            </p>
            <div className="mt-8">
              <AdminNav />
            </div>
            <Link
              href="/"
              className="mt-6 inline-flex items-center text-sm font-semibold text-gold transition hover:text-white"
            >
              View storefront
            </Link>
          </div>

          <div className="rounded-[2rem] border border-navy/10 bg-white/88 p-5 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
            <p className="text-xs uppercase tracking-[0.26em] text-gold-deep">
              Workflow
            </p>
            <div className="mt-4 space-y-4 text-sm text-ink/76">
              <p>
                1. Books မှာ catalog item အသစ်ထည့်ပြီး print/PDF options ကိုပြင်နိုင်ပါတယ်။
              </p>
              <p>
                2. Posts မှာ journal content တင်ပြီး mobile app API မှာလည်းတူတူသုံးနိုင်ပါတယ်။
              </p>
              <p>
                3. Site Content မှာ homepage copy နဲ့ contact info ကိုတစ်နေရာတည်းကနေပြင်နိုင်ပါတယ်။
              </p>
            </div>
          </div>
        </aside>

        <div className="space-y-6">
          <div className="rounded-[2.5rem] border border-navy/10 bg-white/88 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)] sm:p-8">
            <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">CMS</p>
            <h1 className="mt-4 font-display text-4xl leading-none text-navy sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-ink/76">
              {description}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                "Burmese text fields now use a more readable Myanmar font treatment.",
                "Everything here is backed by the CMS repository layer, ready for a future Prisma/PostgreSQL swap.",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[1.5rem] border border-navy/10 bg-sand/38 px-4 py-3 text-sm text-ink/72"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
          {children}
        </div>
      </div>
    </Container>
  );
}
