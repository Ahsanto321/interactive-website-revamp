import { motion } from "motion/react";
import { ArrowRight, CalendarClock, Check, FileText, Globe, Mail, Sheet, Slack } from "lucide-react";

import { Reveal } from "./motion";
import { Section, SectionHeading } from "./section-heading";

const manual = [
  { icon: Mail, label: "Dig through email for the brief", rot: -3 },
  { icon: Globe, label: "Open twelve tabs of research", rot: 2 },
  { icon: Sheet, label: "Copy numbers into a spreadsheet", rot: -1.5 },
  { icon: FileText, label: "Rewrite it all into a doc", rot: 3 },
  { icon: Slack, label: "Chase people for updates", rot: -2.5 },
  { icon: CalendarClock, label: "Find a time to review", rot: 1.5 },
];

const agent = ["Gathered the brief", "Researched and summarized", "Drafted the report", "Scheduled the review"];

export function WhyPupil() {
  return (
    <Section id="why">
      <SectionHeading
        eyebrow="Why Pupil"
        title="Stop Switching Between Tools. Start Getting Things Done."
        description="The same goal, two very different afternoons."
      />

      <div className="mt-16 grid items-stretch gap-5 lg:grid-cols-[1fr_auto_1fr]">
        {/* The old way */}
        <Reveal className="h-full">
          <div className="relative h-full overflow-hidden rounded-3xl border border-hairline bg-surface/50 p-7 sm:p-9">
            <p className="eyebrow text-muted-foreground/70">The manual way</p>
            <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-muted-foreground">
              Six apps. Endless context switching.
            </h3>
            <ul className="mt-8 flex flex-wrap gap-2.5">
              {manual.map(({ icon: Icon, label, rot }, i) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, y: 12, rotate: 0 }}
                  whileInView={{ opacity: 1, y: 0, rotate: rot }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, type: "spring", stiffness: 120 }}
                  className="flex items-center gap-2 rounded-xl border border-dashed border-border bg-background/50 px-3 py-2 text-sm text-muted-foreground"
                >
                  <Icon className="size-3.5 shrink-0" />
                  {label}
                </motion.li>
              ))}
            </ul>
            <p className="mt-8 border-t border-hairline pt-5 text-sm text-muted-foreground/80">
              You become the glue between every tool — and the work waits on you.
            </p>
          </div>
        </Reveal>

        {/* Divider */}
        <div className="flex items-center justify-center" aria-hidden>
          <motion.span
            initial={{ scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="flex size-12 items-center justify-center rounded-full bg-gradient-brand shadow-glow-lg"
          >
            <ArrowRight className="size-5 rotate-90 text-primary-foreground lg:rotate-0" />
          </motion.span>
        </div>

        {/* With Pupil */}
        <Reveal delay={0.15} className="h-full">
          <div className="hairline-top relative h-full overflow-hidden rounded-3xl border border-primary/30 bg-surface p-7 shadow-glow sm:p-9">
            <div aria-hidden className="absolute -right-24 -top-24 size-72 rounded-full bg-primary/25 blur-3xl" />
            <p className="eyebrow relative text-primary-glow">With Pupil Agent</p>
            <h3 className="relative mt-3 font-display text-2xl font-semibold tracking-tight">
              One instruction. One finished result.
            </h3>
            <div className="relative mt-8 rounded-2xl border border-hairline bg-background/60 p-4 font-mono text-xs text-foreground">
              <span className="text-primary-glow">›</span> Prepare the quarterly report and book a review
            </div>
            <ul className="relative mt-4 space-y-2.5">
              {agent.map((a, i) => (
                <motion.li
                  key={a}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.18 }}
                  className="flex items-center gap-3 text-sm"
                >
                  <span className="flex size-5 items-center justify-center rounded-full bg-success/20">
                    <Check className="size-3 text-success" />
                  </span>
                  {a}
                </motion.li>
              ))}
            </ul>
            <p className="relative mt-8 border-t border-hairline pt-5 text-sm text-muted-foreground">
              You stay in charge of the decisions. Pupil handles the busywork in between.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
