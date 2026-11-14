import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Eyebrow } from "./section-heading";

/** Compact hero used at the top of inner pages. */
export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  description: ReactNode;
  children?: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden pb-8 pt-36 md:pt-44">
      <div className="absolute inset-0 -z-10 bg-grid mask-radial" aria-hidden />
      <div className="absolute inset-0 -z-10 bg-hero-glow" aria-hidden />
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-5 text-center"
      >
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="text-balance text-4xl font-semibold leading-[1.05] sm:text-5xl md:text-6xl">{title}</h1>
        <p className="text-pretty text-lg text-muted-foreground">{description}</p>
        {children}
      </motion.div>
    </section>
  );
}
