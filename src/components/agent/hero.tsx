import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AgentOrb } from "./agent-orb";
import { easeOut, TextReveal } from "./motion";
import { Eyebrow } from "./section-heading";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden px-5 pb-20 pt-32 sm:px-8 lg:pt-28">
      <HeroBackground />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-4">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: easeOut }}
          >
            <Eyebrow>The next generation of AI agents</Eyebrow>
          </motion.div>

          <h1 className="mt-7 font-display text-[3.1rem] font-semibold leading-[0.98] tracking-[-0.045em] sm:text-7xl lg:text-[4.6rem] xl:text-[5.1rem]">
            <span className="block">
              <TextReveal
                text="Your Intelligence."
                animateOnMount
                delay={0.15}
                wordClassName="text-gradient"
              />
            </span>
            <span className="block font-serif text-[1.08em] font-normal italic tracking-[-0.02em]">
              <TextReveal
                text="Without Limits."
                animateOnMount
                delay={0.4}
                wordClassName="text-gradient-brand animate-gradient-pan pb-[0.08em] pr-[0.06em]"
              />
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: easeOut }}
            className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Meet Pupil Agent — an intelligent AI companion designed to think, assist, automate, and
            execute. Turn your ideas into actions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: easeOut }}
            className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <Button asChild variant="glow" size="xl">
              <Link to="/" hash="demo">
                <Sparkles /> Explore Pupil Agent
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/features">
                Discover Features <ArrowRight />
              </Link>
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: easeOut }}
          className="mx-auto w-full max-w-[560px]"
        >
          <AgentOrb />
        </motion.div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}

function HeroBackground() {
  return (
    <div aria-hidden className="absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-grid mask-radial opacity-60" />
      <div className="absolute -top-40 left-1/2 h-[640px] w-[min(1100px,140vw)] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px] animate-aurora" />
      <div
        className="absolute -right-40 top-1/3 h-[420px] w-[420px] rounded-full bg-electric/15 blur-[110px] animate-aurora"
        style={{ animationDelay: "-6s" }}
      />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary-glow/40 to-transparent" />
    </div>
  );
}
