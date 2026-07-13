"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/src/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { toggleFavorite } from "@/src/actions/prompts";
import Link from "next/link";
import { toast } from "sonner";
import { Heart } from "lucide-react";

type Prompt = {
  id: string;
  title: string;
  content: string;
  category: string | null;
  tags: string[] | null;
  isFavorite: boolean;
};

export default function FavoritesPage() {
  const { data: session } = useSession();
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

  const favoritePrompts = prompts.filter((p) => p.isFavorite);

  const handleRemoveFavorite = async (id: string, title: string) => {
    try {
      await toggleFavorite(id);
      toast.success("Removed from Favorites");
      fetchPrompts();
    } catch {
      toast.error("Failed to update favorite");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Favorites</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {favoritePrompts.length > 0
            ? `${favoritePrompts.length} favorite${favoritePrompts.length !== 1 ? "s" : ""}`
            : "Your most-used prompts"}
        </p>
      </div>

      {favoritePrompts.length === 0 ? (
        <Card className="rounded-2xl border border-border shadow-card">
          <CardContent className="flex flex-col items-center justify-center py-20">
            <Heart className="h-12 w-12 text-red-300 mb-4" />
            <h3 className="text-lg font-semibold mb-1">No favorite prompts yet.</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Mark prompts as favorites to access them quickly here.
            </p>
            <Link href="/dashboard/prompts">
              <Button className="rounded-xl shadow-sm">Browse Prompts</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favoritePrompts.map((p) => (
            <Card key={p.id} className="rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-200">
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-sm">{p.title}</h3>
                  <button
                    onClick={() => handleRemoveFavorite(p.id, p.title)}
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-red-500 hover:bg-red-50 transition-colors cursor-pointer shrink-0"
                    data-tooltip="Remove from Favorites"
                  >
                    <Heart className="h-4 w-4 fill-red-500" />
                  </button>
                </div>
                {p.category && (
                  <Badge variant="secondary" className="text-[10px] mb-2 font-normal">
                    {p.category}
                  </Badge>
                )}
                <p className="text-xs text-muted-foreground line-clamp-2">{p.content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
