import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { plans } from "@/content/pricing";
import { cn } from "@/lib/utils";
import { Reveal } from "./motion";
import { Section, SectionHeading } from "./section-heading";
import { SpotlightCard } from "./spotlight-card";

export function Pricing({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <Section id="pricing">
      <SectionHeading
        as={headingAs}
        eyebrow="Pricing"
        title="Simple Plans. Serious Leverage."
        description="Start free and upgrade when Pupil becomes part of how you work."
      />

      <div className="mt-16 grid gap-5 lg:grid-cols-3">
        {plans.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.1} className="h-full">
            <div className={cn("relative h-full rounded-3xl", p.highlighted && "bg-gradient-brand p-px shadow-glow-lg")}>
              {p.highlighted && (
                <span className="eyebrow absolute -top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-gradient-brand px-3 py-1 text-[0.6rem] text-primary-foreground shadow-glow">
                  Most popular
                </span>
              )}
              <SpotlightCard className={cn("flex h-full flex-col p-8", p.highlighted && "border-transparent")}>
                <div className="flex h-full flex-col">
                  <h3 className="font-display text-lg font-semibold">{p.name}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground">{p.tagline}</p>
                  <p className="mt-8 flex items-baseline gap-1.5">
                    <span className="font-display text-5xl font-semibold tracking-tight">{p.price}</span>
                    {p.cadence && <span className="text-sm text-muted-foreground">{p.cadence}</span>}
                  </p>
                  <Button
                    asChild
                    variant={p.highlighted ? "glow" : "glass"}
                    size="lg"
                    className="mt-8 w-full rounded-full"
                  >
                    <Link to="/get-started">{p.cta}</Link>
                  </Button>
                  <ul className="mt-8 space-y-3 border-t border-hairline pt-8">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <Check className="mt-0.5 size-4 shrink-0 text-primary-glow" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              </SpotlightCard>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-8 text-center text-xs text-muted-foreground/70">
        Plans shown are a preview and may change before launch.
      </p>
    </Section>
  );
}
