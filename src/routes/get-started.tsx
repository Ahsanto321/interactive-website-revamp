import { createFileRoute } from "@tanstack/react-router";

import { AuthCard, AuthSwitch, notLiveToast } from "@/components/agent/auth-card";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/get-started")({
  head: () => ({
    meta: pageMeta(
      "Get Started — Pupil Agent",
      "Request early access to Pupil Agent, the AI companion that thinks, assists, automates and executes.",
    ),
  }),
  component: GetStartedPage,
});

function GetStartedPage() {
  return (
    <AuthCard
      title="Get started with Pupil"
      subtitle="Early access is coming soon. This preview does not save your details."
      submitLabel="Request early access"
      fields={[
        { id: "name", label: "Name", type: "text", placeholder: "Ada Lovelace", autoComplete: "name" },
        { id: "email", label: "Work email", type: "email", placeholder: "you@company.com", autoComplete: "email" },
      ]}
      onSubmitted={() => notLiveToast("Early access is almost here")}
      footer={<AuthSwitch text="Already have an account?" to="/sign-in" label="Sign in" />}
    />
  );
}
