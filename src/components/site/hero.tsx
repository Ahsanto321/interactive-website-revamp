import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Particles } from "./particles";
import { HeroPreview } from "./hero-preview";

const ease = [0.22, 1, 0.36, 1] as const;
const HEADLINE = ["Your AI.", "Your Workflow.", "Your Rules."];

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-28 pt-32 md:pb-36 md:pt-40">
      {/* animated background */}
      <div className="absolute inset-0 -z-10 bg-grid mask-radial" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-hero-glow" aria-hidden />
      <div
        className="absolute left-1/2 top-24 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet/25 blur-[120px] animate-pulse-soft"
        aria-hidden
      />
      <Particles className="-z-10" />

      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 text-center md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <Link
            to="/models"
            className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-secondary/50 py-1 pl-1 pr-3 text-xs text-muted-foreground backdrop-blur transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-primary px-2 py-0.5 font-medium text-primary-foreground">
              <Sparkles className="size-3" /> New
            </span>
            Pupil Nova is now available
            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <h1 className="mt-8 flex max-w-5xl flex-wrap justify-center gap-x-[0.28em] text-balance text-5xl font-semibold leading-[1.02] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
          {HEADLINE.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, y: 28, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.14, ease }}
              className={i === 2 ? "text-gradient animate-gradient" : undefined}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease }}
          className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl"
        >
          Meet Pupil Agent — a powerful AI workspace built to think, code, create, and get things
          done.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7, ease }}
          className="mt-10 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <Button asChild variant="hero" size="xl" className="group w-full sm:w-auto">
            <Link to="/download">
              Get Started
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
          <Button asChild variant="glass" size="xl" className="w-full sm:w-auto">
            <Link to="/features">Explore Features</Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.85, ease }}
          className="mt-20 w-full"
        >
          <HeroPreview />
        </motion.div>
      </div>
    </section>
  );
}
