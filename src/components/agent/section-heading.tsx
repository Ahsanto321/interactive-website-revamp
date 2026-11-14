import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal, TextReveal } from "./motion";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "eyebrow inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-3 py-1.5 text-muted-foreground",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-primary-glow shadow-glow" />
      {children}
    </span>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string | undefined;
  title: string;
  description?: string | undefined;
  align?: "center" | "left" | undefined;
  className?: string | undefined;
  as?: "h1" | "h2" | undefined;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl items-start",
        className,
      )}
    >
      {eyebrow && (
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Tag className="text-balance font-display text-4xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl md:text-6xl">
        <TextReveal text={title} wordClassName="text-gradient pb-[0.06em]" />
      </Tag>
      {description && (
        <Reveal delay={0.15}>
          <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

export function Section({
  id,
  children,
  className,
}: {
  id?: string | undefined;
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-24 px-5 py-24 sm:px-8 md:py-32", className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}
