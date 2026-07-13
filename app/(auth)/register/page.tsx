"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signUp, signIn, signOut } from "@/src/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (password !== confirmPassword) {
      setLoading(false);
      toast.error("Passwords do not match");
      return;
    }

    if (!terms) {
      setLoading(false);
      toast.error("You must agree to the terms");
      return;
    }

    const { error } = await signUp.email({ name, email, password });
    setLoading(false);

    if (error) {
      toast.error(error.message || "Something went wrong");
      return;
    }

    // Better Auth creates a session on signup, so sign out first
    // so the user lands on the login page (not bounced to dashboard)
    await signOut();

    toast.success("Account created. Please login.");
    router.push("/login");
  };

  const handleGoogle = async () => {
    await signIn.social({ provider: "google", callbackURL: "/dashboard" });
  };

  return (
    <div className="flex min-h-screen">
      {/* Left — Form */}
      <div className="flex flex-1 items-center justify-center px-6 py-12 lg:px-16">
        <div className="w-full max-w-sm">
          {/* Logo */}
          <Link href="/" className="mb-10 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-sm">
              A
            </div>
            <span className="text-xl font-bold tracking-tight">
              AI Prompt Manager
            </span>
          </Link>

          <h1 className="mb-1 text-3xl font-bold tracking-tight">Create an account</h1>
          <p className="mb-8 text-sm text-muted-foreground">
            Start managing your AI prompts
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium" htmlFor="name">Full name</label>
              <Input id="name" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required className="h-11 rounded-xl" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium" htmlFor="email">Email</label>
              <Input id="email" type="email" placeholder="name@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-11 rounded-xl" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium" htmlFor="password">Password</label>
              <Input id="password" type="password" placeholder="Create a password" value={password} onChange={(e) => setPassword(e.target.value)} required className="h-11 rounded-xl" />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium" htmlFor="confirmPassword">Confirm password</label>
              <Input id="confirmPassword" type="password" placeholder="Confirm your password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required className="h-11 rounded-xl" />
            </div>
            <div className="flex items-start gap-2">
              <Checkbox id="terms" checked={terms} onCheckedChange={(v) => setTerms(v === true)} className="mt-0.5" />
              <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
                I agree to the{" "}
                <Link href="#" className="text-primary hover:underline">Terms of Service</Link>{" "}
                and{" "}
                <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>
              </label>
            </div>
            <Button type="submit" disabled={loading} className="h-11 w-full rounded-xl text-base font-medium">
              {loading ? "Creating account..." : "Register"}
            </Button>
          </form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or sign up with</span>
            </div>
          </div>

          <Button type="button" variant="outline" className="h-11 w-full rounded-xl text-base font-medium" onClick={handleGoogle}>
            <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
            </svg>
            Sign up with Google
          </Button>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-primary hover:underline">Login</Link>
          </p>
        </div>
      </div>

      {/* Right — Illustration */}
      <div className="hidden flex-1 bg-muted lg:flex lg:items-center lg:justify-center">
        <div className="max-w-md px-12">
          <div className="rounded-2xl bg-white p-8 shadow-card border">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-foreground">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-semibold">Get Started</p>
                <p className="text-xs text-muted-foreground">Create your first prompt</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="rounded-xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
                <p className="font-medium text-foreground">Organize prompts</p>
                <p className="mt-1 text-xs">by category, tags, and collections</p>
              </div>
              <div className="rounded-xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
                <p className="font-medium text-foreground">Save favorites</p>
                <p className="mt-1 text-xs">for quick access to your best prompts</p>
              </div>
              <div className="rounded-xl border border-dashed border-border p-4 text-center text-sm text-muted-foreground">
                <p className="font-medium text-foreground">Track results</p>
                <p className="mt-1 text-xs">preview AI outputs side by side</p>
              </div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <h3 className="text-base font-semibold">Your prompts, organized</h3>
            <p className="mt-1 text-sm text-muted-foreground">Keep your best prompts at your fingertips.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
