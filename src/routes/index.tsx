import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/hero";
import { FeaturesBento } from "@/components/site/features-bento";
import { ModelsSection } from "@/components/site/models-section";
import { ProductShowcase } from "@/components/site/product-showcase";
import { WhyPupil } from "@/components/site/why-pupil";
import { CtaSection } from "@/components/site/cta-section";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pupil Agent — Your AI. Your Workflow. Your Rules." },
      {
        name: "description",
        content:
          "Meet Pupil Agent — a powerful AI workspace built to think, code, create, and get things done.",
      },
      { property: "og:title", content: "Pupil Agent — Your AI. Your Workflow. Your Rules." },
      {
        property: "og:description",
        content: "One AI workspace for chat, coding agents, local models and every provider.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <FeaturesBento />
      <ProductShowcase />
      <ModelsSection />
      <WhyPupil />
      <CtaSection />
    </>
  );
}
