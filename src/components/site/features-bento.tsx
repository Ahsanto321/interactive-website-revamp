import { FEATURES } from "@/lib/site-data";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import { SpotlightCard } from "./spotlight-card";
import { FeatureVisual } from "./feature-visuals";

const SPAN = {
  wide: "md:col-span-2",
  tall: "md:row-span-2",
  normal: "",
  full: "md:col-span-2 lg:col-span-3",
} as const;

export function FeaturesBento({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="features" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {showHeading && (
          <SectionHeading
            eyebrow="Features"
            title={
              <>
                Everything you need, <span className="text-gradient">nothing you don't.</span>
              </>
            }
            description="Chat, code, automate and run models locally — all from one beautifully crafted workspace."
          />
        )}

        <div className="mt-16 grid grid-flow-dense auto-rows-[minmax(240px,auto)] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 0.08} className={cn(SPAN[f.span], "h-full")}>
              <SpotlightCard className="flex h-full flex-col justify-between gap-8 p-6 md:p-7">
                <div className="relative z-10 flex flex-col gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-xl border border-border-strong bg-secondary text-primary transition-all duration-300 group-hover:shadow-glow">
                    <f.icon className="size-5" />
                  </span>
                  <h3 className="text-xl font-semibold">{f.title}</h3>
                  <p className="max-w-md text-sm text-muted-foreground">{f.description}</p>
                </div>
                <div className="relative z-10">
                  <FeatureVisual visual={f.visual} />
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
