import type { Metadata } from "next";
import Link from "next/link";

import { AccountPanel } from "@/components/auth/account-panel";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Container } from "@/components/ui/container";
import { getAuthSession, authSupport } from "@/lib/auth";
import { createMetadata } from "@/lib/site";

type AccountPageProps = {
  searchParams?: Promise<{
    callbackUrl?: string;
  }>;
};

export const metadata: Metadata = createMetadata({
  title: "Account",
  description: "Sign in with Google or email before purchasing books and PDFs.",
  path: "/account",
});

export default async function AccountPage({ searchParams }: AccountPageProps) {
  const params = (await searchParams) ?? {};
  const callbackUrl = params.callbackUrl ?? "/shop";
  const session = await getAuthSession();

  if (!session?.user) {
    return (
      <Container className="py-16">
        <AccountPanel
          callbackUrl={callbackUrl}
          googleEnabled={authSupport.googleEnabled}
          demoEmail={authSupport.demoEmail}
          demoPassword={authSupport.demoPassword}
        />
      </Container>
    );
  }

  return (
    <Container className="py-16">
      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="rounded-[2.5rem] border border-navy/10 bg-navy p-8 text-ivory shadow-[0_24px_70px_rgba(21,34,56,0.16)]">
          <p className="text-xs uppercase tracking-[0.28em] text-gold">Signed in</p>
          <h1 className="mt-5 font-display text-5xl leading-none">
            Welcome back, {session.user.name ?? "Reader"}
          </h1>
          <p className="mt-5 text-sm leading-8 text-ivory/78">
            Your account is now ready for protected checkout, future order history,
            and PDF download access.
          </p>
          <div className="mt-8">
            <SignOutButton />
          </div>
        </div>

        <div className="rounded-[2.5rem] border border-navy/10 bg-white/85 p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
          <p className="text-xs uppercase tracking-[0.26em] text-gold-deep">Account details</p>
          <h2 className="mt-4 font-display text-4xl text-navy">
            {session.user.email}
          </h2>
          <p className="mt-4 text-sm leading-8 text-ink/76">
            PDF purchases can later be surfaced in a personal download library here.
            For now, authentication is already enforced before checkout and digital
            products are marked for account-based delivery.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={callbackUrl}
              className="inline-flex h-12 items-center justify-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory transition hover:bg-navy-soft"
            >
              Continue
            </Link>
            <Link
              href="/shop"
              className="inline-flex h-12 items-center justify-center rounded-full border border-navy/12 bg-white px-6 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
            >
              Browse books
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}

