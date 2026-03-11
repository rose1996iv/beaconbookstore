import { cn, isMyanmarText } from "@/lib/utils";
import type { Book } from "@/lib/types";

export function BookCover({
  book,
  className,
  compact = false,
}: {
  book: Pick<Book, "title" | "author" | "coverTheme" | "language">;
  className?: string;
  compact?: boolean;
}) {
  const titleIsMyanmar = isMyanmarText(book.title);
  const authorIsMyanmar = isMyanmarText(book.author);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[1.75rem] border border-white/45 p-5 shadow-[0_28px_70px_rgba(31,38,48,0.14)]",
        className,
      )}
      style={{
        background: `linear-gradient(160deg, ${book.coverTheme.background} 0%, ${book.coverTheme.accent} 120%)`,
        color: book.coverTheme.foreground,
      }}
    >
      <div className="absolute inset-x-4 top-4 h-px bg-white/35" />
      <div className="absolute inset-x-5 bottom-5 h-14 rounded-full bg-black/10 blur-2xl" />
      <div className="relative flex h-full min-h-[260px] flex-col justify-between">
        <div className="space-y-3">
          <span className="inline-flex rounded-full border border-white/30 px-3 py-1 text-[10px] uppercase tracking-[0.28em]">
            {book.language}
          </span>
          <h3
            className={cn(
              "max-w-[13ch]",
              titleIsMyanmar
                ? "myanmar-heading font-sans font-semibold"
                : "font-display leading-none",
              compact
                ? titleIsMyanmar
                  ? "text-[1.7rem]"
                  : "text-2xl"
                : titleIsMyanmar
                  ? "text-[2.45rem] sm:text-[3rem]"
                  : "text-4xl sm:text-5xl",
            )}
          >
            {book.title}
          </h3>
        </div>
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.28em] text-white/75">
            Beacon Bookstore Edition
          </p>
          <p
            className={cn(
              "text-sm text-white/90",
              authorIsMyanmar && "myanmar-reading",
            )}
          >
            {book.author}
          </p>
        </div>
      </div>
    </div>
  );
}

