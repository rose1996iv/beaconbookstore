import { NextResponse } from "next/server";

import { getCmsCategories } from "@/lib/cms/repository";

export async function GET() {
  return NextResponse.json({ data: getCmsCategories() });
}
