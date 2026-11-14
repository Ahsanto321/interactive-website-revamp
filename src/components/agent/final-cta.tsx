import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { LogoMark } from "./logo";
import { Reveal, TextReveal } from "./motion";

export function FinalCTA() {
  return (
    <section className="relative px-5 py-24 sm:px-8 md:py-32">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] border border-hairline bg-surface px-6 py-24 text-center shadow-card sm:py-32">
        <div aria-hidden className="absolute inset-0">
          <div className="absolute left-1/2 top-1/2 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,var(--primary)_80deg,transparent_160deg,var(--electric)_240deg,transparent_320deg)] opacity-30 blur-[90px] animate-spin-slow" />
          <div className="absolute inset-0 bg-grid mask-radial opacity-40" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-glow/60 to-transparent" />
        </div>

        <div className="relative flex flex-col items-center">
          <Reveal>
            <LogoMark className="size-12" />
          </Reveal>
          <h2 className="mt-8 max-w-3xl text-balance font-display text-4xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-6xl md:text-7xl">
            <TextReveal text="Ready to Think" wordClassName="text-gradient" />{" "}
            <TextReveal
              text="Beyond Limits?"
              delay={0.2}
              wordClassName="font-serif font-normal italic tracking-[-0.02em] text-gradient-brand animate-gradient-pan pr-[0.06em]"
            />
          </h2>
          <Reveal delay={0.3}>
            <p className="mt-6 text-lg text-muted-foreground">
              Your next generation of productivity starts here.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <Button asChild variant="glow" size="xl" className="mt-10">
              <Link to="/get-started">
                Get Started with Pupil <ArrowRight />
              </Link>
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
