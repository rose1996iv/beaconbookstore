"use client";

import { useMemo, useState } from "react";
import { BookOpenText, Plus, Search } from "lucide-react";

import { cn, formatPrice } from "@/lib/utils";
import type { Book, Category } from "@/lib/types";

type BooksManagerProps = {
  initialBooks: Book[];
  categories: Category[];
};

const emptyBook: Book = {
  id: "",
  slug: "",
  title: "",
  author: "",
  price: 0,
  currency: "MMK",
  stripeAmount: 0,
  stripeCurrency: "usd",
  description: "",
  shortDescription: "",
  language: "English",
  categories: [],
  stock: 0,
  featured: false,
  bestSeller: false,
  newArrival: false,
  pages: 0,
  format: "Paperback",
  isbn: "",
  publishedYear: new Date().getFullYear(),
  coverTheme: {
    background: "#243550",
    foreground: "#f7f1e7",
    accent: "#c9a15d",
  },
};

const fieldClass =
  "myanmar-ui h-12 rounded-full border border-navy/12 bg-white px-5 text-sm text-ink outline-none focus:border-gold/60";
const textAreaClass =
  "myanmar-ui w-full rounded-[1.5rem] border border-navy/12 bg-white px-5 py-4 text-sm text-ink outline-none focus:border-gold/60";
const sectionClass =
  "rounded-[2rem] border border-navy/10 bg-sand/28 p-5";

