import { NextResponse } from "next/server";

import { getBookPurchaseOptions } from "@/lib/catalog";
import { getCmsBooks } from "@/lib/cms/repository";

export async function GET() {
  const books = await getCmsBooks();
  return NextResponse.json({
    data: books.map((book) => ({
      ...book,
      purchaseOptions: getBookPurchaseOptions(book),
    })),
  });
}
