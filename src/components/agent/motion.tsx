import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const easeOut = [0.21, 0.47, 0.32, 0.98] as const;

export function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  delay?: number | undefined;
  y?: number | undefined;
  className?: string | undefined;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: easeOut }}
    >
      {children}
    </motion.div>
  );
}

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.4em", filter: "blur(10px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

/** Word-by-word blur reveal. Renders real text for screen readers and crawlers. */
export function TextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.06,
  animateOnMount = false,
  wordClassName,
}: {
  text: string;
  className?: string | undefined;
  delay?: number | undefined;
  stagger?: number | undefined;
  animateOnMount?: boolean | undefined;
  /** Applied per word — use for gradient text, which must not sit on a transformed parent. */
  wordClassName?: string | undefined;
}) {
  const reduce = useReducedMotion();
  const words = text.split(" ");
  const trigger = animateOnMount
    ? { animate: "visible" as const }
    : { whileInView: "visible" as const, viewport: { once: true, margin: "-60px" } };

  return (
    <motion.span
      className={cn("inline", className)}
      initial={reduce ? "visible" : "hidden"}
      {...trigger}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden
          className={cn("inline-block will-change-transform", wordClassName)}
          variants={wordVariants}
          transition={{ duration: 0.7, ease: easeOut }}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}
