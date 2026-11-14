import type { ReactNode } from "react";

import { Reveal } from "./motion";
import { Eyebrow } from "./section-heading";

export type ProseSection = { id: string; title: string; body: ReactNode };

/** Long-form page with a sticky in-page table of contents. Used by docs and legal pages. */
export function ProsePage({
  eyebrow,
  title,
  intro,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: ProseSection[];
}) {
  return (
    <div className="relative px-5 pb-24 pt-36 sm:px-8">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-[520px] bg-grid mask-radial opacity-40" />
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 max-w-3xl font-display text-4xl font-semibold tracking-[-0.035em] text-gradient sm:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{intro}</p>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-[220px_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-28">
              <p className="eyebrow mb-4 text-muted-foreground/70">On this page</p>
              <ul className="space-y-1 border-l border-hairline">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted-foreground transition-colors hover:border-primary-glow hover:text-foreground"
                    >
                      {s.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <div className="max-w-3xl space-y-14">
            {sections.map((s) => (
              <Reveal key={s.id}>
                <article id={s.id} className="scroll-mt-28">
                  <h2 className="font-display text-2xl font-semibold tracking-tight">{s.title}</h2>
                  <div className="mt-4 space-y-4 text-[0.97rem] leading-relaxed text-muted-foreground [&_code]:rounded-md [&_code]:bg-secondary [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.85em] [&_code]:text-foreground [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-5 [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
                    {s.body}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
