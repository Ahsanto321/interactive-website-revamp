import { createFileRoute } from "@tanstack/react-router";

import { FAQ } from "@/components/agent/faq";
import { FinalCTA } from "@/components/agent/final-cta";
import { Pricing } from "@/components/agent/pricing";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: pageMeta(
      "Pricing — Pupil Agent",
      "Free, Pro and Enterprise plans for Pupil Agent. Start free and upgrade when Pupil becomes part of how you work.",
    ),
  }),
  component: PricingPage,
});

function PricingPage() {
  return (
    <div className="pt-16">
      <Pricing headingAs="h1" />
      <FAQ />
      <FinalCTA />
    </div>
  );
}
