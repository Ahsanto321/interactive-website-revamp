import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, BrainCircuit, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { examplePrompts, getDemoReply } from "@/content/demo-script";
import { cn } from "@/lib/utils";
import { LogoMark } from "./logo";
import { Reveal } from "./motion";
import { Section, SectionHeading } from "./section-heading";

type Message = { id: number; role: "user" | "agent"; text: string };
type Status = { phase: "idle" } | { phase: "thinking"; label: string } | { phase: "typing" };

const greeting: Message = {
  id: 0,
  role: "agent",
  text: "Hi, I'm Pupil. Tell me what you want to get done, and I'll plan it out with you.",
};

export function Demo() {
  const reduce = useReducedMotion();
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [input, setInput] = useState("");
  const [status, setStatus] = useState<Status>({ phase: "idle" });
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const scroller = useRef<HTMLDivElement>(null);
  const busy = status.phase !== "idle";

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: reduce ? "auto" : "smooth" });
  }, [messages, status, reduce]);

  function later(fn: () => void, ms: number) {
    timers.current.push(setTimeout(fn, ms));
  }

  function send(raw: string) {
    const text = raw.trim();
    if (!text || busy) return;
    const { thinking, reply } = getDemoReply(text);
    const agentId = Date.now() + 1;
    setMessages((m) => [...m, { id: Date.now(), role: "user", text }]);
    setInput("");

    const stepMs = reduce ? 200 : 900;
    thinking.forEach((label, i) => later(() => setStatus({ phase: "thinking", label }), i * stepMs));

    later(() => {
      setStatus({ phase: "typing" });
      setMessages((m) => [...m, { id: agentId, role: "agent", text: "" }]);
      if (reduce) {
        setMessages((m) => m.map((msg) => (msg.id === agentId ? { ...msg, text: reply } : msg)));
        setStatus({ phase: "idle" });
        return;
      }
      let i = 0;
      const tick = () => {
        i = Math.min(reply.length, i + 3);
        setMessages((m) =>
          m.map((msg) => (msg.id === agentId ? { ...msg, text: reply.slice(0, i) } : msg)),
        );
        if (i < reply.length) later(tick, 18);
        else setStatus({ phase: "idle" });
      };
      tick();
    }, thinking.length * stepMs);
  }

  function reset() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    setMessages([greeting]);
    setStatus({ phase: "idle" });
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    send(input);
  }

  return (
    <Section id="demo">
      <SectionHeading
        eyebrow="Interactive preview"
        title="See Pupil in Action."
        description="Pick a prompt or type your own. This is a scripted preview that shows how a conversation with Pupil flows."
      />

      <Reveal delay={0.1} className="relative mx-auto mt-14 max-w-3xl">
        <div aria-hidden className="absolute -inset-8 -z-10 rounded-[3rem] bg-primary/15 blur-3xl" />
        <div className="overflow-hidden rounded-3xl border border-hairline bg-surface shadow-card">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
            <div className="flex items-center gap-3">
              <LogoMark className="size-8" />
              <div>
                <p className="text-sm font-medium">Pupil Agent</p>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className={cn("size-1.5 rounded-full", busy ? "bg-primary-glow animate-pulse" : "bg-success")} />
                  {status.phase === "thinking" ? "Thinking…" : status.phase === "typing" ? "Responding…" : "Ready"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="eyebrow hidden rounded-full border border-hairline px-2.5 py-1 text-[0.6rem] text-muted-foreground sm:inline">
                Simulated demo
              </span>
              <Button variant="subtle" size="icon" onClick={reset} aria-label="Restart conversation">
                <RotateCcw />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scroller}
            className="h-[420px] space-y-4 overflow-y-auto px-4 py-6 sm:px-6"
            aria-live="polite"
            aria-label="Conversation"
          >
            <AnimatePresence initial={false}>
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.35 }}
                  className={cn("flex gap-3", m.role === "user" && "justify-end")}
                >
                  {m.role === "agent" && <LogoMark className="mt-0.5 size-7 shrink-0" />}
                  <div
                    className={cn(
                      "max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed",
                      m.role === "user"
                        ? "rounded-br-md bg-gradient-brand text-primary-foreground shadow-glow"
                        : "rounded-tl-md border border-hairline bg-surface-raised text-foreground",
                    )}
                  >
                    {m.text}
                    {m.role === "agent" && status.phase === "typing" && m === messages.at(-1) && (
                      <span className="ml-0.5 inline-block h-3.5 w-px translate-y-0.5 bg-foreground animate-blink" />
                    )}
                  </div>
                </motion.div>
              ))}

              {status.phase === "thinking" && (
                <motion.div
                  key="thinking"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3"
                >
                  <LogoMark className="size-7 shrink-0" />
                  <div className="flex items-center gap-3 rounded-2xl rounded-tl-md border border-hairline bg-surface-raised px-4 py-3">
                    <BrainCircuit className="size-4 animate-pulse text-primary-glow" />
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={status.label}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="font-mono text-xs text-muted-foreground"
                      >
                        {status.label}
                      </motion.span>
                    </AnimatePresence>
                    <span className="flex gap-1" aria-hidden>
                      {[0, 1, 2].map((d) => (
                        <motion.span
                          key={d}
                          className="size-1.5 rounded-full bg-primary-glow"
                          animate={{ y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                        />
                      ))}
                    </span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Prompts + input */}
          <div className="border-t border-hairline p-4 sm:p-5">
            <div className="mb-3 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
              {examplePrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  disabled={busy}
                  onClick={() => send(p)}
                  className="shrink-0 cursor-pointer rounded-full border border-hairline px-3.5 py-1.5 text-xs text-muted-foreground transition-all hover:border-primary/50 hover:bg-accent hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {p}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} className="flex items-center gap-2 rounded-2xl border border-input bg-background/60 p-1.5 pl-4 transition-colors focus-within:border-primary/60">
              <label htmlFor="demo-input" className="sr-only">
                Message Pupil
              </label>
              <input
                id="demo-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Pupil to plan, draft, or organize something…"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground/60"
                autoComplete="off"
                maxLength={240}
              />
              <Button
                type="submit"
                variant="glow"
                size="icon"
                className="size-9 shrink-0"
                disabled={busy || !input.trim()}
                aria-label="Send message"
              >
                <ArrowUp />
              </Button>
            </form>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
