import { PromptForm } from "@/components/prompt-form";

export default function NewPromptPage() {
  return (
    <div className="mx-auto max-w-2xl py-8">
      <div className="text-sm text-muted-foreground mb-6">
        Dashboard <span className="mx-1">/</span>{" "}
        <span className="text-foreground font-medium">New Prompt</span>
      </div>
      <PromptForm />
    </div>
  );
}
