import { NextResponse } from "next/server";

import { getAuthSession, isAdminEmail } from "@/lib/auth";
import {
  deleteCmsBook,
  getCmsBookById,
  upsertCmsBook,
} from "@/lib/cms/repository";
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

type RouteProps = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(request: Request, { params }: RouteProps) {
  const denial = await ensureAdmin();
  if (denial) return denial;

  const { id } = await params;
  const existing = await getCmsBookById(id);

  if (!existing) {
    return NextResponse.json({ error: "Book not found." }, { status: 404 });
  }

  const body = (await request.json()) as Partial<Book>;
  const nextBook: Book = {
    ...existing,
    ...body,
    id,
  };

  await upsertCmsBook(nextBook);
  return NextResponse.json({ data: nextBook });
}

export async function DELETE(_request: Request, { params }: RouteProps) {
  const denial = await ensureAdmin();
  if (denial) return denial;

  const { id } = await params;
  await deleteCmsBook(id);
  return NextResponse.json({ success: true });
}
