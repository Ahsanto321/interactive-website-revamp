import { useRef, type MouseEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Card with a cursor-following spotlight and glowing border on hover. */
export function SpotlightCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - r.left}px`);
    el.style.setProperty("--y", `${e.clientY - r.top}px`);
  }

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      className={cn(
        "premium-card group/spot relative overflow-hidden rounded-lg border border-hairline bg-surface card-sheen shadow-card hover:border-border-strong",
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        className="spotlight-reflection pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
