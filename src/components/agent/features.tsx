import { motion, useReducedMotion } from "motion/react";
import {
  BrainCircuit,
  CalendarClock,
  Check,
  Database,
  FileText,
  Globe,
  Layers,
  Mail,
  Plug,
  Repeat,
  Slack,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { useEffect, useState, type ComponentType, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "./motion";
import { Section, SectionHeading } from "./section-heading";
import { SpotlightCard } from "./spotlight-card";

export function Features({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  return (
    <Section id="features">
      <SectionHeading
        as={headingAs}
        eyebrow="Capabilities"
        title="More Than Just Another AI."
        description="Pupil doesn't stop at answers. It reasons through your goal, plans the work, and carries it through — with you in control at every step."
      />

      <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          className="lg:col-span-2"
          icon={BrainCircuit}
          title="Intelligent Reasoning"
          body="Understand complex instructions and solve problems."
          visual={<ReasoningVisual />}
          delay={0}
        />
        <FeatureCard
          icon={Zap}
          title="Autonomous Execution"
          body="Turn instructions into completed tasks."
          visual={<ExecutionVisual />}
          delay={0.05}
        />
        <FeatureCard
          icon={Layers}
          title="Context Awareness"
          body="Maintain useful context throughout workflows."
          visual={<ContextVisual />}
          delay={0}
        />
        <FeatureCard
          icon={Repeat}
          title="Smart Automation"
          body="Automate repetitive digital activities."
          visual={<AutomationVisual />}
          delay={0.05}
        />
        <FeatureCard
          icon={Plug}
          title="Multi-Tool Integration"
          body="Connect with tools and services."
          visual={<IntegrationVisual />}
          delay={0.1}
          className="md:col-span-2 lg:col-span-1"
        />
        <FeatureCard
          className="md:col-span-2 lg:col-span-3"
          icon={Sparkles}
          title="Adaptive Intelligence"
          body="Improve workflows through feedback and context."
          visual={<AdaptiveVisual />}
          delay={0}
          wide
        />
      </div>
    </Section>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  body,
  visual,
  className,
  delay,
  wide,
}: {
  icon: ComponentType<{ className?: string | undefined }>;
  title: string;
  body: string;
  visual: ReactNode;
  className?: string | undefined;
  delay: number;
  wide?: boolean | undefined;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <SpotlightCard className="h-full">
        <div
          className={cn(
            "flex h-full flex-col",
            wide && "md:grid md:grid-cols-[1fr_1.4fr] md:items-center",
          )}
        >
          <div className={cn("relative h-56 overflow-hidden", wide && "md:order-2 md:h-64")}>
            {visual}
          </div>
          <div className={cn("flex flex-col gap-2 p-7 pt-2", wide && "md:p-10")}>
            <span className="mb-2 inline-flex size-9 items-center justify-center rounded-xl border border-hairline bg-secondary">
              <Icon className="size-4 text-primary-glow" />
            </span>
            <h3 className="font-display text-xl font-semibold tracking-tight">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
          </div>
        </div>
      </SpotlightCard>
    </Reveal>
  );
}

/* ---------- Visuals ---------- */

function useTicker(length: number, ms: number) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % length), ms);
    return () => clearInterval(t);
  }, [length, ms, reduce]);
  return reduce ? length - 1 : i;
}

function ReasoningVisual() {
  const branches = [
    { d: "M60 110 C 140 110, 150 50, 240 50", y: 50, label: "Clarify the goal" },
    { d: "M60 110 C 140 110, 150 110, 240 110", y: 110, label: "Weigh three options" },
    { d: "M60 110 C 140 110, 150 170, 240 170", y: 170, label: "Pick the best path" },
  ];
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 460 220" className="h-full w-full max-w-[560px]" aria-hidden>
        {branches.map((b, i) => (
          <motion.path
            key={i}
            d={b.d}
            fill="none"
            stroke="var(--primary-glow)"
            strokeOpacity={i === 2 ? 0.9 : 0.35}
            strokeWidth="1.2"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3 + i * 0.25, ease: "easeInOut" }}
          />
        ))}
        <circle cx="60" cy="110" r="10" fill="var(--primary)" />
        <circle cx="60" cy="110" r="18" fill="none" stroke="var(--primary)" strokeOpacity="0.4">
          <animate attributeName="r" values="12;24;12" dur="3s" repeatCount="indefinite" />
          <animate attributeName="stroke-opacity" values="0.5;0;0.5" dur="3s" repeatCount="indefinite" />
        </circle>
        {branches.map((b, i) => (
          <motion.g
            key={b.label}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1 + i * 0.25 }}
          >
            <rect
              x="244"
              y={b.y - 15}
              width="180"
              height="30"
              rx="10"
              fill="var(--surface-raised)"
              stroke={i === 2 ? "var(--primary-glow)" : "var(--hairline)"}
              strokeOpacity={i === 2 ? 0.7 : 1}
            />
            <circle cx="262" cy={b.y} r="3.5" fill={i === 2 ? "var(--success)" : "var(--muted-foreground)"} />
            <text x="274" y={b.y + 4} fontSize="12" fill="var(--foreground)" fontFamily="var(--font-sans)">
              {b.label}
            </text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}