export function BooksManager({ initialBooks, categories }: BooksManagerProps) {
  const [books, setBooks] = useState(initialBooks);
  const [draft, setDraft] = useState<Book>(emptyBook);
  const [query, setQuery] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const filteredBooks = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return books;

    return books.filter((book) =>
      [book.title, book.author, book.slug, ...book.categories]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [books, query]);

  const stats = [
    { label: "Total books", value: String(books.length) },
    {
      label: "Myanmar titles",
      value: String(books.filter((book) => book.language === "Myanmar").length),
    },
    {
      label: "Featured books",
      value: String(books.filter((book) => book.featured).length),
    },
  ];

  async function submitBook(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage(null);

    const method = draft.id ? "PUT" : "POST";
    const url = draft.id ? `/api/admin/books/${draft.id}` : "/api/admin/books";

    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(draft),
    });

    const payload = (await response.json()) as { data?: Book; error?: string };

    if (!response.ok || !payload.data) {
      setMessage(payload.error ?? "Could not save the book.");
      setSaving(false);
      return;
    }

    const nextBooks = draft.id
      ? books.map((book) => (book.id === payload.data!.id ? payload.data! : book))
      : [payload.data, ...books];

    setBooks(nextBooks);
    setDraft(emptyBook);
    setMessage(draft.id ? "Book updated." : "Book created.");
    setSaving(false);
  }

  async function removeBook(id: string) {
    const response = await fetch(`/api/admin/books/${id}`, { method: "DELETE" });
    if (!response.ok) return;

    setBooks((current) => current.filter((book) => book.id !== id));

    if (draft.id === id) {
      setDraft(emptyBook);
    }
  }

  function loadDraft(book: Book) {
    setDraft(book);
    setMessage(`Editing "${book.title}"`);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(0,1.15fr)_380px]">
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-[2rem] border border-navy/10 bg-white/88 p-5 shadow-[0_20px_50px_rgba(26,35,51,0.08)]"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-gold-deep">
                {stat.label}
              </p>
              <p className="mt-3 font-display text-4xl text-navy">{stat.value}</p>
            </div>
          ))}
        </div>

        <form
          onSubmit={submitBook}
          className="rounded-[2.5rem] border border-navy/10 bg-white/88 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)] sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-navy/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">
                Catalog Editor
              </p>
              <h2 className="mt-3 font-display text-4xl text-navy">
                {draft.id ? "Edit book" : "Add a new book"}
              </h2>
              <p className="myanmar-reading mt-3 max-w-2xl text-sm text-ink/74">
                မြန်မာစာအုပ်၊ English စာအုပ် နှစ်မျိုးလုံးအတွက် title, price, stock,
                category နဲ့ storefront appearance ကိုဒီနေရာမှာပြင်နိုင်ပါတယ်။
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setDraft(emptyBook);
                setMessage("Ready to create a new book.");
              }}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-navy/12 bg-white px-5 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
            >
              <Plus className="h-4 w-4" />
              New book
            </button>
          </div>

          <div className="mt-6 space-y-5">
            <section className={sectionClass}>
              <p className="text-sm font-semibold text-navy">Basic details</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                <input
                  value={draft.title}
                  onChange={(event) =>
                    setDraft({ ...draft, title: event.target.value })
                  }
                  placeholder="Book title / စာအုပ်အမည်"
                  className={fieldClass}
                />
                <input
                  value={draft.slug}
                  onChange={(event) =>
                    setDraft({ ...draft, slug: event.target.value })
                  }
                  placeholder="Slug"
                  className={fieldClass}
                />
                <input
                  value={draft.author}
                  onChange={(event) =>
                    setDraft({ ...draft, author: event.target.value })
                  }
                  placeholder="Author / စာရေးသူ"
                  className={fieldClass}
                />
                <select
                  value={draft.language}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      language: event.target.value as Book["language"],
                    })
                  }
                  className={fieldClass}
                >
                  <option value="English">English</option>
                  <option value="Myanmar">Myanmar</option>
                </select>
                <select
                  value={draft.format}
                  onChange={(event) =>
                    setDraft({ ...draft, format: event.target.value as Book["format"] })
                  }
                  className={fieldClass}
                >
                  <option value="Paperback">Paperback</option>
                  <option value="Hardcover">Hardcover</option>
                </select>
                <input
                  value={draft.specialCollection ?? ""}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      specialCollection: event.target.value || undefined,
                    })
                  }
                  placeholder="Special collection"
                  className={fieldClass}
                />
              </div>
            </section>

            <section className={sectionClass}>
              <p className="text-sm font-semibold text-navy">Pricing and inventory</p>
              <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <input
                  type="number"
                  value={draft.price}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      price: Number(event.target.value),
                      stripeAmount: Math.max(
                        1,
                        Math.round(Number(event.target.value || 0) / 1400),
                      ),
                    })
                  }
                  placeholder="Price (MMK)"
                  className={fieldClass}
                />
                <input
                  type="number"
                  value={draft.stock}
                  onChange={(event) =>
                    setDraft({ ...draft, stock: Number(event.target.value) })
                  }
                  placeholder="Stock"
                  className={fieldClass}
                />
                <input
                  type="number"
                  value={draft.pages}
                  onChange={(event) =>
                    setDraft({ ...draft, pages: Number(event.target.value) })
                  }
                  placeholder="Pages"
                  className={fieldClass}
                />
                <input
                  type="number"
                  value={draft.publishedYear}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      publishedYear: Number(event.target.value),
                    })
                  }
                  placeholder="Published year"
                  className={fieldClass}
                />
              </div>
              <div className="mt-4 grid gap-4 md:grid-cols-[1fr_220px]">
                <input
                  value={draft.isbn}
                  onChange={(event) =>
                    setDraft({ ...draft, isbn: event.target.value })
                  }
                  placeholder="ISBN"
                  className={fieldClass}
                />
                <div className="rounded-[1.5rem] border border-navy/10 bg-white px-5 py-3 text-sm text-ink/70">
                  PDF price auto-prepares from the print price for checkout.
                </div>
              </div>
            </section>

            <section className={sectionClass}>
              <p className="text-sm font-semibold text-navy">Categories and highlights</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {categories.map((category) => {
                  const active = draft.categories.includes(category.slug);

                  return (
                    <button
                      key={category.slug}
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          categories: active
                            ? draft.categories.filter((entry) => entry !== category.slug)
                            : [...draft.categories, category.slug],
                        })
                      }
                      className={cn(
                        "rounded-full px-4 py-2 text-sm font-semibold transition",
                        active
                          ? "bg-navy text-ivory shadow-[0_14px_30px_rgba(24,40,71,0.14)]"
                          : "border border-navy/12 bg-white text-navy hover:bg-sand",
                      )}
                    >
                      {category.name}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap gap-4 text-sm text-navy">
                {[
                  ["featured", "Featured shelf"],
                  ["bestSeller", "Best seller"],
                  ["newArrival", "New arrival"],
                ].map(([key, label]) => (
                  <label
                    key={key}
                    className="inline-flex items-center gap-2 rounded-full border border-navy/10 bg-white px-4 py-2"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(draft[key as keyof Book])}
                      onChange={(event) =>
                        setDraft({
                          ...draft,
                          [key]: event.target.checked,
                        } as Book)
                      }
                    />
                    {label}
                  </label>
                ))}
              </div>
            </section>

            <section className={sectionClass}>
              <p className="text-sm font-semibold text-navy">Book copy</p>
              <div className="mt-4 grid gap-4">
                <textarea
                  value={draft.shortDescription}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      shortDescription: event.target.value,
                    })
                  }
                  placeholder="Short description"
                  rows={3}
                  className={textAreaClass}
                />
                <textarea
                  value={draft.description}
                  onChange={(event) =>
                    setDraft({ ...draft, description: event.target.value })
                  }
                  placeholder="Full description"
                  rows={6}
                  className={textAreaClass}
                />
              </div>
            </section>

            <section className={sectionClass}>
              <p className="text-sm font-semibold text-navy">Cover colors</p>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <input
                  value={draft.coverTheme.background}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      coverTheme: {
                        ...draft.coverTheme,
                        background: event.target.value,
                      },
                    })
                  }
                  placeholder="Background color"
                  className={fieldClass}
                />
                <input
                  value={draft.coverTheme.foreground}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      coverTheme: {
                        ...draft.coverTheme,
                        foreground: event.target.value,
                      },
                    })
                  }
                  placeholder="Foreground color"
                  className={fieldClass}
                />
                <input
                  value={draft.coverTheme.accent}
                  onChange={(event) =>
                    setDraft({
                      ...draft,
                      coverTheme: {
                        ...draft.coverTheme,
                        accent: event.target.value,
                      },
                    })
                  }
                  placeholder="Accent color"
                  className={fieldClass}
                />
              </div>
            </section>
          </div>

          {message ? <p className="mt-5 text-sm text-ink/72">{message}</p> : null}

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex h-12 items-center justify-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory transition hover:bg-navy-soft disabled:opacity-60"
            >
              {saving ? "Saving..." : draft.id ? "Update book" : "Create book"}
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(emptyBook);
                setMessage("Form reset.");
              }}
              className="inline-flex h-12 items-center justify-center rounded-full border border-navy/12 bg-white px-6 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
            >
              Reset form
            </button>
          </div>
        </form>
      </div>

      <aside className="space-y-6 xl:sticky xl:top-24 xl:self-start">
        <div className="rounded-[2.5rem] border border-navy/10 bg-white/88 p-6 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-sand text-navy">
              <BookOpenText className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy">Catalog list</p>
              <p className="text-sm text-ink/65">
                Search, select, and edit a saved title.
              </p>
            </div>
          </div>

          <label className="relative mt-5 block">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search title, author, slug"
              className="myanmar-ui h-12 w-full rounded-full border border-navy/12 bg-white pl-11 pr-5 text-sm outline-none focus:border-gold/60"
            />
          </label>

          <div className="mt-5 max-h-[70vh] space-y-4 overflow-y-auto pr-1">
            {filteredBooks.map((book) => (
              <article
                key={book.id}
                className="rounded-[1.75rem] border border-navy/10 bg-white p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-gold-deep">
                      {book.language}
                    </p>
                    <h3 className="myanmar-heading mt-2 text-xl font-semibold text-navy">
                      {book.title}
                    </h3>
                  </div>
                  <p className="text-sm font-semibold text-navy">
                    {formatPrice(book.price, book.currency)}
                  </p>
                </div>
                <p className="myanmar-ui mt-2 text-sm text-ink/72">{book.author}</p>
                <p className="mt-3 text-sm text-ink/66">
                  {book.categories.join(", ")} · {book.stock} in stock
                </p>
                <div className="mt-4 flex gap-3">
                  <button
                    type="button"
                    onClick={() => loadDraft(book)}
                    className="rounded-full border border-navy/12 px-4 py-2 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => removeBook(book.id)}
                    className="rounded-full border border-rose-200 px-4 py-2 text-sm font-semibold text-rose-700 transition hover:bg-rose-50"
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}

            {filteredBooks.length === 0 ? (
              <div className="rounded-[1.75rem] border border-dashed border-navy/15 bg-sand/24 p-5 text-sm text-ink/68">
                No books matched your search yet.
              </div>
            ) : null}
          </div>
        </div>
      </aside>
    </div>
  );
}
