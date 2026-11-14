import { useRef, type HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/** Card with a cursor-following purple spotlight and a gradient hairline border. */
export function SpotlightCard({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--x", `${e.clientX - r.left}px`);
        el.style.setProperty("--y", `${e.clientY - r.top}px`);
      }}
      className={cn(
        "premium-card group spotlight relative overflow-hidden rounded-lg border border-border bg-card shadow-card hover:border-border-strong",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
