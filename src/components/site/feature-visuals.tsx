import { Check, Cpu, Eye, Globe, Search, Server, Sparkles, Terminal, Zap } from "lucide-react";
import type { Feature } from "@/lib/site-data";

function ChatVisual() {
  return (
    <div className="flex flex-col gap-2.5">
      <div className="ml-auto w-fit max-w-[75%] rounded-2xl rounded-tr-sm bg-gradient-primary px-3.5 py-2 text-xs text-primary-foreground">
        Explain this stack trace like I'm new here
      </div>
      <div className="w-fit max-w-[85%] rounded-2xl rounded-tl-sm border border-border bg-surface px-3.5 py-2 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
        The error means a value was <code className="font-mono text-primary">undefined</code> when
        you tried to read <code className="font-mono text-primary">.user</code>. Here's the fix…
      </div>
      <div className="flex gap-1 pl-1">
        <span className="size-1.5 rounded-full bg-primary animate-pulse-soft" />
        <span className="size-1.5 rounded-full bg-primary animate-pulse-soft [animation-delay:200ms]" />
        <span className="size-1.5 rounded-full bg-primary animate-pulse-soft [animation-delay:400ms]" />
      </div>
    </div>
  );
}

function CodeVisual() {
  const lines = [
    { t: "export async function login(user) {", c: "text-foreground" },
    { t: "-  const t = await fetchToken(user)", c: "text-destructive bg-destructive/10" },
    { t: "+  const t = await useSession(user)", c: "text-success bg-success/10" },
    { t: "+  if (!t) throw new AuthError()", c: "text-success bg-success/10" },
    { t: "   return t", c: "text-muted-foreground" },
    { t: "}", c: "text-foreground" },
  ];
  return (
    <div className="rounded-xl border border-border bg-surface p-3 font-mono text-[11px] leading-6">
      {lines.map((l, i) => (
        <div key={i} className={`truncate rounded px-2 ${l.c}`}>
          {l.t}
        </div>
      ))}
      <div className="mt-3 flex items-center gap-2 border-t border-border pt-3 font-sans text-xs text-muted-foreground">
        <Check className="size-3.5 text-success" /> 12 tests passing
      </div>
    </div>
  );
}

function ModelsVisual() {
  return (
    <div className="flex flex-col gap-1.5">
      {[
        { n: "Pupiill", icon: Eye, on: true },
        { n: "Pupil Nova", icon: Sparkles, on: true },
        { n: "llama3 · local", icon: Cpu, on: false },
      ].map(({ n, icon: Icon, on }) => (
        <div
          key={n}
          className="flex items-center justify-between rounded-lg border border-border bg-surface px-3 py-2 text-xs"
        >
          <span className="inline-flex items-center gap-2">
            <Icon className="size-3.5 text-primary" /> {n}
          </span>
          <span
            className={`h-4 w-7 rounded-full p-0.5 transition-colors ${on ? "bg-primary" : "bg-muted"}`}
          >
            <span
              className={`block size-3 rounded-full bg-foreground transition-transform ${on ? "translate-x-3" : ""}`}
            />
          </span>
        </div>
      ))}
    </div>
  );
}

function ApiVisual() {
  return (
    <div className="rounded-xl border border-border bg-surface p-3 font-mono text-[11px] text-muted-foreground">
      <div>
        <span className="text-primary">base_url</span> = "api.freellmapi.com/v1"
      </div>
      <div>
        <span className="text-primary">api_key</span> = "sk-••••••••"
      </div>
      <div className="mt-2 inline-flex items-center gap-1.5 font-sans text-success">
        <Zap className="size-3" /> 48 models found
      </div>
    </div>
  );
}

function LocalVisual() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
      <span className="relative inline-flex size-10 items-center justify-center rounded-lg bg-secondary">
        <Server className="size-5 text-primary" />
        <span className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-success ring-2 ring-surface" />
      </span>
      <div className="text-xs">
        <div className="font-medium">ollama serve</div>
        <div className="text-muted-foreground">localhost:11434 · 0 bytes sent</div>
      </div>
    </div>
  );
}

function ThemesVisual() {
  return (
    <div className="flex items-center gap-2">
      {["bg-primary", "bg-violet", "bg-success", "bg-warning", "bg-chart-5"].map((c, i) => (
        <span
          key={c}
          className={`size-8 rounded-full ${c} ring-offset-2 ring-offset-card transition-transform duration-300 group-hover:-translate-y-1 ${i === 0 ? "ring-2 ring-foreground" : ""}`}
          style={{ transitionDelay: `${i * 40}ms` }}
        />
      ))}
    </div>
  );
}

function ToolsVisual() {
  return (
    <div className="flex flex-wrap gap-2">
      {[
        { n: "shell", icon: Terminal },
        { n: "browser", icon: Globe },
        { n: "search", icon: Search },
      ].map(({ n, icon: Icon }) => (
        <span
          key={n}
          className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground transition-colors group-hover:border-primary/30 group-hover:text-foreground"
        >
          <Icon className="size-3 text-primary" /> {n}
        </span>
      ))}
    </div>
  );
}

function WorkspaceVisual() {
  return (
    <div className="grid grid-cols-3 gap-2">
      <div className="col-span-1 flex flex-col gap-1.5 rounded-xl border border-border bg-surface p-3">
        {["src", "components", "routes", "lib"].map((f, i) => (
          <div key={f} className="flex items-center gap-2 text-[11px] text-muted-foreground" style={{ paddingLeft: i ? 10 : 0 }}>
            <span className="size-1.5 rounded-sm bg-primary/70" /> {f}
          </div>
        ))}
      </div>
      <div className="col-span-2 flex flex-col gap-1 rounded-xl border border-border bg-surface p-3 font-mono text-[11px]">
        <div className="text-muted-foreground">$ pupil agent run "ship the release"</div>
        <div className="text-success">✓ built in 1.8s</div>
        <div className="text-success">✓ 214 tests passed</div>
        <div className="text-primary">→ opened PR #482</div>
      </div>
    </div>
  );
}

export function FeatureVisual({ visual }: { visual: Feature["visual"] }) {
  switch (visual) {
    case "chat":
      return <ChatVisual />;
    case "code":
      return <CodeVisual />;
    case "models":
      return <ModelsVisual />;
    case "api":
      return <ApiVisual />;
    case "local":
      return <LocalVisual />;
    case "themes":
      return <ThemesVisual />;
    case "tools":
      return <ToolsVisual />;
    case "workspace":
      return <WorkspaceVisual />;
    default:
      return null;
  }
}
