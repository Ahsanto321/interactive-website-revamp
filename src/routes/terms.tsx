import { createFileRoute } from "@tanstack/react-router";

import { ProsePage } from "@/components/agent/prose-page";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: pageMeta("Terms of Service — Pupil Agent", "The terms that apply when using Pupil Agent."),
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <ProsePage
      eyebrow="Legal"
      title="Terms of Service"
      intro="A pre-launch summary of the terms that will apply to Pupil Agent. Full terms will be published before general availability."
      sections={[
        {
          id: "use",
          title: "Using Pupil",
          body: (
            <p>
              Use Pupil Agent responsibly and lawfully. You are responsible for the instructions you
              give and for reviewing results before relying on them.
            </p>
          ),
        },
        {
          id: "content",
          title: "Your content",
          body: <p>You keep ownership of what you create and share with Pupil.</p>,
        },
        {
          id: "changes",
          title: "Changes",
          body: (
            <p>
              Pupil Agent is in early access. Features, plans and these terms may change, and we will
              let you know about significant updates.
            </p>
          ),
        },
      ]}
    />
  );
}
