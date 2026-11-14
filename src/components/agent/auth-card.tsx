import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogoMark } from "./logo";
import { Reveal } from "./motion";

type Field = { id: string; label: string; type: string; placeholder: string; autoComplete: string };

export function AuthCard({
  title,
  subtitle,
  fields,
  submitLabel,
  footer,
  onSubmitted,
}: {
  title: string;
  subtitle: string;
  fields: Field[];
  submitLabel: string;
  footer: ReactNode;
  onSubmitted: () => void;
}) {
  const [pending, setPending] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      e.currentTarget.reportValidity();
      return;
    }
    setPending(true);
    setTimeout(() => {
      setPending(false);
      onSubmitted();
    }, 700);
  }

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center px-5 pb-16 pt-32">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid mask-radial opacity-50" />
        <div className="absolute left-1/2 top-1/4 size-[520px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px] animate-aurora" />
      </div>
      <Reveal className="w-full max-w-md">
        <div className="glass rounded-3xl p-8 shadow-card sm:p-10">
          <LogoMark className="size-10" />
          <h1 className="mt-6 font-display text-3xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          <form onSubmit={onSubmit} noValidate className="mt-8 space-y-5">
            {fields.map((f) => (
              <div key={f.id} className="space-y-2">
                <Label htmlFor={f.id}>{f.label}</Label>
                <Input
                  id={f.id}
                  name={f.id}
                  type={f.type}
                  required
                  placeholder={f.placeholder}
                  autoComplete={f.autoComplete}
                  minLength={f.type === "password" ? 8 : undefined}
                  className="h-11 rounded-xl border-input bg-background/60"
                />
              </div>
            ))}
            <Button type="submit" variant="glow" size="lg" className="h-11 w-full" disabled={pending}>
              {pending ? "One moment…" : submitLabel} {!pending && <ArrowRight />}
            </Button>
          </form>
          <div className="mt-6 text-center text-sm text-muted-foreground">{footer}</div>
        </div>
      </Reveal>
    </section>
  );
}

export function AuthSwitch({ text, to, label }: { text: string; to: "/sign-in" | "/get-started"; label: string }) {
  return (
    <>
      {text}{" "}
      <Link to={to} className="font-medium text-foreground underline-offset-4 hover:underline">
        {label}
      </Link>
    </>
  );
}

export function notLiveToast(title: string) {
  toast(title, {
    description: "Pupil accounts are opening soon. This form isn't connected yet, so nothing was saved.",
  });
}
