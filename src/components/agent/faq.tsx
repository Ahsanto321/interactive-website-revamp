import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Reveal } from "./motion";
import { Section, SectionHeading } from "./section-heading";

export const faqs = [
  {
    q: "What is Pupil Agent?",
    a: "Pupil Agent is an AI companion that goes beyond answering questions. You describe what you want done, and Pupil reasons through it, plans the steps, and helps carry them out.",
  },
  {
    q: "How does Pupil work?",
    a: "You give an instruction in plain language. Pupil breaks it into a plan, shows you its thinking, works through each step, and hands back the result for you to review.",
  },
  {
    q: "Is Pupil free?",
    a: "There will be a free plan for getting started, with paid plans for heavier everyday use and for teams. Plans shown on this site are a preview and may change before launch.",
  },
  {
    q: "Can Pupil automate tasks?",
    a: "Yes — automation is a core part of Pupil. It's designed to take on repetitive digital work like organizing notes, drafting updates, and following up, while you stay in control of what it does.",
  },
  {
    q: "Is my data secure?",
    a: "Privacy is built into how we're designing Pupil: your data is used to help with your tasks, not sold. Full details will be published in our Privacy Policy before launch.",
  },
  {
    q: "How can I get started?",
    a: "Click Get Started to request early access. You can also try the interactive preview on this page to see how a conversation with Pupil flows.",
  },
];

export function FAQ() {
  return (
    <Section id="faq">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading
          align="left"
          eyebrow="FAQ"
          title="Questions, Answered."
          description="Everything you need to know about Pupil Agent before you begin."
        />
        <Reveal delay={0.1}>
          <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-hairline">
                <AccordionTrigger className="py-6 text-left font-display text-base font-medium hover:no-underline sm:text-lg [&[data-state=open]]:text-foreground">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="pb-6 text-[0.95rem] leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </Section>
  );
}
