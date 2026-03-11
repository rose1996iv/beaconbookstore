import { NextResponse } from "next/server";

import { getCmsPostBySlug } from "@/lib/cms/repository";

type RouteProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function GET(_request: Request, { params }: RouteProps) {
  const { slug } = await params;
  const post = await getCmsPostBySlug(slug);

  if (!post || post.status !== "published") {
    return NextResponse.json({ error: "Post not found." }, { status: 404 });
  }

  return NextResponse.json({ data: post });
}
