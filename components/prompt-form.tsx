"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { createPrompt, updatePrompt } from "@/src/actions/prompts";
import { toast } from "sonner";

type PromptData = {
  title: string;
  content: string;
  category?: string | null;
  tags?: string[] | null;
};

export function PromptForm({
  initialData,
  promptId,
}: {
  initialData?: PromptData;
  promptId?: string;
}) {
  const router = useRouter();
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [content, setContent] = useState(initialData?.content ?? "");
  const [category, setCategory] = useState(initialData?.category ?? "");
  const [tagsInput, setTagsInput] = useState(
    initialData?.tags?.join(", ") ?? ""
  );
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    try {
      if (promptId) {
        await updatePrompt(promptId, {
          title,
          content,
          category: category || undefined,
          tags,
        });
        toast.success("Prompt updated");
      } else {
        await createPrompt({
          title,
          content,
          category: category || undefined,
          tags,
        });
        toast.success("Prompt created");
      }
      router.push("/dashboard");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card className="w-full max-w-2xl rounded-2xl border shadow-card">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold">
          {promptId ? "Edit Prompt" : "New Prompt"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Title</label>
            <Input
              placeholder="Prompt title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="rounded-xl h-11"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Content</label>
            <textarea
              className="flex min-h-[220px] w-full rounded-xl border border-input bg-transparent px-4 py-3 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-y"
              placeholder="Write your prompt here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Category</label>
            <Input
              placeholder="e.g. Writing, Coding, Marketing"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl h-11"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Tags</label>
            <Input
              placeholder="Comma-separated (e.g. social, email, blog)"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              className="rounded-xl h-11"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button type="submit" disabled={saving} className="rounded-xl h-11 px-6 shadow-sm">
              {saving ? "Saving..." : promptId ? "Save Changes" : "Create Prompt"}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="rounded-xl h-11 px-6"
              onClick={() => router.push("/dashboard")}
            >
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
