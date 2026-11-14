import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowDown, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroPreview } from "./hero-preview";
import crystal from "@/assets/pupil-crystal.asset.json";
import { easeOut } from "./motion";

export function Hero() {
  const reduce = useReducedMotion();
  const entrance = { initial: reduce ? false as const : { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: reduce ? 0 : 0.65, ease: easeOut } };
  return (
    <section className="premium-hero relative isolate overflow-hidden pb-16 pt-28 md:pb-20 md:pt-32">
      <img src={crystal.url} alt="" aria-hidden className="hero-crystal" fetchPriority="high" />
      <div className="hero-flutes" aria-hidden />
      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-5 text-center md:px-8">
        <motion.div {...entrance}>
          <Link
            to="/models"
            className="group inline-flex items-center gap-2 rounded-full border border-border-strong bg-secondary/50 py-1 pl-1 pr-3 text-xs text-muted-foreground backdrop-blur transition-colors hover:border-primary/40 hover:text-foreground"
          >
            <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 font-medium text-primary-glow">
              <Sparkles className="size-3" /> New
            </span>
            Pupil Nova is now available
            <ArrowRight className="size-3 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </motion.div>

        <motion.h1 {...entrance} className="mt-6 text-balance font-display text-6xl font-semibold leading-[1.05] sm:text-7xl md:text-8xl lg:text-[100px]">Pupil Agent</motion.h1>
        <motion.p {...entrance} className="mt-4 text-balance font-display text-2xl font-medium sm:text-3xl md:text-4xl">Your AI. Your workflow. <span className="text-primary-glow">Your rules.</span></motion.p>

        <motion.p
          {...entrance}
          className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          Think clearly. Build confidently. Bring every model and every task into one workspace.
        </motion.p>

        <motion.div
          {...entrance}
          className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row"
        >
          <Button asChild variant="hero" size="xl" className="group w-full sm:w-auto">
            <Link to="/download">
              Get Started
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Button>
          <Button asChild variant="glass" size="xl" className="w-full sm:w-auto">
            <Link to="/features">Explore Pupil <ArrowDown className="size-4" /></Link>
          </Button>
        </motion.div>

        <motion.div
          {...entrance}
          className="mt-12 w-full md:mt-14"
        >
          <HeroPreview />
        </motion.div>
      </div>
    </section>
  );
}
