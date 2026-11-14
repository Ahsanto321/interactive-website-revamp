import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Bot,
  Check,
  ChevronDown,
  CircleCheck,
  Code2,
  FileCode,
  Folder,
  Loader,
  MessageSquare,
  Mic,
  Paperclip,
  Play,
  Plus,
  Send,
  Settings2,
  Sparkles,
  Wand2,
} from "lucide-react";
import { MODELS } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { PupilMark } from "./logo";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { StatusBadge } from "./models-section";
import { Button } from "@/components/ui/button";

type Tab = "chat" | "code" | "agent" | "settings";
type Msg = { role: "user" | "assistant"; text: string; model?: string };

const TABS: { id: Tab; label: string; icon: typeof MessageSquare }[] = [
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "code", label: "Code", icon: Code2 },
  { id: "agent", label: "Agents", icon: Bot },
  { id: "settings", label: "Settings", icon: Settings2 },
];

const CANNED = {
  default:
    "Great question. Here's a plan: 1) map the current flow, 2) isolate the side effects, 3) add tests around the edges, then 4) refactor with confidence. Want me to start on step one?",
  code: "I'd extract the fetch logic into a typed hook, memoise the selector, and add an error boundary. I can open a diff in the Code tab for you.",
  local:
    "Running on Ollama keeps everything on your machine — no tokens leave localhost. Switch models any time from the selector above.",
} as const;

function pickReply(prompt: string) {
  const p = prompt.toLowerCase();
  if (/(code|bug|refactor|function|test)/.test(p)) return CANNED.code;
  if (/(local|ollama|privacy|offline)/.test(p)) return CANNED.local;
  return CANNED.default;
}

