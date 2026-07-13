"use server";

import { z } from "zod/v4";
import { db } from "@/src/db";
import { prompt } from "@/src/db/schema";
import { auth } from "@/src/lib/auth";
import { headers } from "next/headers";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

const promptSchema = z.object({
  title: z.string().min(1).max(200),
  content: z.string().min(1),
  category: z.string().max(100).optional(),
  tags: z.array(z.string()).optional(),
});

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user?.id) throw new Error("Unauthorized");
  return session.user.id;
}

export async function createPrompt(data: z.infer<typeof promptSchema>) {
  const userId = await getUserId();
  const parsed = promptSchema.parse(data);

  const [newPrompt] = await db
    .insert(prompt)
    .values({
      id: crypto.randomUUID(),
      title: parsed.title,
      content: parsed.content,
      category: parsed.category ?? null,
      tags: parsed.tags ?? null,
      userId,
      createdAt: new Date(),
      updatedAt: new Date(),
    })
    .returning();

  revalidatePath("/dashboard");
  return newPrompt;
}

export async function updatePrompt(
  id: string,
  data: z.infer<typeof promptSchema>
) {
  const userId = await getUserId();
  const parsed = promptSchema.parse(data);

  const [updated] = await db
    .update(prompt)
    .set({
      title: parsed.title,
      content: parsed.content,
      category: parsed.category ?? null,
      tags: parsed.tags ?? null,
      updatedAt: new Date(),
    })
    .where(eq(prompt.id, id))
    .returning();

  if (!updated) throw new Error("Prompt not found");
  revalidatePath("/dashboard");
  return updated;
}

export async function toggleFavorite(id: string) {
  const userId = await getUserId();

  const [promptRecord] = await db
    .select({ isFavorite: prompt.isFavorite })
    .from(prompt)
    .where(eq(prompt.id, id))
    .limit(1);

  if (!promptRecord) throw new Error("Prompt not found");

  const [updated] = await db
    .update(prompt)
    .set({
      isFavorite: !promptRecord.isFavorite,
      updatedAt: new Date(),
    })
    .where(eq(prompt.id, id))
    .returning();

  revalidatePath("/dashboard");
  return updated;
}

export async function deletePrompt(id: string) {
  const userId = await getUserId();

  const [deleted] = await db
    .delete(prompt)
    .where(eq(prompt.id, id))
    .returning();

  if (!deleted) throw new Error("Prompt not found");
  revalidatePath("/dashboard");
  return deleted;
}
