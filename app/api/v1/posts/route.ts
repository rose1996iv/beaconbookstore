import { NextResponse } from "next/server";

import { getPublishedCmsPosts } from "@/lib/cms/repository";

export async function GET() {
  const posts = await getPublishedCmsPosts();
  return NextResponse.json({ data: posts });
}
