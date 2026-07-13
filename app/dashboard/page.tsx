"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/src/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { deletePrompt, toggleFavorite } from "@/src/actions/prompts";
import Link from "next/link";
import { Heart, PencilIcon } from "lucide-react";
import { DeletePromptDialog } from "@/components/delete-prompt-dialog";

type Prompt = {
  id: string;
  title: string;
  content: string;
  category: string | null;
  tags: string[] | null;
  isFavorite: boolean;
  createdAt: string;
  updatedAt: string;
};

export default function DashboardPage() {
  const { data: session, isPending } = useSession();
  const [prompts, setPrompts] = useState<Prompt[]>([]);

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

  const categories = [...new Set(prompts.filter((p) => p.category).map((p) => p.category))];
  const favoriteCount = prompts.filter((p) => p.isFavorite).length;

  if (isPending) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-muted" />
          ))}
        </div>
        <div className="h-64 rounded-2xl bg-muted" />
      </div>
    );
  }

  if (!session) return null;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Welcome back, {session.user.name}
          </p>
        </div>
        <Link href="/dashboard/new">
          <Button className="rounded-xl shadow-sm">
            <svg className="mr-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            New Prompt
          </Button>
        </Link>
      </div>

      {/* Real stats only */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card className="rounded-2xl border border-border shadow-card">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary text-lg">⚡</div>
              <div>
                <p className="text-2xl font-bold">{prompts.length}</p>
                <p className="text-xs text-muted-foreground">Total Prompts</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border border-border shadow-card">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent text-lg">⊞</div>
              <div>
                <p className="text-2xl font-bold">{categories.length}</p>
                <p className="text-xs text-muted-foreground">Categories</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border border-border shadow-card">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-sky-600 text-lg">▤</div>
              <div>
                <p className="text-2xl font-bold">0</p>
                <p className="text-xs text-muted-foreground">Collections</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border border-border shadow-card">
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-500 text-lg">
                <Heart className={`h-5 w-5 ${favoriteCount > 0 ? "fill-red-500" : ""}`} />
              </div>
              <div>
                <p className="text-2xl font-bold">{favoriteCount}</p>
                <p className="text-xs text-muted-foreground">Favorites</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Prompts */}
      <Card className="rounded-2xl border border-border shadow-card">
        <CardHeader className="flex flex-row items-center justify-between pb-3">
          <CardTitle className="text-base font-semibold">Recent Prompts</CardTitle>
          <Link href="/dashboard/prompts">
            <Button size="sm" variant="outline" className="rounded-lg text-xs h-8 border-primary/30 text-primary hover:bg-secondary">
              View All
            </Button>
          </Link>
        </CardHeader>
        <CardContent className="p-0">
          {prompts.length === 0 ? (
            <div className="flex flex-col items-center justify-center px-6 pb-10 pt-6">
              <span className="text-3xl mb-3">⚡</span>
              <p className="text-sm font-medium mb-1">Your prompt library is empty.</p>
              <p className="text-xs text-muted-foreground mb-4">Create your first prompt to get started.</p>
              <Link href="/dashboard/new">
                <Button size="sm" className="rounded-xl">Create Prompt</Button>
              </Link>
            </div>
          ) : (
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
                  {prompts.slice(0, 5).map((p) => (
                    <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                      <td className="px-6 py-3.5 font-medium">{p.title}</td>
                      <td className="px-6 py-3.5 text-muted-foreground">{p.category || "—"}</td>
                      <td className="px-6 py-3.5">
                        <div className="flex flex-wrap gap-1">
                          {p.tags && p.tags.length > 0
                            ? p.tags.slice(0, 2).map((t) => (
                                <Badge key={t} variant="secondary" className="text-[10px] px-1.5 py-0 font-normal">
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
          )}
        </CardContent>
      </Card>
    </div>
  );
}
