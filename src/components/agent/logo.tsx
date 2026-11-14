import { Link } from "@tanstack/react-router";

import { cn } from "@/lib/utils";

/** The Pupil mark: an iris ring with a dilating pupil. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-flex size-7 items-center justify-center rounded-full bg-gradient-brand shadow-glow",
        className,
      )}
    >
      <span className="absolute inset-[3px] rounded-full bg-background" />
      <span className="relative size-2.5 rounded-full bg-foreground transition-transform duration-500 group-hover:scale-150" />
      <span className="absolute left-[38%] top-[30%] size-1 rounded-full bg-primary-glow" />
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Pupil Agent home"
      className={cn("group inline-flex items-center gap-2.5", className)}
    >
      <LogoMark />
      <span className="font-display text-[0.95rem] font-semibold tracking-[0.14em] text-foreground">
        PUPIL<span className="text-muted-foreground"> AGENT</span>
      </span>
    </Link>
  );
}
