import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";

import { getAuthSession, isAdminEmail } from "@/lib/auth";
import { getCmsPosts, upsertCmsPost } from "@/lib/cms/repository";
import type { Post } from "@/lib/types";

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

  const posts = await getCmsPosts();
  return NextResponse.json({ data: posts });
}

export async function POST(request: Request) {
  const denial = await ensureAdmin();
  if (denial) return denial;

  const body = (await request.json()) as Partial<Post>;

  if (!body.title || !body.slug) {
    return NextResponse.json(
      { error: "Title and slug are required." },
      { status: 400 },
    );
  }

  const post: Post = {
    id: body.id ?? randomUUID(),
    slug: body.slug,
    title: body.title,
    excerpt: body.excerpt ?? "",
    content: body.content ?? "",
    coverTheme: body.coverTheme ?? {
      background: "#243550",
      foreground: "#f7f1e7",
      accent: "#c9a15d",
    },
    author: body.author ?? "Beacon Editorial",
    status: body.status ?? "draft",
    publishedAt: body.publishedAt ?? new Date().toISOString().slice(0, 10),
    tags: body.tags ?? [],
  };

  await upsertCmsPost(post);
  return NextResponse.json({ data: post });
}
