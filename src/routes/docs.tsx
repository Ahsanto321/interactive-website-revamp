import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";

export const Route = createFileRoute("/docs")({
  head: () => ({
    meta: [
      { title: "Documentation — Pupil Agent" },
      { name: "description", content: "Get started with Pupil Agent: install, connect models, run Ollama locally and build agent workflows." },
      { property: "og:title", content: "Documentation — Pupil Agent" },
      { property: "og:description", content: "Install Pupil, connect your models and start building." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DocsPage,
});

const SECTIONS = [
  {
    id: "install",
    title: "1. Install Pupil Agent",
    body: "Download the app for your platform, open it, and sign in or continue offline.",
    code: "brew install --cask pupil-agent",
  },
  {
    id: "models",
    title: "2. Connect a model",
    body: "Open Settings → Providers. Pupiill and Pupil Nova are ready out of the box, or add a FreeLLMAPI or OpenAI-compatible key.",
    code: 'pupil provider add custom --base-url "https://api.example.com/v1" --key $API_KEY',
  },
  {
    id: "local",
    title: "3. Run models locally",
    body: "Install Ollama, pull a model, and Pupil detects it automatically. Nothing leaves your machine.",
    code: "ollama pull llama3 && pupil models refresh",
  },
  {
    id: "agents",
    title: "4. Start an agent",
    body: "Give an agent a goal and the tools it may use. Pupil plans, executes and reports every step.",
    code: 'pupil agent run "add tests for src/auth" --tools shell,fs,git',
  },
];

function DocsPage() {
  return (
    <>
      <PageHero
        eyebrow="Documentation"
        title={<>Get started in <span className="text-gradient">minutes.</span></>}
        description="Everything you need to install Pupil, connect models and launch your first agent."
      />
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[200px_1fr] md:px-8">
        <nav className="hidden md:block">
          <ul className="sticky top-24 flex flex-col gap-1 border-l border-border">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="-ml-px block border-l border-transparent px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-foreground">
                  {s.title.replace(/^\d\.\s/, "")}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-12">
          {SECTIONS.map((s) => (
            <Reveal key={s.id}>
              <article id={s.id} className="scroll-mt-24">
                <h2 className="text-2xl font-semibold">{s.title}</h2>
                <p className="mt-3 text-muted-foreground">{s.body}</p>
                <pre className="mt-5 overflow-x-auto rounded-xl border border-border bg-surface p-4 font-mono text-sm">
                  <span className="select-none text-primary">$ </span>
                  {s.code}
                </pre>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
