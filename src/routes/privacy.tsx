import { createFileRoute } from "@tanstack/react-router";

import { ProsePage } from "@/components/agent/prose-page";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: pageMeta("Privacy Policy — Pupil Agent", "How Pupil Agent approaches privacy and your data."),
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <ProsePage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="This is a pre-launch summary of how we intend to handle your information. A complete policy will be published before Pupil Agent becomes generally available."
      sections={[
        {
          id: "collect",
          title: "What we collect",
          body: (
            <p>
              Information you choose to give us, such as your name and email when you request access,
              and the content you share with Pupil while using it.
            </p>
          ),
        },
        {
          id: "use",
          title: "How we use it",
          body: (
            <p>
              To provide and improve Pupil Agent, to respond to you, and to keep the service secure.
              We do not sell your personal information.
            </p>
          ),
        },
        {
          id: "control",
          title: "Your choices",
          body: (
            <p>
              You will be able to review, export and delete your data, and decide which tools Pupil
              may access.
            </p>
          ),
        },
      ]}
    />
  );
}
