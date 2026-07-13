"use client";

import { useCallback, useEffect, useState } from "react";
import { useSession } from "@/src/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export default function CategoriesPage() {
  const { data: session } = useSession();
  const [categories, setCategories] = useState<string[]>([]);

  const fetchCategories = useCallback(async () => {
    try {
      const res = await fetch("/api/prompts");
      if (res.ok) {
        const prompts = await res.json() as Array<{ category: string | null }>;
        setCategories([...new Set(prompts.filter((p): p is { category: string } => !!p.category).map((p) => p.category))]);
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (session?.user?.id) fetchCategories();
  }, [session, fetchCategories]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Categories</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {categories.length > 0 ? `${categories.length} categor${categories.length === 1 ? "y" : "ies"}` : "Group your prompts by category"}
        </p>
      </div>

      {categories.length === 0 ? (
        <Card className="rounded-2xl border border-border shadow-card">
          <CardContent className="flex flex-col items-center justify-center py-20">
            <span className="text-4xl mb-4">⊞</span>
            <h3 className="text-lg font-semibold mb-1">Create your first category.</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Add a category to any prompt and it will appear here.
            </p>
            <Link href="/dashboard/new">
              <Button className="rounded-xl shadow-sm">Create Prompt</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <Card key={cat} className="rounded-2xl border border-border shadow-card hover:shadow-card-hover transition-all duration-200">
              <CardContent className="p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary text-lg">⊞</div>
                  <div>
                    <p className="font-semibold">{cat}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
