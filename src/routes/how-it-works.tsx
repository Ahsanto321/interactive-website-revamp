import { createFileRoute } from "@tanstack/react-router";

import { Demo } from "@/components/agent/demo";
import { FinalCTA } from "@/components/agent/final-cta";
import { HowItWorks } from "@/components/agent/how-it-works";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: pageMeta(
      "How It Works — Pupil Agent",
      "Give an instruction, let Pupil think, and watch it execute. See how Pupil Agent turns a thought into finished work.",
    ),
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  return (
    <div className="pt-16">
      <HowItWorks headingAs="h1" />
      <Demo />
      <FinalCTA />
    </div>
  );
}
