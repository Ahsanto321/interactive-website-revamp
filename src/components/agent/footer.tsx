import { Link } from "@tanstack/react-router";
import { Github, Linkedin, MessageCircle, Twitter } from "lucide-react";

import { Logo } from "./logo";

const columns = [
  {
    title: "Product",
    links: [
      { to: "/features", label: "Features" },
      { to: "/how-it-works", label: "How It Works" },
      { to: "/pricing", label: "Pricing" },
      { to: "/get-started", label: "Get Started" },
    ],
  },
  {
    title: "Resources",
    links: [
      { to: "/docs", label: "Documentation" },
      { to: "/how-it-works", label: "Live demo" },
      { to: "/pricing", label: "FAQ" },
      { to: "/sign-in", label: "Sign In" },
    ],
  },
  {
    title: "Legal",
    links: [
      { to: "/privacy", label: "Privacy Policy" },
      { to: "/terms", label: "Terms of Service" },
    ],
  },
] as const;

const socials = [
  { href: "https://x.com", label: "Pupil Agent on X", icon: Twitter },
  { href: "https://github.com", label: "Pupil Agent on GitHub", icon: Github },
  { href: "https://www.linkedin.com", label: "Pupil Agent on LinkedIn", icon: Linkedin },
  { href: "https://discord.com", label: "Pupil Agent community on Discord", icon: MessageCircle },
];

export function Footer() {
  return (
    <footer className="relative border-t border-hairline px-5 pb-10 pt-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="flex flex-col gap-5">
            <Logo />
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              An intelligent AI companion designed to think, assist, automate and execute — so your
              ideas turn into actions.
            </p>
            <div className="flex gap-2">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex size-9 items-center justify-center rounded-full border border-hairline text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-border hover:text-foreground"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="eyebrow mb-4 text-muted-foreground/70">{col.title}</h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      to={l.to}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-20 select-none overflow-hidden" aria-hidden>
          <p className="text-center font-display text-[18vw] font-semibold leading-none tracking-[-0.06em] text-gradient opacity-[0.08] md:text-[12rem]">
            PUPIL
          </p>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-hairline pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Pupil Agent. All rights reserved.</p>
          <p className="font-mono">Designed to think beyond limits.</p>
        </div>
      </div>
    </footer>
  );
}
