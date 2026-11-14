import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { BrainCircuit, CalendarClock, Check, FileText, Globe, Mail } from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";

import { cn } from "@/lib/utils";

// Deterministic pseudo-random so SSR and client render the same particles.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const r1 = (n: number) => Math.round(n * 10) / 10;
const particles = Array.from({ length: 22 }, (_, i) => {
  const size = r1(1 + rand(i + 100) * 2.5);
  return {
    left: `${r1(8 + rand(i + 1) * 84)}%`,
    top: `${r1(8 + rand(i + 50) * 84)}%`,
    size: `${size}px`,
    delay: `${r1(rand(i + 150) * 6)}s`,
    duration: `${r1(6 + rand(i + 200) * 8)}s`,
    opacity: r1(0.25 + (size / 3.5) * 0.5),
  };
});

// Node positions on a 100x100 grid (percent).
const nodes = [
  { x: 14, y: 22, icon: Mail, label: "Inbox" },
  { x: 86, y: 18, icon: CalendarClock, label: "Calendar" },
  { x: 90, y: 66, icon: FileText, label: "Docs" },
  { x: 10, y: 74, icon: Globe, label: "Web" },
];

const thoughts = [
  "Understanding intent",
  "Breaking task into steps",
  "Selecting the right tools",
  "Executing step 3 of 5",
  "Verifying results",
];

