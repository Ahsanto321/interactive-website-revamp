import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { ModelsSection } from "@/components/site/models-section";
import { ProductShowcase } from "@/components/site/product-showcase";
import { CtaSection } from "@/components/site/cta-section";

export const Route = createFileRoute("/models")({
  head: () => ({
    meta: [
      { title: "Models & Providers — Pupil Agent" },
      { name: "description", content: "Use Pupiill, Pupil Nova, Ollama, FreeLLMAPI or any OpenAI-compatible provider inside Pupil Agent." },
      { property: "og:title", content: "Models & Providers — Pupil Agent" },
      { property: "og:description", content: "Every model. One switch." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ModelsPage,
});

function ModelsPage() {
  return (
    <>
      <PageHero
        eyebrow="Models & Providers"
        title={<>Every model. <span className="text-gradient">One switch.</span></>}
        description="Pupil's own models, local runtimes and any OpenAI-compatible provider — side by side."
      />
      <ModelsSection showHeading={false} />
      <ProductShowcase />
      <CtaSection />
    </>
  );
}
