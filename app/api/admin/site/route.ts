import { NextResponse } from "next/server";

import { getAuthSession, isAdminEmail } from "@/lib/auth";
import { getCmsSiteContent, saveCmsSiteContent } from "@/lib/cms/repository";
import type { SiteContent } from "@/lib/types";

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

  const site = await getCmsSiteContent();
  return NextResponse.json({ data: site });
}

export async function PUT(request: Request) {
  const denial = await ensureAdmin();
  if (denial) return denial;

  const body = (await request.json()) as SiteContent;
  await saveCmsSiteContent(body);
  return NextResponse.json({ data: body });
}
