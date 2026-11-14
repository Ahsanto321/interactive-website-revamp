import { createFileRoute } from "@tanstack/react-router";

import { AuthCard, AuthSwitch, notLiveToast } from "@/components/agent/auth-card";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/sign-in")({
  head: () => ({
    meta: pageMeta("Sign In — Pupil Agent", "Sign in to your Pupil Agent account."),
  }),
  component: SignInPage,
});

function SignInPage() {
  return (
    <AuthCard
      title="Welcome back"
      subtitle="Pupil accounts are coming soon. This form is a preview."
      submitLabel="Sign In"
      fields={[
        { id: "email", label: "Email", type: "email", placeholder: "you@company.com", autoComplete: "email" },
        { id: "password", label: "Password", type: "password", placeholder: "••••••••", autoComplete: "current-password" },
      ]}
      onSubmitted={() => notLiveToast("Sign-in isn't live yet")}
      footer={<AuthSwitch text="New to Pupil?" to="/get-started" label="Get started" />}
    />
  );
}
