import { NextResponse } from "next/server";

import { getCmsSiteContent } from "@/lib/cms/repository";

export async function GET() {
  const site = await getCmsSiteContent();
  return NextResponse.json({ data: site });
}
