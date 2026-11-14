// Scripted replies for the on-page demo. Nothing here calls a real AI model.

export type DemoReply = { thinking: string[]; reply: string };

export const examplePrompts = [
  "Plan a product launch for next month",
  "Turn my meeting notes into tasks",
  "Compare three project management tools",
  "Draft a weekly update for my team",
];

const scripted: { match: RegExp; reply: DemoReply }[] = [
  {
    match: /launch/i,
    reply: {
      thinking: ["Understanding the goal", "Mapping a 4-week timeline", "Assigning workstreams"],
      reply:
        "Here's a 4-week launch plan:\n\n1. Week 1 — Lock positioning and the launch date.\n2. Week 2 — Build the landing page and press kit.\n3. Week 3 — Brief partners and schedule announcements.\n4. Week 4 — Launch, monitor feedback, and share a recap.\n\nWant me to turn this into a task board with owners?",
    },
  },
  {
    match: /meeting|notes|tasks/i,
    reply: {
      thinking: ["Reading the notes", "Extracting decisions", "Creating action items"],
      reply:
        "I found 3 action items:\n\n• Finalize the pricing page copy — owner: Sam, due Thursday\n• Share the onboarding survey with beta users — owner: Lee, due Friday\n• Book a design review for the dashboard — owner: you, due Monday\n\nShall I add these to your task list?",
    },
  },
  {
    match: /compare|tools|research/i,
    reply: {
      thinking: ["Defining comparison criteria", "Gathering key differences", "Summarizing trade-offs"],
      reply:
        "I'd compare them on four things: ease of setup, collaboration features, integrations, and price per seat.\n\nThen I'll give you a short recommendation based on your team size. How many people will use it?",
    },
  },
  {
    match: /update|weekly|team/i,
    reply: {
      thinking: ["Collecting this week's progress", "Highlighting wins and blockers", "Writing a concise draft"],
      reply:
        "Draft update:\n\n✓ Shipped: new onboarding flow\n→ In progress: billing page redesign\n! Blocker: waiting on legal review for terms\n\nNext week we focus on launch prep. Want it shorter, or ready to send?",
    },
  },
];

export function getDemoReply(prompt: string): DemoReply {
  const hit = scripted.find((s) => s.match.test(prompt));
  if (hit) return hit.reply;
  const trimmed = prompt.trim().replace(/[.?!]+$/, "");
  return {
    thinking: ["Understanding your request", "Breaking it into steps", "Preparing a plan"],
    reply: `Here's how I'd approach "${trimmed}":\n\n1. Clarify the outcome you want.\n2. Break it into small, checkable steps.\n3. Work through each step and show you the result.\n\nThis is a scripted preview — try one of the example prompts to see a full walkthrough.`,
  };
}
