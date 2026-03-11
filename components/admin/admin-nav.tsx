"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const navItems = [
  { href: "/admin", label: "Overview", hint: "Summary and quick links" },
  { href: "/admin/books", label: "Books", hint: "Catalog and PDF options" },
  { href: "/admin/posts", label: "Posts", hint: "Journal and announcements" },
  { href: "/admin/site", label: "Site Content", hint: "Homepage and contact copy" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <div className="grid gap-2">
      {navItems.map((item) => {
        const active =
          item.href === "/admin"
            ? pathname === item.href
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "rounded-[1.5rem] border px-4 py-3 transition",
              active
                ? "border-white/15 bg-white/12 text-white shadow-[0_14px_30px_rgba(0,0,0,0.12)]"
                : "border-transparent text-ivory/82 hover:border-white/10 hover:bg-white/7 hover:text-white",
            )}
          >
            <p className="text-sm font-semibold">{item.label}</p>
            <p className="mt-1 text-xs text-current/75">{item.hint}</p>
          </Link>
        );
      })}
    </div>
  );
}
