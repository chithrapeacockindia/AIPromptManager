import { auth } from "@/src/lib/auth";
import { db } from "@/src/db";
import { prompt } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const prompts = await db
    .select()
    .from(prompt)
    .where(eq(prompt.userId, session.user.id))
    .orderBy(prompt.createdAt);

  return NextResponse.json(prompts);
}
