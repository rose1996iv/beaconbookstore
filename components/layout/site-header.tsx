"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, ShoppingBag, UserRound, X } from "lucide-react";
import { useState } from "react";

import { SignOutButton } from "@/components/auth/sign-out-button";
import { useCart } from "@/components/providers/cart-provider";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";

type SiteHeaderProps = {
  user?: {
    name?: string | null;
    email?: string | null;
  } | null;
  isAdmin?: boolean;
};

export function SiteHeader({ user, isAdmin = false }: SiteHeaderProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { itemCount } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-navy/8 bg-ivory/90 backdrop-blur-xl">
      <Container className="flex min-h-[76px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-sm font-semibold uppercase tracking-[0.24em] text-ivory">
            BB
          </div>
          <div>
            <p className="font-display text-2xl text-navy">Beacon Bookstore</p>
            <p className="text-[11px] uppercase tracking-[0.24em] text-ink/55">
              Christian books for Myanmar
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {siteConfig.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition",
                pathname === item.href ? "text-navy" : "text-ink/72 hover:text-gold-deep",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/account"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-navy/12 bg-white px-4 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
          >
            <UserRound className="h-4 w-4" />
            {user?.name ?? "Account"}
          </Link>
          {isAdmin ? (
            <Link
              href="/admin"
              className="inline-flex h-11 items-center rounded-full border border-navy/12 bg-white px-4 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
            >
              Admin
            </Link>
          ) : null}
          <Link
            href="/shop"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/12 bg-white text-navy transition hover:border-gold/60 hover:bg-sand"
            aria-label="Search books"
          >
            <Search className="h-4 w-4" />
          </Link>
          <Link
            href="/cart"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy text-ivory transition hover:bg-navy-soft"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-4 w-4" />
            {itemCount > 0 ? (
              <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-semibold text-navy">
                {itemCount}
              </span>
            ) : null}
          </Link>
          {user ? <SignOutButton /> : null}
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/12 bg-white text-navy lg:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open ? (
        <div className="border-t border-navy/8 bg-white/95 lg:hidden">
          <Container className="grid gap-3 py-5">
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-2xl px-4 py-3 text-sm font-medium transition",
                  pathname === item.href
                    ? "bg-sand text-navy"
                    : "text-ink/72 hover:bg-sand/70 hover:text-navy",
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-3">
              <Link
                href="/account"
                className="flex-1 rounded-full border border-navy/12 px-4 py-3 text-center text-sm font-semibold text-navy"
                onClick={() => setOpen(false)}
              >
                {user ? "Account" : "Sign in"}
              </Link>
              {isAdmin ? (
                <Link
                  href="/admin"
                  className="flex-1 rounded-full border border-navy/12 px-4 py-3 text-center text-sm font-semibold text-navy"
                  onClick={() => setOpen(false)}
                >
                  Admin
                </Link>
              ) : null}
              <Link
                href="/shop"
                className="flex-1 rounded-full border border-navy/12 px-4 py-3 text-center text-sm font-semibold text-navy"
                onClick={() => setOpen(false)}
              >
                Search
              </Link>
              <Link
                href="/cart"
                className="relative flex-1 rounded-full bg-navy px-4 py-3 text-center text-sm font-semibold text-ivory"
                onClick={() => setOpen(false)}
              >
                Cart
                {itemCount > 0 ? (
                  <span className="ml-2 rounded-full bg-gold px-2 py-0.5 text-[10px] text-navy">
                    {itemCount}
                  </span>
                ) : null}
              </Link>
            </div>
            {user ? (
              <div className="pt-1">
                <SignOutButton compact />
              </div>
            ) : null}
          </Container>
        </div>
      ) : null}
    </header>
  );
}
