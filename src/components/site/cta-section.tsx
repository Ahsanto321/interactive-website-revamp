import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";
import { Particles } from "./particles";
import { PupilMark } from "./logo";

export function CtaSection() {
  return (
    <section className="relative px-5 py-24 md:px-8 md:py-32">
      <Reveal className="relative mx-auto max-w-5xl">
        <div className="border-glow relative overflow-hidden rounded-3xl bg-surface px-6 py-20 text-center md:px-16 md:py-24">
          <div className="absolute inset-0 bg-grid mask-radial opacity-70" aria-hidden />
          <div className="absolute left-1/2 top-0 h-72 w-[560px] -translate-x-1/2 rounded-full bg-primary/30 blur-[100px] animate-pulse-soft" aria-hidden />
          <Particles />
          <div className="relative flex flex-col items-center">
            <PupilMark className="size-14 rounded-2xl animate-float" />
            <h2 className="mt-8 text-balance text-4xl font-semibold md:text-6xl">
              Ready to build with <span className="text-gradient animate-gradient">Pupil?</span>
            </h2>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              One workspace. Multiple models. Unlimited possibilities.
            </p>
            <Button asChild variant="hero" size="xl" className="group mt-10">
              <Link to="/download">
                Get Started
                <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
