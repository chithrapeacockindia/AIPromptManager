"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const plans = [
  {
    name: "Free",
    price: "$0",
    description: "For getting started",
    features: ["Unlimited prompts", "Basic categories", "Favorites"],
    popular: false,
    cta: "Get Started",
  },
  {
    name: "Pro",
    price: "$9",
    description: "For power users",
    features: [
      "Everything in Free",
      "Collections",
      "AI output preview",
      "Export",
    ],
    popular: true,
    cta: "Subscribe",
  },
  {
    name: "Team",
    price: "$19",
    description: "For teams",
    features: [
      "Everything in Pro",
      "Team sharing",
      "Collaboration",
      "Priority support",
    ],
    popular: false,
    cta: "Subscribe",
  },
] as const;

function PricingCard({
  name,
  price,
  description,
  features,
  popular,
  cta,
}: (typeof plans)[number]) {
  return (
    <Card
      className={`relative flex flex-col rounded-2xl border p-6 shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 ${
        popular
          ? "ring-2 ring-primary overflow-visible"
          : "overflow-hidden"
      }`}
    >
      {/* Popular badge — sits on the card's top border, centered */}
      {popular && (
        <span
          className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary px-4 py-1 text-xs font-semibold text-primary-foreground shadow-sm"
          aria-label="Popular plan"
        >
          Popular
        </span>
      )}

      {/* Plan name */}
      <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
        {name}
      </h3>

      {/* Price */}
      <div className="mt-3 flex items-baseline gap-0.5">
        <span className="text-4xl font-bold tracking-tight">{price}</span>
        <span className="text-sm text-muted-foreground">/mo</span>
      </div>

      {/* Description */}
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>

      {/* Features — flex-1 pushes the CTA to the bottom */}
      <ul className="mt-6 flex-1 space-y-3" aria-label={`${name} plan features`}>
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-2.5 text-sm">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs text-primary">
              ✓
            </span>
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Link
        href="/register"
        className="mt-6 block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-xl"
        aria-label={`${cta} to ${name} plan`}
      >
        <Button className="w-full rounded-xl" variant={popular ? "default" : "outline"}>
          {cta}
        </Button>
      </Link>
    </Card>
  );
}

export function PricingSection() {
  return (
    <section id="pricing" className="border-b bg-muted/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">Simple pricing</h2>
          <p className="mt-4 text-muted-foreground">
            Start for free. Upgrade when you need more.
          </p>
        </div>

        {/* Cards */}
        <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
