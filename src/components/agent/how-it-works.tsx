import { motion, useScroll, useSpring } from "motion/react";
import { BrainCircuit, Check, MessageSquare, Play } from "lucide-react";
import { useRef, type ComponentType, type ReactNode } from "react";

import { Reveal } from "./motion";
import { Section, SectionHeading } from "./section-heading";
import { SpotlightCard } from "./spotlight-card";

const steps: {
  n: string;
  title: string;
  body: string;
  icon: ComponentType<{ className?: string | undefined }>;
  visual: ReactNode;
}[] = [
  {
    n: "01",
    title: "Give an Instruction",
    body: "Tell Pupil what you want to accomplish.",
    icon: MessageSquare,
    visual: (
      <div className="flex items-center gap-2 rounded-xl border border-hairline bg-background/60 px-3 py-2.5 font-mono text-xs text-foreground">
        <span className="text-primary-glow">›</span>
        Plan our Q3 offsite
        <span className="h-3.5 w-px bg-foreground animate-blink" />
      </div>
    ),
  },
  {
    n: "02",
    title: "Let Pupil Think",
    body: "Pupil analyzes your request and plans the workflow.",
    icon: BrainCircuit,
    visual: (
      <div className="space-y-1.5 font-mono text-[0.7rem] text-muted-foreground">
        {["Find dates that work", "Shortlist three venues", "Draft the agenda"].map((t, i) => (
          <motion.div
            key={t}
            initial={{ opacity: 0, x: -6 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.2 }}
            className="flex items-center gap-2"
          >
            <span className="text-primary-glow">{i + 1}.</span> {t}
          </motion.div>
        ))}
      </div>
    ),
  },
  {
    n: "03",
    title: "Watch It Execute",
    body: "Pupil works through the task and delivers results.",
    icon: Play,
    visual: (
      <div className="flex items-center gap-3 rounded-xl border border-success/30 bg-success/10 px-3 py-2.5 text-xs text-foreground">
        <span className="flex size-5 items-center justify-center rounded-full bg-success/25">
          <Check className="size-3 text-success" />
        </span>
        Offsite plan ready for review
      </div>
    ),
  },
];

export function HowItWorks({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <Section id="how-it-works">
      <SectionHeading
        as={headingAs}
        eyebrow="How it works"
        title="From Thought to Execution."
        description="Three steps between an idea in your head and a finished result on your screen."
      />

      <div ref={ref} className="relative mt-20">
        {/* Desktop connector */}
        <div aria-hidden className="absolute left-[16.6%] right-[16.6%] top-7 hidden h-px bg-hairline md:block">
          <motion.div
            className="h-full origin-left bg-gradient-brand shadow-glow"
            style={{ scaleX: progress }}
          />
        </div>
        {/* Mobile connector */}
        <div aria-hidden className="absolute bottom-10 left-7 top-7 w-px bg-hairline md:hidden">
          <motion.div
            className="h-full w-full origin-top bg-gradient-brand"
            style={{ scaleY: progress }}
          />
        </div>

        <ol className="grid gap-10 md:grid-cols-3 md:gap-6">
          {steps.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.n} className="relative pl-20 md:pl-0">
                <Reveal delay={i * 0.12}>
                  <div className="absolute left-0 top-0 md:relative md:mx-auto md:mb-8 md:w-fit">
                    <span className="relative flex size-14 items-center justify-center rounded-2xl border border-hairline bg-surface-raised shadow-card">
                      <span className="absolute inset-0 rounded-2xl bg-primary/10" />
                      <Icon className="relative size-5 text-primary-glow" />
                    </span>
                  </div>
                  <SpotlightCard className="p-6">
                    <span className="font-mono text-xs text-primary-glow">{s.n}</span>
                    <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                    <div className="mt-6">{s.visual}</div>
                  </SpotlightCard>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
