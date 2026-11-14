import { WHY_PUPIL } from "@/lib/site-data";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function WhyPupil() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Why Pupil?"
          title={
            <>
              Built on your terms, <span className="text-gradient">not ours.</span>
            </>
          }
          description="Pupil is designed around ownership — of your data, your models and your workflow."
        />
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {WHY_PUPIL.map((w, i) => (
            <Reveal key={w.title} delay={(i % 3) * 0.08} className="group bg-background p-8 transition-colors hover:bg-surface">
              <w.icon className="size-6 text-primary transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-110" />
              <h3 className="mt-5 text-lg font-semibold">{w.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{w.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
