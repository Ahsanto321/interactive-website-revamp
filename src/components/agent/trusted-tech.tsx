import {
  CalendarClock,
  Chrome,
  CodeXml,
  Database,
  Figma,
  FileText,
  Github,
  Kanban,
  Mail,
  Sheet,
  Slack,
  SquareTerminal,
} from "lucide-react";

import { Reveal } from "./motion";

const items = [
  { icon: Mail, label: "Email" },
  { icon: CalendarClock, label: "Calendar" },
  { icon: Slack, label: "Messaging" },
  { icon: FileText, label: "Docs" },
  { icon: Sheet, label: "Spreadsheets" },
  { icon: Github, label: "Code hosting" },
  { icon: Kanban, label: "Project boards" },
  { icon: Database, label: "Databases" },
  { icon: Chrome, label: "Browser" },
  { icon: Figma, label: "Design" },
  { icon: SquareTerminal, label: "Terminal" },
  { icon: CodeXml, label: "APIs" },
];

export function TrustedTech() {
  return (
    <section aria-labelledby="stack-title" className="relative border-y border-hairline py-12">
      <Reveal>
        <p id="stack-title" className="eyebrow mb-8 px-5 text-center text-muted-foreground/70">
          Built to work across the tools you already use
        </p>
      </Reveal>
      <div className="group relative overflow-hidden mask-fade-x">
        <ul className="flex w-max animate-marquee gap-3 group-hover:[animation-play-state:paused]">
          {[...items, ...items].map(({ icon: Icon, label }, i) => (
            <li
              key={i}
              aria-hidden={i >= items.length}
              className="flex items-center gap-2.5 rounded-full border border-hairline px-5 py-2.5 text-muted-foreground/70 transition-all duration-300 hover:border-border hover:text-foreground"
            >
              <Icon className="size-4" />
              <span className="whitespace-nowrap text-sm">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