function ExecutionVisual() {
  const tasks = ["Research competitors", "Draft summary", "Create slides", "Send to team"];
  const done = useTicker(tasks.length + 1, 1200);
  return (
    <div className="absolute inset-0 flex items-center justify-center px-7">
      <div className="w-full space-y-2">
        {tasks.map((t, i) => {
          const isDone = i < done;
          const active = i === done;
          return (
            <div
              key={t}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-all duration-500",
                isDone && "border-hairline bg-secondary/60 text-muted-foreground",
                active && "border-primary/50 bg-accent text-foreground shadow-glow",
                !isDone && !active && "border-hairline text-muted-foreground/60",
              )}
            >
              <span
                className={cn(
                  "flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors",
                  isDone ? "border-success bg-success/20" : "border-border",
                )}
              >
                {isDone && <Check className="size-2.5 text-success" />}
                {active && <span className="size-1.5 animate-pulse rounded-full bg-primary-glow" />}
              </span>
              <span className={cn(isDone && "line-through decoration-muted-foreground/40")}>{t}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ContextVisual() {
  const chips = ["Project · Atlas", "Tone · concise", "Due · Friday", "Owner · Maya"];
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative size-40">
        {[0, 1, 2].map((r) => (
          <span
            key={r}
            className="absolute inset-0 rounded-full border border-primary-glow/30"
            style={{ transform: `scale(${1 - r * 0.25})`, opacity: 1 - r * 0.2 }}
          />
        ))}
        <span className="absolute inset-[38%] rounded-full bg-gradient-brand shadow-glow-lg" />
        {chips.map((c, i) => {
          const angle = (i / chips.length) * Math.PI * 2 - Math.PI / 4;
          return (
            <span
              key={c}
              className="absolute left-1/2 top-1/2"
              style={{
                transform: `translate(calc(-50% + ${Math.round(Math.cos(angle) * 92)}px), calc(-50% + ${Math.round(Math.sin(angle) * 74)}px))`,
              }}
            >
              <span
                className="glass block whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[0.65rem] text-foreground animate-float"
                style={{ animationDelay: `${i * 0.8}s` }}
              >
                {c}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
}

function AutomationVisual() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative size-40">
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="50" cy="50" r="40" fill="none" stroke="var(--hairline)" strokeWidth="1" />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="var(--primary-glow)"
            strokeWidth="1.2"
            strokeDasharray="3 5"
            className="animate-dash"
          />
        </svg>
        <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: "6s" }}>
          <span className="absolute left-1/2 top-[10%] size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric shadow-glow" />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
          <Workflow className="size-6 text-foreground" />
          <span className="font-mono text-[0.62rem] text-muted-foreground">every Mon · 09:00</span>
        </div>
      </div>
    </div>
  );
}

function IntegrationVisual() {
  const tools = [Mail, CalendarClock, Slack, FileText, Database, Globe];
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="relative size-44">
        <div className="absolute inset-0 animate-spin-slow" style={{ animationDuration: "30s" }}>
          {tools.map((Icon, i) => {
            const a = (i / tools.length) * Math.PI * 2;
            return (
              <span
                key={i}
                className="absolute left-1/2 top-1/2 flex size-9 items-center justify-center rounded-xl border border-hairline bg-surface-raised"
                style={{
                  transform: `translate(calc(-50% + ${Math.round(Math.cos(a) * 72)}px), calc(-50% + ${Math.round(Math.sin(a) * 72)}px))`,
                }}
              >
                <Icon className="size-4 text-muted-foreground" />
              </span>
            );
          })}
        </div>
        <span className="absolute inset-[36%] flex items-center justify-center rounded-2xl bg-gradient-brand shadow-glow-lg">
          <span className="size-3 rounded-full bg-background" />
        </span>
      </div>
    </div>
  );
}

function AdaptiveVisual() {
  const feedback = ["Make it shorter", "Use bullet points", "Always cc Jordan"];
  return (
    <div className="absolute inset-0 flex items-center px-6">
      <svg viewBox="0 0 400 180" className="absolute inset-x-6 bottom-6 h-[70%] w-[calc(100%-3rem)]" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="adapt-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0 160 C 60 150, 90 140, 130 120 S 210 100, 250 70 S 340 30, 400 18 L 400 180 L 0 180 Z"
          fill="url(#adapt-fill)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.6 }}
        />
        <motion.path
          d="M0 160 C 60 150, 90 140, 130 120 S 210 100, 250 70 S 340 30, 400 18"
          fill="none"
          stroke="var(--primary-glow)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
        />
      </svg>
      <div className="relative flex flex-wrap gap-2 self-start pt-8">
        {feedback.map((f, i) => (
          <motion.span
            key={f}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 + i * 0.25 }}
            className="glass inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-foreground"
          >
            <Check className="size-3 text-success" /> {f}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
