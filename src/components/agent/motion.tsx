import { motion, useReducedMotion, type Variants } from "motion/react";
import { cn } from "@/lib/utils";
import { easeOut } from "@/components/site/motion";
export { Reveal, easeOut } from "@/components/site/motion";

const wordVariants: Variants = {
  hidden: { opacity: 0, y: "0.2em" },
  visible: { opacity: 1, y: 0 },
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
    : { whileInView: "visible" as const, viewport: { once: true, amount: 0.1 } };

  return (
    <motion.span
      className={cn("inline", className)}
      initial={reduce ? "visible" : "hidden"}
      {...trigger}
      transition={{ staggerChildren: reduce ? 0 : stagger, delayChildren: reduce ? 0 : delay }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          aria-hidden
          className={cn("inline-block will-change-transform", wordClassName)}
          variants={wordVariants}
          transition={{ duration: reduce ? 0 : 0.55, ease: easeOut }}
        >
          {word}
          {i < words.length - 1 ? " " : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}
