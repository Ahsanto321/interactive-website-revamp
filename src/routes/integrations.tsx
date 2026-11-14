import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SpotlightCard } from "@/components/site/spotlight-card";
import { CtaSection } from "@/components/site/cta-section";
import { INTEGRATIONS } from "@/lib/site-data";

export const Route = createFileRoute("/integrations")({
  head: () => ({
    meta: [
      { title: "Integrations — Pupil Agent" },
      { name: "description", content: "Connect Pupil Agent to Ollama, FreeLLMAPI, OpenAI-compatible APIs, GitHub, your terminal and custom tools." },
      { property: "og:title", content: "Integrations — Pupil Agent" },
      { property: "og:description", content: "Plug Pupil into the models and tools you already use." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: IntegrationsPage,
});

const CATEGORIES = ["Models", "Developer", "Tools"] as const;

function IntegrationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Integrations"
        title={<>Plug in <span className="text-gradient">everything.</span></>}
        description="Pupil connects to the models, runtimes and developer tools you already rely on."
      />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8">
        {CATEGORIES.map((cat) => (
          <div key={cat} className="mb-14">
            <h2 className="mb-6 text-sm font-medium uppercase tracking-wider text-muted-foreground">{cat}</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {INTEGRATIONS.filter((i) => i.category === cat).map((i, idx) => (
                <Reveal key={i.name} delay={idx * 0.06} className="h-full">
                  <SpotlightCard className="flex h-full items-start gap-4 p-6">
                    <span className="relative z-10 inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-border-strong bg-secondary text-primary transition-shadow group-hover:shadow-glow">
                      <i.icon className="size-5" />
                    </span>
                    <div className="relative z-10">
                      <h3 className="text-lg font-semibold">{i.name}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{i.description}</p>
                    </div>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </section>
      <CtaSection />
    </>
  );
}
