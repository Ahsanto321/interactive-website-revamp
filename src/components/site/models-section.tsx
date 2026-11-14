import { ArrowUpRight } from "lucide-react";
import { MODELS, STATUS_LABEL, type ModelStatus } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { SpotlightCard } from "./spotlight-card";

const STATUS_STYLE: Record<ModelStatus, string> = {
  connected: "text-success border-success/30 bg-success/10",
  local: "text-primary border-primary/30 bg-primary/10",
  available: "text-warning border-warning/30 bg-warning/10",
  configure: "text-muted-foreground border-border-strong bg-secondary",
};
const DOT_STYLE: Record<ModelStatus, string> = {
  connected: "bg-success animate-pulse-soft",
  local: "bg-primary animate-pulse-soft",
  available: "bg-warning",
  configure: "bg-muted-foreground",
};

export function StatusBadge({ status }: { status: ModelStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
        STATUS_STYLE[status],
      )}
    >
      <span className={cn("size-1.5 rounded-full", DOT_STYLE[status])} />
      {STATUS_LABEL[status]}
    </span>
  );
}

export function ModelsSection({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="models" className="relative py-24 md:py-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {showHeading && (
          <SectionHeading
            eyebrow="Models & Providers"
            title={
              <>
                Every model. <span className="text-gradient">One switch.</span>
              </>
            }
            description="Pupil's own models, local runtimes and any OpenAI-compatible provider — side by side."
          />
        )}

        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {MODELS.map((m, i) => (
            <Reveal
              key={m.id}
              delay={i * 0.07}
              className={cn(i < 2 ? "lg:col-span-3" : "lg:col-span-2", "h-full")}
            >
              <SpotlightCard className="flex h-full flex-col gap-6 p-6">
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <span
                    className={cn(
                      "inline-flex size-12 items-center justify-center rounded-2xl",
                      i < 2
                        ? "bg-gradient-primary text-primary-foreground shadow-glow"
                        : "border border-border-strong bg-secondary text-primary",
                    )}
                  >
                    <m.icon className="size-6" />
                  </span>
                  <StatusBadge status={m.status} />
                </div>
                <div className="relative z-10 flex flex-1 flex-col gap-2">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground">
                    {m.tagline}
                  </span>
                  <h3 className="text-2xl font-semibold">{m.name}</h3>
                  <p className="text-sm text-muted-foreground">{m.description}</p>
                </div>
                <div className="relative z-10 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                  {m.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-secondary px-2 py-0.5 text-[11px] text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                  <span className="ml-auto inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
                    {m.latency ?? m.context}
                    <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </span>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
