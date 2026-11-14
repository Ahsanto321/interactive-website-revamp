import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import {
  Bot,
  CircleCheck,
  Code2,
  Cpu,
  Loader,
  MessageSquare,
  Paperclip,
  Send,
  Settings2,
  Sparkles,
} from "lucide-react";
import { PupilMark } from "./logo";

const SCRIPT = [
  {
    prompt: "Refactor the auth module and add tests",
    reply:
      "On it. I found 3 files in src/auth. I'll extract the token logic into a hook, then add 12 unit tests.",
  },
  {
    prompt: "Summarise yesterday's PRs for the team",
    reply:
      "4 PRs merged: faster model switching, Ollama health checks, new theme tokens and a docs refresh.",
  },
  {
    prompt: "Draft a launch tweet for Pupil Agent",
    reply: "Your AI. Your workflow. Your rules. Pupil Agent is live — one workspace, every model. ✦",
  },
];

function useTypewriter(active: boolean) {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const [phase, setPhase] = useState<"typing" | "thinking" | "reply">("typing");
  const current = SCRIPT[step % SCRIPT.length] ?? SCRIPT[0];

  useEffect(() => {
    if (!active || !current) return;
    let t: ReturnType<typeof setTimeout>;
    if (phase === "typing") {
      if (typed.length < current.prompt.length) {
        t = setTimeout(() => setTyped(current.prompt.slice(0, typed.length + 1)), 38);
      } else {
        t = setTimeout(() => setPhase("thinking"), 500);
      }
    } else if (phase === "thinking") {
      t = setTimeout(() => setPhase("reply"), 1100);
    } else {
      t = setTimeout(() => {
        setStep((s) => s + 1);
        setTyped("");
        setPhase("typing");
      }, 4200);
    }
    return () => clearTimeout(t);
  }, [typed, phase, current, active]);

  return { typed, phase, current };
}

export function HeroPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.15 });
  const reduce = useReducedMotion();
  const { typed, phase, current } = useTypewriter(inView && !reduce);
  if (!current) return null;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-5xl text-left">
      {/* glow under the window */}

      <div className="overflow-hidden rounded-lg border border-border-strong bg-surface shadow-card">
        {/* window chrome */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="size-3 rounded-full bg-muted" />
          <span className="size-3 rounded-full bg-muted" />
          <span className="size-3 rounded-full bg-muted" />
          <span className="mx-auto rounded-md bg-secondary px-3 py-1 font-mono text-[11px] text-muted-foreground">
            pupil://workspace/launch
          </span>
        </div>

        <div className="grid h-[360px] grid-cols-1 sm:grid-cols-[56px_1fr] md:h-[370px] md:grid-cols-[180px_1fr]">
          {/* sidebar */}
          <aside className="hidden flex-col gap-1 border-r border-border bg-sidebar p-2 sm:flex md:p-3">
            <div className="mb-3 hidden items-center gap-2 px-2 md:flex">
              <PupilMark className="size-6 rounded-md" />
              <span className="text-sm font-medium">Workspace</span>
            </div>
            {[
              { icon: MessageSquare, label: "Chat", active: true },
              { icon: Code2, label: "Code" },
              { icon: Bot, label: "Agents" },
              { icon: Cpu, label: "Models" },
              { icon: Settings2, label: "Settings" },
            ].map(({ icon: Icon, label, active }) => (
              <div
                key={label}
                className={
                  active
                    ? "flex items-center gap-2.5 rounded-lg bg-accent px-2.5 py-2 text-sm text-foreground"
                    : "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-muted-foreground"
                }
              >
                <Icon className="size-4 shrink-0" />
                <span className="hidden md:inline">{label}</span>
              </div>
            ))}
          </aside>

          {/* chat */}
          <div className="flex min-h-0 min-w-0 flex-col">
            <div className="flex items-center justify-between border-b border-border px-4 py-2.5">
              <span className="text-sm font-medium">Launch planning</span>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-secondary/60 px-2 py-1 text-xs text-muted-foreground">
                <Sparkles className="size-3 text-primary" /> Pupiill
              </span>
            </div>

            <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-4 md:p-6">
              <div className="flex gap-3">
                <PupilMark className="size-7 shrink-0 rounded-lg" />
                <p className="rounded-2xl rounded-tl-sm bg-card px-4 py-2.5 text-sm text-muted-foreground">
                  Hi! I'm Pupil. What should we build today?
                </p>
              </div>

              {(phase !== "typing" || reduce) && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-gradient-primary px-4 py-2.5 text-sm text-primary-foreground"
                >
                  {current.prompt}
                </motion.div>
              )}

              {phase === "thinking" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <Loader className="size-3.5 animate-spin text-primary" /> Thinking…
                </motion.div>
              )}

              {(phase === "reply" || reduce) && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3"
                >
                  <PupilMark className="size-7 shrink-0 rounded-lg" />
                  <div className="flex flex-col gap-2">
                    <p className="rounded-2xl rounded-tl-sm bg-card px-4 py-2.5 text-sm text-foreground">
                      {current.reply}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs text-success">
                      <CircleCheck className="size-3.5" /> Completed in 1.2s
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            {/* prompt */}
            <div className="p-3 md:p-4">
              <div className="flex items-center gap-2 rounded-xl border border-border-strong bg-card px-3 py-2.5">
                <Paperclip className="size-4 text-muted-foreground" />
                <span className="flex-1 truncate text-sm">
                  {phase === "typing" && !reduce ? (
                    <>
                      {typed}
                      <span className="ml-px inline-block h-4 w-px translate-y-0.5 bg-primary animate-blink" />
                    </>
                  ) : (
                    <span className="text-muted-foreground">Ask Pupil anything…</span>
                  )}
                </span>
                <span className="inline-flex size-7 items-center justify-center rounded-lg bg-gradient-primary">
                  <Send className="size-3.5 text-primary-foreground" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* floating glass panels */}
      <div className="mt-3 grid grid-cols-1 gap-3 text-left sm:grid-cols-3">
      <div className="glass hidden rounded-lg p-3 sm:block">
        <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
          <Bot className="size-3.5 text-primary" /> Agent · running
        </div>
        <p className="text-sm">Refactoring auth.ts</p>
        <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-muted">
          <div className="h-full w-2/3 rounded-full bg-gradient-primary" />
        </div>
      </div>

      <div className="glass rounded-lg p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Pupil Nova</span>
          <span className="inline-flex items-center gap-1 text-success">
            <span className="size-1.5 rounded-full bg-success" /> 12ms
          </span>
        </div>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">Ollama · llama3</span>
          <span className="inline-flex items-center gap-1 text-primary">
            <span className="size-1.5 rounded-full bg-primary" /> local
          </span>
        </div>
      </div>

      <div
        className="glass hidden items-center rounded-lg px-4 py-3 font-mono text-xs sm:flex"
      >
        <span className="text-primary">+ 142</span>
        <span className="mx-2 text-muted-foreground">/</span>
        <span className="text-destructive">− 38</span>
        <span className="ml-3 text-muted-foreground">tests passing ✓</span>
      </div>
      </div>
    </div>
  );
}
