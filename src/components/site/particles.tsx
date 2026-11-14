import { cn } from "@/lib/utils";

// Deterministic pseudo-random values so SSR and client markup match.
function seeded(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  // Round so server and browser serialize identical style strings.
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
}

const PARTICLES = Array.from({ length: 36 }, (_, i) => ({
  left: seeded(i + 1) * 100,
  top: 40 + seeded(i + 101) * 80,
  size: 1 + seeded(i + 201) * 2.5,
  duration: 14 + seeded(i + 301) * 18,
  delay: -seeded(i + 401) * 30,
  opacity: 0.25 + seeded(i + 501) * 0.6,
}));

/** Lightweight CSS-only floating particles. */
export function Particles({ className }: { className?: string }) {
  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden>
      {PARTICLES.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-primary-glow animate-drift"
          style={{
            left: `${p.left.toFixed(1)}%`,
            top: `${p.top.toFixed(1)}%`,
            width: `${p.size.toFixed(2)}px`,
            height: `${p.size.toFixed(2)}px`,
            opacity: p.opacity.toFixed(2),
            animationDuration: `${p.duration.toFixed(1)}s`,
            animationDelay: `${p.delay.toFixed(1)}s`,
          }}
        />
      ))}
    </div>
  );
}
