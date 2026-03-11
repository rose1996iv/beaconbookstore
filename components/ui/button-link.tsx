import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const baseStyles =
  "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition duration-300";

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        baseStyles,
        variant === "primary" &&
          "bg-navy text-ivory shadow-[0_12px_30px_rgba(17,31,54,0.18)] hover:-translate-y-0.5 hover:bg-navy-soft",
        variant === "secondary" &&
          "border border-navy/15 bg-white text-navy hover:-translate-y-0.5 hover:border-gold/70 hover:text-gold-deep",
        variant === "ghost" &&
          "text-navy underline decoration-navy/25 underline-offset-4 hover:text-gold-deep",
        className,
      )}
    >
      {children}
    </Link>
  );
}

