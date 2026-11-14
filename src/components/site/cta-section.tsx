import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "./reveal";
import { PupilMark } from "./logo";

export function CtaSection() {
  return (
    <section className="relative px-5 py-24 md:px-8 md:py-32">
      <Reveal className="relative mx-auto max-w-5xl">
        <div className="relative px-6 py-12 text-center md:px-16 md:py-16">
          <div className="relative flex flex-col items-center">
            <PupilMark className="size-12 rounded-lg" />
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
