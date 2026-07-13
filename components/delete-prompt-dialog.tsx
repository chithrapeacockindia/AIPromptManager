"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Trash2Icon } from "lucide-react";

type DeletePromptDialogProps = {
  promptId: string;
  promptTitle: string;
  onDelete: (id: string, title: string) => void;
};

export function DeletePromptDialog({
  promptId,
  promptTitle,
  onDelete,
}: DeletePromptDialogProps) {
  return (
    <Dialog>
      <DialogTrigger
        data-tooltip="Delete Prompt"
        className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
      >
        <Trash2Icon className="h-4 w-4" />
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete Prompt</DialogTitle>
          <DialogDescription>
            Are you sure you want to delete &ldquo;{promptTitle}&rdquo;? This
            action cannot be undone.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="destructive"
            onClick={() => onDelete(promptId, promptTitle)}
          >
            Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
