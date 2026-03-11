import Link from "next/link";

export function EmptyState({
  title,
  description,
  actionHref,
  actionLabel,
}: {
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
}) {
  return (
    <div className="rounded-[2rem] border border-navy/10 bg-white/75 p-8 text-center shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
      <h2 className="font-display text-2xl text-navy">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-ink/75">{description}</p>
      {actionHref && actionLabel ? (
        <Link
          href={actionHref}
          className="mt-6 inline-flex rounded-full bg-navy px-5 py-3 text-sm font-semibold text-ivory transition hover:bg-navy-soft"
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  );
}

