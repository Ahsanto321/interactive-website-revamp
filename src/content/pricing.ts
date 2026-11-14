// Placeholder plans — edit prices and lists here; the pricing cards read from this file.

export type Plan = {
  id: "free" | "pro" | "enterprise";
  name: string;
  price: string;
  cadence?: string;
  tagline: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
};

export const plans: Plan[] = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    cadence: "/ month",
    tagline: "For trying Pupil on personal tasks.",
    features: ["Chat with Pupil Agent", "Starter workflow templates", "Community support"],
    cta: "Start for free",
  },
  {
    id: "pro",
    name: "Pro",
    price: "$24",
    cadence: "/ month",
    tagline: "For individuals who want Pupil working every day.",
    features: [
      "Everything in Free",
      "Longer, multi-step task runs",
      "Tool connections",
      "Early access to new capabilities",
      "Priority email support",
    ],
    cta: "Get Pro",
    highlighted: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    tagline: "For teams that need control and scale.",
    features: [
      "Everything in Pro",
      "Shared team workspace",
      "Admin and access controls",
      "Security review support",
      "Dedicated onboarding",
    ],
    cta: "Talk to us",
  },
];
