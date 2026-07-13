"use client";

import { useState } from "react";
import Link from "next/link";
import { useSession } from "@/src/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { PricingSection } from "@/components/pricing-section";

const features = [
  {
    icon: "⚡",
    title: "Save & Organize",
    desc: "Store your best AI prompts in one place with categories, tags, and collections.",
  },
  {
    icon: "★",
    title: "Favorites",
    desc: "Bookmark your most-used prompts for instant access whenever you need them.",
  },
  {
    icon: "▦",
    title: "AI Output Preview",
    desc: "Test prompts and preview AI responses without leaving the app.",
  },
  {
    icon: "⊞",
    title: "Categories",
    desc: "Group prompts by use case — writing, coding, marketing, and more.",
  },
  {
    icon: "↻",
    title: "Version History",
    desc: "Track changes to your prompts over time and revert when needed.",
  },
  {
    icon: "▤",
    title: "Collections",
    desc: "Bundle prompts into collections for projects, workflows, or teams.",
  },
];

const steps = [
  { num: "01", title: "Create an account", desc: "Sign up in seconds with email or Google." },
  { num: "02", title: "Save your prompts", desc: "Add your best prompts with categories and tags." },
  { num: "03", title: "Use & iterate", desc: "Test prompts, preview outputs, and refine." },
];

const testimonials = [
  { quote: "This completely changed how I manage my prompts. The organization is incredible.", author: "Sarah Chen", role: "Content Creator" },
  { quote: "I've tried dozens of tools. This is the only one that stuck. Simple and powerful.", author: "Marcus Johnson", role: "Software Engineer" },
  { quote: "The AI output preview alone saves me hours every week. Absolute game-changer.", author: "Priya Sharma", role: "Marketing Director" },
];

const faqs = [
  { q: "Is AI Prompt Manager free?", a: "Yes! We offer a generous free tier with unlimited prompts and basic features." },
  { q: "Can I organize prompts into folders?", a: "Absolutely. Use categories, collections, and tags to organize your prompts." },
  { q: "Does it work with any AI model?", a: "Yes. Store prompts for ChatGPT, Claude, Gemini, or any AI tool you use." },
  { q: "Is my data secure?", a: "Your prompts are stored securely in PostgreSQL. We never share your data." },
];

export default function LandingPage() {
  const { data: session } = useSession();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-sm">
              A
            </div>
            <span className="text-lg font-bold tracking-tight">AI Prompt Manager</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Features</Link>
            <Link href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
            <Link href="#faq" className="text-sm text-muted-foreground hover:text-foreground transition-colors">FAQ</Link>
          </nav>
          <div className="flex items-center gap-3">
            {session ? (
              <Link href="/dashboard">
                <Button className="rounded-xl h-9">Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" className="rounded-xl h-9">Login</Button>
                </Link>
                <Link href="/register">
                  <Button className="rounded-xl h-9">Register</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden border-b bg-gradient-to-b from-background to-secondary/50">
          <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32">
            <div className="mx-auto max-w-3xl text-center">
              <div className="mb-6 inline-flex items-center rounded-full border bg-white px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
                ✨ Your AI prompts, beautifully organized
              </div>
              <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
                Manage your{" "}
                <span className="text-primary">AI prompts</span>
                <br />
                like a pro
              </h1>
              <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
                Save, organize, and reuse your best AI prompts in one beautiful place.
                Built for creators, developers, and teams who work with AI every day.
              </p>
              <div className="mt-10 flex items-center justify-center gap-4">
                <Link href="/register">
                  <Button size="lg" className="h-12 rounded-xl px-8 text-base font-medium shadow-lg shadow-primary/20">
                    Start Free
                  </Button>
                </Link>
                <Link href="#features">
                  <Button size="lg" variant="outline" className="h-12 rounded-xl px-8 text-base font-medium">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
          {/* Decorative */}
          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[800px] h-40 bg-gradient-to-t from-background to-transparent" />
        </section>

        {/* Features */}
        <section id="features" className="border-b bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight">Everything you need</h2>
              <p className="mt-4 text-muted-foreground">Powerful features to manage your prompt library efficiently.</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((f) => (
                <Card key={f.title} className="rounded-2xl border p-6 shadow-card hover:shadow-card-hover transition-all duration-200 hover:-translate-y-0.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-lg text-primary mb-4">{f.icon}</div>
                  <h3 className="font-semibold mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="border-b bg-muted/30 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight">How it works</h2>
              <p className="mt-4 text-muted-foreground">Get started in minutes.</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {steps.map((s) => (
                <div key={s.num} className="text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground font-bold text-lg mx-auto mb-4">{s.num}</div>
                  <h3 className="font-semibold mb-1">{s.title}</h3>
                  <p className="text-sm text-muted-foreground">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-b bg-white py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight">Loved by users</h2>
              <p className="mt-4 text-muted-foreground">Hear from people who use AI Prompt Manager daily.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((t) => (
                <Card key={t.author} className="rounded-2xl border p-6 shadow-card">
                  <div className="mb-4 text-lg">"</div>
                  <p className="text-sm text-muted-foreground mb-4">{t.quote}</p>
                  <div>
                    <p className="text-sm font-semibold">{t.author}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <PricingSection />

        {/* FAQ */}
        <section id="faq" className="border-b bg-white py-24">
          <div className="mx-auto max-w-3xl px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight">Frequently asked questions</h2>
            </div>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="rounded-2xl border shadow-card overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left font-medium transition-colors hover:bg-muted/50"
                  >
                    {faq.q}
                    <span className={`transition-transform duration-200 ${openFaq === i ? "rotate-180" : ""}`}>▼</span>
                  </button>
                  {openFaq === i && (
                    <div className="px-6 pb-4 text-sm text-muted-foreground">{faq.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-primary py-24">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <h2 className="text-3xl font-bold text-primary-foreground mb-4">Ready to organize your prompts?</h2>
            <p className="text-primary-foreground/80 mb-8">Join thousands of users who manage their AI prompts with ease.</p>
            <Link href="/register">
              <Button size="lg" className="h-12 rounded-xl px-8 text-base font-medium bg-white text-primary hover:bg-white/90 shadow-lg">
                Get Started Free
              </Button>
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">A</div>
              <span className="font-bold tracking-tight">AI Prompt Manager</span>
            </div>
            <nav className="flex gap-6 text-sm text-muted-foreground">
              <Link href="#features" className="hover:text-foreground transition-colors">Features</Link>
              <Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link>
              <Link href="#faq" className="hover:text-foreground transition-colors">FAQ</Link>
            </nav>
            <p className="text-sm text-muted-foreground">© 2026 AI Prompt Manager. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
