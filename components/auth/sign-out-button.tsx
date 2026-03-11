"use client";

import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

export function SignOutButton({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={() => signOut({ callbackUrl: "/" })}
      className={
        compact
          ? "inline-flex items-center justify-center rounded-full border border-navy/12 bg-white px-4 py-2 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
          : "inline-flex h-11 items-center gap-2 rounded-full border border-navy/12 bg-white px-4 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
      }
    >
      <LogOut className="h-4 w-4" />
      Sign out
    </button>
  );
}

