import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

import { getAuthSession, isAdminEmail } from "@/lib/auth";
import { getCmsBooks, upsertCmsBook } from "@/lib/cms/repository";
import type { Book } from "@/lib/types";

async function ensureAdmin() {
  const session = await getAuthSession();

  if (!session?.user?.email) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  if (!isAdminEmail(session.user.email)) {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  return null;
}

export async function GET() {
  const denial = await ensureAdmin();
  if (denial) return denial;

  const books = await getCmsBooks();
  return NextResponse.json({ data: books });
}

export async function POST(request: Request) {
  const denial = await ensureAdmin();
  if (denial) return denial;

  const body = (await request.json()) as Partial<Book>;

  if (!body.title || !body.slug || !body.author) {
    return NextResponse.json(
      { error: "Title, slug, and author are required." },
      { status: 400 },
    );
  }

  const book: Book = {
    id: body.id ?? randomUUID(),
    slug: body.slug,
    title: body.title,
    author: body.author,
    price: body.price ?? 0,
    currency: "MMK",
    stripeAmount: body.stripeAmount ?? Math.max(1, Math.round((body.price ?? 0) / 1400)),
    stripeCurrency: "usd",
    description: body.description ?? "",
    shortDescription: body.shortDescription ?? "",
    language: body.language ?? "English",
    categories: body.categories ?? [],
    stock: body.stock ?? 0,
    featured: body.featured ?? false,
    bestSeller: body.bestSeller ?? false,
    newArrival: body.newArrival ?? false,
    specialCollection: body.specialCollection,
    pages: body.pages ?? 0,
    format: body.format ?? "Paperback",
    isbn: body.isbn ?? "",
    publishedYear: body.publishedYear ?? new Date().getFullYear(),
    coverTheme: body.coverTheme ?? {
      background: "#243550",
      foreground: "#f7f1e7",
      accent: "#c9a15d",
    },
  };

  await upsertCmsBook(book);
  return NextResponse.json({ data: book });
}
