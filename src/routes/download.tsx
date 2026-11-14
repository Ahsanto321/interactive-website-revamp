import { createFileRoute } from "@tanstack/react-router";
import { Apple, Monitor, Terminal, Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/site/page-hero";
import { Reveal } from "@/components/site/reveal";
import { SpotlightCard } from "@/components/site/spotlight-card";

export const Route = createFileRoute("/download")({
  head: () => ({
    meta: [
      { title: "Download — Pupil Agent" },
      { name: "description", content: "Download Pupil Agent for macOS, Windows and Linux." },
      { property: "og:title", content: "Download Pupil Agent" },
      { property: "og:description", content: "Get Pupil Agent for macOS, Windows and Linux." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DownloadPage,
});

const PLATFORMS = [
  { name: "macOS", note: "Apple Silicon & Intel", icon: Apple },
  { name: "Windows", note: "Windows 10 and later", icon: Monitor },
  { name: "Linux", note: ".deb, .rpm & AppImage", icon: Terminal },
];

function DownloadPage() {
  return (
    <>
      <PageHero
        eyebrow="Download"
        title={<>Get <span className="text-gradient">Pupil Agent.</span></>}
        description="One workspace for macOS, Windows, and Linux. Downloads are coming soon."
      />
      <section className="mx-auto grid max-w-5xl gap-4 px-5 pb-32 pt-12 sm:grid-cols-3 md:px-8">
        {PLATFORMS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className="h-full">
            <SpotlightCard className="flex h-full flex-col items-center gap-4 p-8 text-center">
              <span className="relative z-10 inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-primary text-primary-foreground shadow-glow">
                <p.icon className="size-7" />
              </span>
              <div className="relative z-10">
                <h2 className="text-xl font-semibold">{p.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">{p.note}</p>
              </div>
              <Button
                variant="subtle"
                className="relative z-10 mt-2 w-full"
                onClick={() => toast(`Pupil Agent for ${p.name} is coming soon`, { description: "We'll let you know the moment it's ready." })}
              >
                <Download /> Coming soon
              </Button>
            </SpotlightCard>
          </Reveal>
        ))}
      </section>
    </>
  );
}
