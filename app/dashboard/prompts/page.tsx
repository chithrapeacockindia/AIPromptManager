"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/src/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { deletePrompt, toggleFavorite } from "@/src/actions/prompts";
import Link from "next/link";
import { toast } from "sonner";
import { Heart, PencilIcon } from "lucide-react";
import { DeletePromptDialog } from "@/components/delete-prompt-dialog";

type Prompt = {
  id: string;
  title: string;
  content: string;
  category: string | null;
  tags: string[] | null;
  isFavorite: boolean;
  updatedAt: string;
};

export default function PromptsPage() {
  const { data: session } = useSession();
  const [prompts, setPrompts] = useState<Prompt[]>([]);
  const [search, setSearch] = useState("");

  const fetchPrompts = useCallback(async () => {
    try {
      const res = await fetch("/api/prompts");
      if (res.ok) setPrompts(await res.json());
    } catch {}
  }, []);

  useEffect(() => {
    if (session?.user?.id) fetchPrompts();
  }, [session, fetchPrompts]);

  const handleDelete = async (id: string, title: string) => {
    try {
      await deletePrompt(id);
      toast.success(`"${title}" deleted`);
      fetchPrompts();
    } catch {
      toast.error("Failed to delete prompt");
    }
  };

  const handleToggleFavorite = async (id: string, title: string, isFav: boolean) => {
    try {
      await toggleFavorite(id);
      toast.success(isFav ? "Removed from Favorites" : "Added to Favorites");
      fetchPrompts();
    } catch {
      toast.error("Failed to update favorite");
    }
  };

  const filtered = prompts.filter(
    (p) =>
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">My Prompts</h1>
          <p className="text-sm text-muted-foreground mt-1">
            {prompts.length} prompt{prompts.length !== 1 ? "s" : ""} total
          </p>
        </div>
        <Link href="/dashboard/new">
          <Button className="rounded-xl shadow-sm">+ New Prompt</Button>
        </Link>
      </div>

      <Input
        placeholder="Search prompts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="max-w-md rounded-xl h-10 border-border"
      />

      {filtered.length === 0 ? (
        <Card className="rounded-2xl border border-border shadow-card">
          <CardContent className="flex flex-col items-center justify-center py-20">
            <span className="text-4xl mb-4">⚡</span>
            <h3 className="text-lg font-semibold mb-1">
              {search ? "No prompts found" : "Your prompt library is empty."}
            </h3>
            <p className="text-sm text-muted-foreground mb-6">
              {search ? "Try a different search term." : "Create your first prompt to get started."}
            </p>
            {!search && (
              <Link href="/dashboard/new">
                <Button className="rounded-xl shadow-sm">Create Prompt</Button>
              </Link>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="rounded-2xl border border-border shadow-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs text-muted-foreground">
                  <th className="px-6 py-3 font-medium">Title</th>
                  <th className="px-6 py-3 font-medium">Category</th>
                  <th className="px-6 py-3 font-medium">Tags</th>
                  <th className="px-6 py-3 font-medium">Updated</th>
                  <th className="px-6 py-3 font-medium text-right w-24">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-3.5 font-medium">{p.title}</td>
                    <td className="px-6 py-3.5 text-muted-foreground">{p.category || "—"}</td>
                    <td className="px-6 py-3.5">
                      <div className="flex flex-wrap gap-1">
                        {p.tags && p.tags.length > 0
                          ? p.tags.map((t) => (
                              <Badge key={t} variant="secondary" className="text-[10px] px-1.5 font-normal">
                                {t}
                              </Badge>
                            ))
                          : "—"}
                      </div>
                    </td>
                    <td className="px-6 py-3.5 text-muted-foreground text-xs">
                      {new Date(p.updatedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-3.5 text-right">
                      <div className="flex justify-end gap-0.5">
                        <button
                          data-tooltip="Favorite"
                          onClick={() => handleToggleFavorite(p.id, p.title, p.isFavorite)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-red-50 hover:text-red-500 transition-colors cursor-pointer"
                        >
                          <Heart className={`h-4 w-4 ${p.isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                        </button>
                        <Link
                          href={`/dashboard/${p.id}/edit`}
                          data-tooltip="Edit Prompt"
                          className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-purple-50 hover:text-[#8B5CF6] transition-colors"
                        >
                          <PencilIcon className="h-4 w-4" />
                        </Link>
                        <DeletePromptDialog
                          promptId={p.id}
                          promptTitle={p.title}
                          onDelete={handleDelete}
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