export function AgentOrb({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });
  const orbX = useTransform(sx, (v) => v * 18);
  const orbY = useTransform(sy, (v) => v * 18);
  const layerX = useTransform(sx, (v) => v * -10);
  const layerY = useTransform(sy, (v) => v * -10);
  const pupilX = useTransform(sx, (v) => v * 10);
  const pupilY = useTransform(sy, (v) => v * 10);

  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setStep((s) => (s + 1) % thoughts.length), 2400);
    return () => clearInterval(t);
  }, [reduce]);

  function onMove(e: MouseEvent<HTMLDivElement>) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  }

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      role="img"
      aria-label="Animated visualization of Pupil Agent thinking and connecting to tools"
      className={cn("relative aspect-square w-full select-none", className)}
    >
      {/* Ambient light */}
      <div className="absolute inset-[12%] rounded-full bg-primary/30 blur-[80px] animate-pulse-glow" />
      <div className="absolute inset-[28%] translate-x-[18%] rounded-full bg-electric/25 blur-[70px] animate-aurora" />

      {/* Particles */}
      <motion.div className="absolute inset-0" style={{ x: layerX, y: layerY }}>
        {particles.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-foreground/60 animate-float"
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.duration,
              opacity: p.opacity,
            }}
          />
        ))}
      </motion.div>

      {/* Connection lines */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
        <defs>
          <linearGradient id="line-grad" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--primary-glow)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="var(--electric)" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        {nodes.map((n, i) => (
          <path
            key={i}
            d={`M50 50 Q ${(50 + n.x) / 2 + (i % 2 ? 8 : -8)} ${(50 + n.y) / 2 + (i % 2 ? -6 : 6)} ${n.x} ${n.y}`}
            fill="none"
            stroke="url(#line-grad)"
            strokeWidth="0.25"
            strokeDasharray="1.2 2.2"
            className="animate-dash"
            style={{ animationDuration: `${2.5 + i * 0.6}s` }}
          />
        ))}
        {/* Iris rings */}
        <g className="origin-center animate-spin-slow" style={{ transformBox: "fill-box" }}>
          <circle cx="50" cy="50" r="34" fill="none" stroke="var(--hairline)" strokeWidth="0.25" />
          <circle
            cx="50"
            cy="50"
            r="34"
            fill="none"
            stroke="var(--primary-glow)"
            strokeOpacity="0.6"
            strokeWidth="0.35"
            strokeDasharray="6 48"
            strokeLinecap="round"
          />
        </g>
        <g className="origin-center animate-spin-slower" style={{ transformBox: "fill-box" }}>
          <circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            stroke="var(--foreground)"
            strokeOpacity="0.08"
            strokeWidth="0.2"
            strokeDasharray="0.6 1.6"
          />
          <circle cx="50" cy="8" r="0.9" fill="var(--electric)" />
        </g>
        <circle cx="50" cy="50" r="26" fill="none" stroke="var(--foreground)" strokeOpacity="0.06" strokeWidth="0.2" />
      </svg>

      {/* Central orb */}
      <motion.div
        className="absolute left-1/2 top-1/2 size-[38%] -translate-x-1/2 -translate-y-1/2"
        style={{ x: orbX, y: orbY }}
      >
        <div className="absolute -inset-[18%] rounded-full bg-primary/40 blur-3xl animate-pulse-glow" />
        <div className="relative size-full overflow-hidden rounded-full bg-orb shadow-glow-lg">
          <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,transparent,var(--primary-glow),transparent_40%,var(--electric),transparent_75%)] opacity-50 mix-blend-screen animate-spin-slow" />
          {/* Pupil */}
          <motion.div
            style={{ x: pupilX, y: pupilY }}
            className="absolute left-1/2 top-1/2 size-[38%] -translate-x-1/2 -translate-y-1/2"
          >
            <motion.div
              animate={reduce ? {} : { scale: [1, 0.78, 1.08, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="size-full rounded-full bg-background shadow-[0_0_40px_8px_color-mix(in_oklab,var(--background)_70%,transparent)]"
            >
              <span className="absolute left-[22%] top-[18%] size-[22%] rounded-full bg-foreground/80 blur-[1px]" />
            </motion.div>
          </motion.div>
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,color-mix(in_oklab,var(--foreground)_35%,transparent),transparent_40%)]" />
        </div>
      </motion.div>

      {/* Tool nodes */}
      <motion.div className="absolute inset-0" style={{ x: layerX, y: layerY }}>
        {nodes.map((n, i) => {
          const Icon = n.icon;
          return (
            <div
              key={n.label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${n.x}%`, top: `${n.y}%` }}
            >
              <div
                className="glass flex items-center gap-2 rounded-xl px-2.5 py-2 shadow-card animate-float"
                style={{ animationDelay: `${i * 0.9}s` }}
              >
                <span className="flex size-6 items-center justify-center rounded-md bg-secondary">
                  <Icon className="size-3.5 text-foreground" />
                </span>
                <span className="hidden pr-1 text-xs text-muted-foreground sm:inline">{n.label}</span>
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Thinking status */}
      <div className="absolute left-1/2 top-[4%] -translate-x-1/2">
        <div className="glass flex items-center gap-2.5 rounded-full py-1.5 pl-2 pr-4 shadow-card">
          <span className="flex size-6 items-center justify-center rounded-full bg-gradient-brand">
            <BrainCircuit className="size-3.5 text-primary-foreground" />
          </span>
          <motion.span
            key={step}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="whitespace-nowrap font-mono text-[0.7rem] text-foreground"
          >
            {thoughts[step]}
          </motion.span>
          <span className="flex gap-0.5" aria-hidden>
            {[0, 1, 2].map((d) => (
              <motion.span
                key={d}
                className="size-1 rounded-full bg-primary-glow"
                animate={reduce ? {} : { opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: d * 0.2 }}
              />
            ))}
          </span>
        </div>
      </div>

      {/* Execution card */}
      <div className="absolute bottom-[3%] left-1/2 w-[min(78%,300px)] -translate-x-1/2">
        <div className="glass rounded-2xl p-3.5 shadow-card">
          <div className="mb-2.5 flex items-center justify-between">
            <span className="eyebrow text-[0.62rem] text-muted-foreground">Executing</span>
            <span className="font-mono text-[0.65rem] text-primary-glow">
              {Math.min(step + 1, 5)}/5
            </span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-secondary">
            <motion.div
              className="h-full rounded-full bg-gradient-brand"
              animate={{ width: `${((step + 1) / thoughts.length) * 100}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            />
          </div>
          <div className="mt-2.5 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="flex size-4 items-center justify-center rounded-full bg-success/20">
              <Check className="size-2.5 text-success" />
            </span>
            Drafted launch plan · 3 tasks scheduled
          </div>
        </div>
      </div>
    </div>
  );
}
