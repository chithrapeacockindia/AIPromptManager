"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";

export default function CollectionsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Collections</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Group your prompts into collections for projects and workflows.
        </p>
      </div>

      <Card className="rounded-2xl border border-border shadow-card">
        <CardContent className="flex flex-col items-center justify-center py-20">
          <span className="text-4xl mb-4">▤</span>
          <h3 className="text-lg font-semibold mb-1">Create your first collection.</h3>
          <p className="text-sm text-muted-foreground mb-6 max-w-sm text-center">
            Collections let you group related prompts together for specific projects or workflows.
          </p>
          <Link href="/dashboard/new">
            <Button className="rounded-xl shadow-sm">Create Prompt</Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
