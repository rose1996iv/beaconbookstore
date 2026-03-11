import { NextResponse } from "next/server";

import { getBookPurchaseOptions } from "@/lib/catalog";
import { getCmsBookBySlug } from "@/lib/cms/repository";

type RouteProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function GET(_request: Request, { params }: RouteProps) {
  const { slug } = await params;
  const book = await getCmsBookBySlug(slug);

  if (!book) {
    return NextResponse.json({ error: "Book not found." }, { status: 404 });
  }

  return NextResponse.json({
    data: {
      ...book,
      purchaseOptions: getBookPurchaseOptions(book),
    },
  });
}
