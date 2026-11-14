import { cn } from "@/lib/utils";

/** Pupil mark: an iris ring with a glowing pupil. */
export function PupilMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "relative inline-flex size-8 items-center justify-center rounded-[10px] bg-gradient-primary shadow-glow",
        className,
      )}
      aria-hidden
    >
      <span className="absolute inset-[5px] rounded-full border-2 border-primary-foreground/90" />
      <span className="size-2.5 rounded-full bg-primary-foreground" />
    </span>
  );
}

export function PupilLogo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <PupilMark />
      <span className="font-display text-[17px] font-semibold tracking-tight">
        Pupil<span className="text-muted-foreground font-medium"> Agent</span>
      </span>
    </span>
  );
}
