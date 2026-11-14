import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/page-hero";
import { FeaturesBento } from "@/components/site/features-bento";
import { WhyPupil } from "@/components/site/why-pupil";
import { CtaSection } from "@/components/site/cta-section";

export const Route = createFileRoute("/features")({
  head: () => ({
    meta: [
      { title: "Features — Pupil Agent" },
      { name: "description", content: "AI chat, coding agents, local models, custom themes and agent tools in one Pupil workspace." },
      { property: "og:title", content: "Features — Pupil Agent" },
      { property: "og:description", content: "Everything you need to think, code and automate with AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FeaturesPage,
});

function FeaturesPage() {
  return (
    <>
      <PageHero
        eyebrow="Features"
        title={<>Everything you need, <span className="text-gradient">nothing you don't.</span></>}
        description="Chat, code, automate and run models locally — all from one beautifully crafted workspace."
      />
      <FeaturesBento showHeading={false} />
      <WhyPupil />
      <CtaSection />
    </>
  );
}
