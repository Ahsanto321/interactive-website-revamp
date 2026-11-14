import {
  Blocks,
  Bot,
  Boxes,
  Code2,
  Cpu,
  Eye,
  Github,
  KeyRound,
  Layers,
  LayoutDashboard,
  Lock,
  MessageSquare,
  Palette,
  Plug,
  Server,
  Settings2,
  Sparkles,
  Terminal,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/features", label: "Features" },
  { to: "/models", label: "Models" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/pricing", label: "Pricing" },
  { to: "/integrations", label: "Integrations" },
  { to: "/docs", label: "Docs" },
] as const;

export type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
  /** bento span on large screens */
  span: "wide" | "tall" | "normal" | "full";
  visual?: "chat" | "code" | "models" | "local" | "themes" | "tools" | "workspace" | "api";
};

export const FEATURES: Feature[] = [
  {
    icon: MessageSquare,
    title: "AI Chat",
    description: "Natural conversations with intelligent AI models — with memory, context and markdown.",
    span: "wide",
    visual: "chat",
  },
  {
    icon: Code2,
    title: "AI Coding Agent",
    description: "Write, debug and manage code. Pupil reads your repo and ships real diffs.",
    span: "tall",
    visual: "code",
  },
  {
    icon: Layers,
    title: "Model Management",
    description: "Manage multiple AI providers and models from one place.",
    span: "normal",
    visual: "models",
  },
  {
    icon: Plug,
    title: "FreeLLMAPI Integration",
    description: "Connect to compatible API providers with a single key.",
    span: "normal",
    visual: "api",
  },
  {
    icon: Cpu,
    title: "Local AI",
    description: "Run models on your own machine with Ollama. Nothing leaves your device.",
    span: "normal",
    visual: "local",
  },
  {
    icon: Palette,
    title: "Custom Themes",
    description: "Personalize the entire experience — accents, density, fonts.",
    span: "normal",
    visual: "themes",
  },
  {
    icon: Wrench,
    title: "Agent Tools",
    description: "Shell, browser, file system and search tools for autonomous workflows.",
    span: "normal",
    visual: "tools",
  },
  {
    icon: LayoutDashboard,
    title: "Developer Workspace",
    description: "Chat, code, terminal and agents in one unified environment.",
    span: "full",
    visual: "workspace",
  },
];

export type ModelStatus = "connected" | "local" | "available" | "configure";

export type ModelProvider = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  status: ModelStatus;
  latency?: string;
  context: string;
  tags: string[];
};

export const MODELS: ModelProvider[] = [
  {
    id: "pupiill",
    name: "Pupiill",
    tagline: "Flagship reasoning",
    description: "Pupil's flagship model for deep reasoning, long-form writing and complex agent plans.",
    icon: Eye,
    status: "connected",
    latency: "38ms",
    context: "256K context",
    tags: ["Reasoning", "Agents", "Vision"],
  },
  {
    id: "pupil-nova",
    name: "Pupil Nova",
    tagline: "Fast & efficient",
    description: "A lightweight, lightning-fast model tuned for chat, autocomplete and quick edits.",
    icon: Sparkles,
    status: "connected",
    latency: "12ms",
    context: "128K context",
    tags: ["Speed", "Chat", "Code"],
  },
  {
    id: "ollama",
    name: "Ollama",
    tagline: "Local runtime",
    description: "Run Llama, Mistral, Qwen and more directly on your machine — fully offline.",
    icon: Server,
    status: "local",
    latency: "on-device",
    context: "Model-dependent",
    tags: ["Offline", "Private", "Open weights"],
  },
  {
    id: "freellmapi",
    name: "FreeLLMAPI",
    tagline: "Provider gateway",
    description: "Access a wide range of compatible hosted models through one FreeLLMAPI key.",
    icon: Zap,
    status: "available",
    context: "Up to 1M context",
    tags: ["Gateway", "Multi-model"],
  },
  {
    id: "custom",
    name: "Custom Provider",
    tagline: "OpenAI-compatible",
    description: "Bring any OpenAI-compatible endpoint — self-hosted, enterprise or experimental.",
    icon: KeyRound,
    status: "configure",
    context: "Any",
    tags: ["Base URL", "API key", "Self-hosted"],
  },
];

export const STATUS_LABEL: Record<ModelStatus, string> = {
  connected: "Connected",
  local: "Running locally",
  available: "Available",
  configure: "Configure",
};

export const WHY_PUPIL = [
  {
    icon: Lock,
    title: "Privacy-focused",
    description: "Keys stay on your device. Local models never phone home.",
  },
  {
    icon: Boxes,
    title: "Flexible model selection",
    description: "Switch models mid-conversation. Pick the right brain for every task.",
  },
  {
    icon: Cpu,
    title: "Local and cloud AI",
    description: "Blend on-device Ollama models with hosted providers seamlessly.",
  },
  {
    icon: Terminal,
    title: "Developer-first",
    description: "Keyboard-driven, scriptable, and built around real codebases.",
  },
  {
    icon: Settings2,
    title: "Customizable",
    description: "Themes, prompts, tools and shortcuts — tune every detail.",
  },
  {
    icon: Blocks,
    title: "Open architecture",
    description: "Plug in providers and tools through open, documented interfaces.",
  },
];

export type Integration = {
  name: string;
  category: "Models" | "Developer" | "Tools";
  description: string;
  icon: LucideIcon;
};

export const INTEGRATIONS: Integration[] = [
  { name: "Ollama", category: "Models", description: "Run open-weight models locally with zero config.", icon: Server },
  { name: "FreeLLMAPI", category: "Models", description: "One key, many compatible hosted models.", icon: Zap },
  { name: "OpenAI-compatible", category: "Models", description: "Any endpoint that speaks the OpenAI API format.", icon: KeyRound },
  { name: "Pupil Cloud", category: "Models", description: "Pupiill and Pupil Nova, hosted by Pupil AI.", icon: Eye },
  { name: "GitHub", category: "Developer", description: "Read repos, open branches and draft pull requests.", icon: Github },
  { name: "Terminal", category: "Developer", description: "Let agents run commands in a sandboxed shell.", icon: Terminal },
  { name: "File system", category: "Developer", description: "Scoped read/write access to your project folders.", icon: Boxes },
  { name: "Web browser", category: "Tools", description: "Agents can browse, read and summarise pages.", icon: Bot },
  { name: "Custom tools", category: "Tools", description: "Register your own tools with a simple JSON schema.", icon: Wrench },
];