/* ---------------- Model selector ---------------- */
function ModelSelector({ value, onChange }: { value: string; onChange: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = MODELS.find((m) => m.id === value) ?? MODELS[0];

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  if (!current) return null;

  return (
    <div ref={ref} className="relative">
      <Button variant="ghost"
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="inline-flex items-center gap-2 rounded-lg border border-border-strong bg-secondary/60 px-2.5 py-1.5 text-xs transition-colors hover:border-primary/40"
      >
        <current.icon className="size-3.5 text-primary" />
        <span className="font-medium">{current.name}</span>
        <ChevronDown className={cn("size-3 transition-transform", open && "rotate-180")} />
      </Button>
      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full z-30 mt-2 w-64 overflow-hidden rounded-xl border border-border-strong bg-popover p-1 shadow-card"
          >
            {MODELS.map((m) => (
              <li key={m.id}>
                <Button variant="ghost"
                  type="button"
                  role="option"
                  aria-selected={m.id === value}
                  onClick={() => {
                    onChange(m.id);
                    setOpen(false);
                  }}
                  className="h-auto min-h-11 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs transition-colors hover:bg-accent"
                >
                  <m.icon className="size-4 text-primary" />
                  <span className="flex-1">
                    <span className="block font-medium">{m.name}</span>
                    <span className="block text-muted-foreground">{m.tagline}</span>
                  </span>
                  {m.id === value && <Check className="size-3.5 text-primary" />}
                </Button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------------- Chat ---------------- */
function ChatPanel({ model }: { model: string }) {
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  const modelName = MODELS.find((m) => m.id === model)?.name ?? "Pupiill";
  const [messages, setMessages] = useState<Msg[]>([
    { role: "user", text: "How should I structure a new TanStack project?" },
    {
      role: "assistant",
      model: "Pupiill",
      text: "Keep routes thin, push data fetching into loaders, and colocate components with the routes that own them. I can scaffold it for you.",
    },
  ]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: "auto" });
  }, [messages]);

  const submit = (e?: FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || streaming) return;
    setInput("");
    setStreaming(true);
    const reply = pickReply(text);
    if (reduce) {
      setMessages((m) => [...m, { role: "user", text }, { role: "assistant", model: modelName, text: reply }]);
      setStreaming(false);
      return;
    }
    setMessages((m) => [...m, { role: "user", text }, { role: "assistant", model: modelName, text: "" }]);
    let i = 0;
    const id = setInterval(() => {
      i += 6;
      setMessages((m) => {
        const copy = [...m];
        const last = copy[copy.length - 1];
        if (last) copy[copy.length - 1] = { ...last, text: reply.slice(0, i) };
        return copy;
      });
      if (i >= reply.length) {
        clearInterval(id);
        setStreaming(false);
      }
    }, 36);
    timer.current = id;
  };

  return (
    <div className="flex h-full flex-col">
      <div ref={scroller} className="scrollbar-none flex-1 space-y-5 overflow-y-auto p-4 md:p-6">
        {messages.map((m, i) =>
          m.role === "user" ? (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="ml-auto max-w-[85%] w-fit rounded-2xl rounded-tr-sm bg-gradient-primary px-4 py-2.5 text-sm text-primary-foreground"
            >
              {m.text}
            </motion.div>
          ) : (
            <motion.div key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
              <PupilMark className="size-7 shrink-0 rounded-lg" />
              <div className="flex max-w-[85%] flex-col gap-1.5">
                <span className="text-[11px] text-muted-foreground">{m.model}</span>
                <p className="rounded-2xl rounded-tl-sm border border-border bg-card px-4 py-2.5 text-sm leading-relaxed">
                  {m.text || <Loader className="size-4 animate-spin text-primary" />}
                </p>
              </div>
            </motion.div>
          ),
        )}
      </div>

      <div className="flex flex-wrap gap-2 px-4 pb-2 md:px-6">
        {["Refactor my code", "Is Ollama private?", "Plan my launch"].map((s) => (
          <Button variant="ghost"
            key={s}
            type="button"
            onClick={() => setInput(s)}
            className="rounded-full border border-border-strong px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            {s}
          </Button>
        ))}
      </div>

      <form onSubmit={submit} className="p-3 md:p-4">
        <div className="flex items-center gap-2 rounded-xl border border-border-strong bg-card px-3 py-2 transition-colors focus-within:border-primary/50 focus-within:shadow-glow">
          <Paperclip className="size-4 shrink-0 text-muted-foreground" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Message ${modelName}…`}
            aria-label="Message Pupil"
            className="min-w-0 flex-1 bg-transparent py-1 text-sm outline-none placeholder:text-muted-foreground"
          />
          <Mic className="hidden size-4 shrink-0 text-muted-foreground sm:block" />
          <Button variant="ghost"
            type="submit"
            disabled={!input.trim() || streaming}
            aria-label="Send message"
            className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-gradient-primary text-primary-foreground transition-all hover:brightness-110 active:scale-95 disabled:opacity-40"
          >
            <Send className="size-3.5" />
          </Button>
        </div>
      </form>
    </div>
  );
}

/* ---------------- Code ---------------- */
const ORIGINAL = [
  "export function useUser(id: string) {",
  "  const [user, setUser] = useState(null)",
  "  useEffect(() => {",
  "    fetch(`/api/users/${id}`)",
  "      .then((r) => r.json())",
  "      .then(setUser)",
  "  }, [id])",
  "  return user",
  "}",
];
const FIXED = [
  "export function useUser(id: string) {",
  "  return useSuspenseQuery({",
  "    queryKey: [\"user\", id],",
  "    queryFn: () => api.users.get(id),",
  "  })",
  "}",
];

function CodePanel() {
  const reduce = useReducedMotion();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const [state, setState] = useState<"idle" | "working" | "done">("idle");
  const run = () => {
    setState("working");
    timer.current = setTimeout(() => setState("done"), reduce ? 0 : 1400);
  };
  const lines = state === "done" ? FIXED : ORIGINAL;

  return (
    <div className="grid h-full grid-cols-1 md:grid-cols-[180px_1fr]">
      <div className="hidden flex-col gap-0.5 border-r border-border p-3 text-xs md:flex">
        <span className="mb-2 px-2 text-[11px] uppercase tracking-wider text-muted-foreground">Explorer</span>
        {[
          { n: "src", d: 0, folder: true },
          { n: "hooks", d: 1, folder: true },
          { n: "use-user.ts", d: 2, active: true },
          { n: "use-auth.ts", d: 2 },
          { n: "routes", d: 1, folder: true },
          { n: "index.tsx", d: 2 },
        ].map((f) => (
          <div
            key={f.n}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-2 py-1",
              f.active ? "bg-accent text-foreground" : "text-muted-foreground",
            )}
            style={{ paddingLeft: 8 + f.d * 12 }}
          >
            {f.folder ? <Folder className="size-3.5 text-primary" /> : <FileCode className="size-3.5" />}
            {f.n}
          </div>
        ))}
      </div>
      <div className="flex min-w-0 flex-col">
        <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2">
          <span className="font-mono text-xs text-muted-foreground">src/hooks/use-user.ts</span>
          <Button variant="ghost"
            type="button"
            onClick={state === "done" ? () => setState("idle") : run}
            disabled={state === "working"}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-all hover:brightness-110 active:scale-95 disabled:opacity-60"
          >
            {state === "working" ? (
              <Loader className="size-3.5 animate-spin" />
            ) : state === "done" ? (
              <Play className="size-3.5" />
            ) : (
              <Wand2 className="size-3.5" />
            )}
            {state === "working" ? "Refactoring…" : state === "done" ? "Reset" : "Refactor with Pupil"}
          </Button>
        </div>
        <div className="scrollbar-none flex-1 overflow-auto p-4 font-mono text-[12px] leading-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={state === "done" ? "fixed" : "orig"}
              initial={{ opacity: 0 }}
              animate={{ opacity: state === "working" ? 0.4 : 1 }}
              exit={{ opacity: 0 }}
            >
              {lines.map((l, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex gap-4 rounded px-2 whitespace-pre",
                    state === "done" && i > 0 && i < lines.length - 1 && "bg-success/10 text-success",
                  )}
                >
                  <span className="w-4 select-none text-right text-muted-foreground/60">{i + 1}</span>
                  <span>{l}</span>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
          {state === "done" && (
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-start gap-2 rounded-xl border border-border bg-card p-3 font-sans text-xs text-muted-foreground"
            >
              <Sparkles className="mt-0.5 size-3.5 shrink-0 text-primary" />
              Replaced manual fetching with a cached query: handles loading, errors and dedupes requests. −3 lines.
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Agent ---------------- */
const STEPS = [
  "Reading repository structure",
  "Planning changes for auth module",
  "Editing src/auth/session.ts",
  "Running test suite",
  "Opening pull request #482",
];

function AgentPanel() {
  const reduce = useReducedMotion();
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (reduce) { setDone(STEPS.length); return; }
    const id = setInterval(() => setDone((d) => Math.min(STEPS.length, d + 1)), 1100);
    return () => clearInterval(id);
  }, [reduce]);
  const progress = Math.min(done, STEPS.length) / STEPS.length;

  return (
    <div className="flex h-full flex-col gap-5 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm font-medium">Refactor auth & ship</div>
          <div className="text-xs text-muted-foreground">Agent · Pupiill · shell, git, fs</div>
        </div>
        <span className="font-mono text-xs text-primary">{Math.round(progress * 100)}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-muted">
        <motion.div className="h-full rounded-full bg-gradient-primary" animate={{ width: `${progress * 100}%` }} />
      </div>
      <ol className="flex flex-col gap-2">
        {STEPS.map((s, i) => {
          const status = i < done ? "done" : i === done ? "active" : "todo";
          return (
            <li
              key={s}
              className={cn(
                "flex items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-colors",
                status === "active" ? "border-primary/40 bg-accent" : "border-border bg-card",
                status === "todo" && "text-muted-foreground",
              )}
            >
              {status === "done" ? (
                <CircleCheck className="size-4 text-success" />
              ) : status === "active" ? (
                <Loader className="size-4 animate-spin text-primary" />
              ) : (
                <span className="size-4 rounded-full border border-border-strong" />
              )}
              {s}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ---------------- Settings ---------------- */
function SettingsPanel() {
  const [temp, setTemp] = useState([0.7]);
  const [local, setLocal] = useState(true);
  const [memory, setMemory] = useState(true);
  const [tools, setTools] = useState(false);

  return (
    <div className="grid gap-4 p-4 md:grid-cols-2 md:p-6">
      <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-4">
        <div className="text-sm font-medium">Generation</div>
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Temperature</span>
          <span className="font-mono text-foreground">{(temp[0] ?? 0).toFixed(1)}</span>
        </div>
        <Slider value={temp} onValueChange={setTemp} min={0} max={2} step={0.1} aria-label="Temperature" />
        <div className="text-[11px] text-muted-foreground">Lower is focused, higher is creative.</div>
      </div>
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4">
        <div className="text-sm font-medium">Workspace</div>
        {[
          { label: "Prefer local models", v: local, set: setLocal },
          { label: "Conversation memory", v: memory, set: setMemory },
          { label: "Autonomous tool use", v: tools, set: setTools },
        ].map((o) => (
          <label key={o.label} className="flex cursor-pointer items-center justify-between text-sm">
            <span className="text-muted-foreground">{o.label}</span>
            <Switch checked={o.v} onCheckedChange={o.set} />
          </label>
        ))}
      </div>
      <div className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4 md:col-span-2">
        <div className="text-sm font-medium">Providers</div>
        <div className="grid gap-2 sm:grid-cols-2">
          {MODELS.slice(0, 4).map((m) => (
            <div key={m.id} className="flex items-center justify-between rounded-lg bg-surface px-3 py-2 text-xs">
              <span className="inline-flex items-center gap-2">
                <m.icon className="size-3.5 text-primary" />
                {m.name}
              </span>
              <StatusBadge status={m.status} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- Shell ---------------- */
export function ProductShowcase() {
  const [tab, setTab] = useState<Tab>("chat");
  const [model, setModel] = useState("pupiill");

  return (
    <section id="showcase" className="relative py-24 md:py-32">
      <div className="absolute inset-0 -z-10 bg-hero-glow opacity-70" aria-hidden />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Product"
          title={
            <>
              A workspace that <span className="text-gradient">actually works.</span>
            </>
          }
          description="One place for your conversations, code, agents, and models."
        />

        <Reveal className="mt-16" y={40}>
          <div className="overflow-hidden rounded-lg border border-border-strong bg-surface shadow-card">
            <div className="grid h-[640px] grid-cols-1 md:h-[600px] md:grid-cols-[220px_1fr]">
              {/* sidebar */}
              <aside className="hidden flex-col gap-1 border-r border-border bg-sidebar p-3 md:flex">
                <div className="mb-3 flex items-center gap-2 px-1">
                  <PupilMark className="size-7 rounded-lg" />
                  <span className="font-display text-sm font-semibold">Pupil Agent</span>
                </div>
                <div className="mb-3 flex items-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-1.5 text-xs text-muted-foreground">
                  <Sparkles className="size-3.5" /> Interactive preview
                </div>
                {TABS.map((t) => (
                  <Button variant="ghost"
                    key={t.id}
                    type="button"
                    onClick={() => setTab(t.id)}
                    className={cn(
                      "relative flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors",
                      tab === t.id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {tab === t.id && (
                      <motion.span
                        layoutId="showcase-tab"
                        className="absolute inset-0 rounded-lg bg-accent"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    )}
                    <t.icon className="relative size-4" />
                    <span className="relative">{t.label}</span>
                  </Button>
                ))}
                <div className="mt-5 px-2.5 text-[11px] uppercase tracking-wider text-muted-foreground">
                  Recent
                </div>
                {["Launch planning", "Auth refactor", "Ollama setup"].map((c) => (
                  <div key={c} className="truncate rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground">
                    {c}
                  </div>
                ))}
                <Button variant="ghost"
                  type="button"
                  onClick={() => setTab("chat")}
                  className="mt-auto inline-flex items-center justify-center gap-1.5 rounded-lg border border-border-strong py-2 text-xs text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <Plus className="size-3.5" /> New chat
                </Button>
              </aside>

              {/* main */}
              <div className="flex min-h-0 min-w-0 flex-col">
                <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2.5 md:px-4">
                  {/* mobile tabs */}
                  <div className="scrollbar-none flex gap-1 overflow-x-auto md:hidden">
                    {TABS.map((t) => (
                      <Button variant="ghost"
                        key={t.id}
                        type="button"
                        onClick={() => setTab(t.id)}
                        aria-label={t.label}
                        className={cn(
                          "inline-flex size-8 items-center justify-center rounded-lg",
                          tab === t.id ? "bg-accent text-foreground" : "text-muted-foreground",
                        )}
                      >
                        <t.icon className="size-4" />
                      </Button>
                    ))}
                  </div>
                  <span className="hidden text-sm font-medium capitalize md:inline">
                    {TABS.find((t) => t.id === tab)?.label} <span className="ml-2 text-xs text-muted-foreground">Simulated demo</span>
                  </span>
                  <ModelSelector value={model} onChange={setModel} />
                </div>
                <div className="min-h-0 flex-1">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={tab}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.2 }}
                      className="h-full overflow-y-auto scrollbar-none"
                    >
                      {tab === "chat" && <ChatPanel model={model} />}
                      {tab === "code" && <CodePanel />}
                      {tab === "agent" && <AgentPanel />}
                      {tab === "settings" && <SettingsPanel />}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
