import { db } from "@/src/db";
import { prompt } from "@/src/db/schema";
import { eq } from "drizzle-orm";
import { notFound } from "next/navigation";
import { PromptForm } from "@/components/prompt-form";

export default async function EditPromptPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [p] = await db
    .select()
    .from(prompt)
    .where(eq(prompt.id, id))
    .limit(1);

  if (!p) notFound();

  return (
    <div className="mx-auto max-w-2xl py-8">
      <div className="text-sm text-muted-foreground mb-6">
        Dashboard <span className="mx-1">/</span> Edit Prompt
      </div>
      <PromptForm
        promptId={p.id}
        initialData={{
          title: p.title,
          content: p.content,
          category: p.category,
          tags: p.tags,
        }}
      />
    </div>
  );
}
