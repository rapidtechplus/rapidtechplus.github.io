/**
 * Homepage content. Services and roles are referenced by slug and resolved
 * from their collections, so labels and links cannot drift.
 */
import { getHireRole } from "@/content/hire";
import { getService } from "@/content/services";

export const homeHero = {
  title: "Tell us what you need built",
  lead: "Senior engineers plan it, build it and support it. AI speeds up the work, and a person checks every change. Start with a few sentences.",
} as const;

type BriefType = {
  id: string;
  label: string;
  icon: string;
  heading: string;
  example: string;
  services: string[];
  roles: string[];
  steps: string[];
};

const briefTypes: BriefType[] = [
  {
    id: "web-app",
    label: "Web app",
    icon: "app-window",
    heading: "How a web app usually starts",
    example:
      "a portal where our clients track orders, download invoices and message the team.",
    services: ["web-development", "ui-ux-design", "cloud-devops"],
    roles: ["react-developers", "nodejs-developers", "product-designers"],
    steps: [
      "List who uses it and what each of them needs to get done",
      "Prototype the two or three screens that matter most",
      "Release a first version to a small group of users",
    ],
  },
  {
    id: "saas",
    label: "SaaS product",
    icon: "layout-dashboard",
    heading: "How a SaaS product usually starts",
    example:
      "a scheduling tool for clinics, sold by subscription, with an account for each location.",
    services: ["saas-development", "ui-ux-design", "cloud-devops"],
    roles: ["nextjs-developers", "nodejs-developers", "product-designers"],
    steps: [
      "Agree on the smallest version someone would pay for",
      "Design accounts, permissions and billing before features",
      "Open it to a first group of customers and learn from them",
    ],
  },
  {
    id: "mobile",
    label: "Mobile app",
    icon: "smartphone",
    heading: "How a mobile app usually starts",
    example:
      "an app for our field technicians that works offline and syncs when they are back in range.",
    services: ["mobile-development", "ui-ux-design", "qa-testing"],
    roles: ["react-native-developers", "flutter-developers", "automation-qa"],
    steps: [
      "Choose native or cross-platform, based on what the app must do",
      "Try the main flow on real devices early",
      "Run a beta before submitting to the stores",
    ],
  },
  {
    id: "ai-agent",
    label: "AI agent",
    icon: "bot",
    heading: "How an AI agent usually starts",
    example:
      "an assistant that reads support emails, finds the order and drafts a reply for our team.",
    services: ["ai-development", "custom-software-development", "cloud-devops"],
    roles: ["ai-agent-engineers", "llm-rag-engineers", "python-developers"],
    steps: [
      "Pick one task and define what a correct result looks like",
      "Connect only the tools and data that task needs",
      "Test against real examples before it acts on its own",
    ],
  },
  {
    id: "internal-tool",
    label: "Internal tool",
    icon: "workflow",
    heading: "How an internal tool usually starts",
    example:
      "one place to approve purchases, replacing a spreadsheet and a long email thread.",
    services: [
      "custom-software-development",
      "web-development",
      "ai-development",
    ],
    roles: ["react-developers", "nodejs-developers", "automation-qa"],
    steps: [
      "Walk through how the work is done today, step by step",
      "Automate the slowest step first",
      "Run it beside the old way until the team trusts it",
    ],
  },
  {
    id: "online-store",
    label: "Online store",
    icon: "shopping-cart",
    heading: "How an online store usually starts",
    example:
      "a shop for handmade ceramics with made-to-order items and shipping to three countries.",
    services: ["web-development", "ui-ux-design", "qa-testing"],
    roles: ["nextjs-developers", "laravel-developers", "product-designers"],
    steps: [
      "Settle catalogue, payment, tax and shipping rules",
      "Design the path from product page to paid order",
      "Test checkout end to end before opening it to customers",
    ],
  },
  {
    id: "existing-system",
    label: "Existing system",
    icon: "refresh-cw",
    heading: "How modernising a system usually starts",
    example:
      "a ten-year-old order system that still works, but nobody dares to change.",
    services: ["custom-software-development", "cloud-devops", "qa-testing"],
    roles: ["dotnet-developers", "cloud-engineers", "automation-qa"],
    steps: [
      "Review the code, the data and the risks",
      "Add tests around everything that must not break",
      "Replace it piece by piece while it keeps running",
    ],
  },
];

type OutlineLink = { label: string; href: string };

/** What the hero renders for a brief type, with slugs resolved to links. */
export type BriefOutline = Omit<BriefType, "services" | "roles"> & {
  services: OutlineLink[];
  roles: OutlineLink[];
};

export const briefOutlines: BriefOutline[] = briefTypes.map((t) => ({
  ...t,
  services: t.services.flatMap((slug) => {
    const s = getService(slug);
    return s ? [{ label: s.label, href: `/services/${slug}` }] : [];
  }),
  roles: t.roles.flatMap((slug) => {
    const r = getHireRole(slug);
    return r ? [{ label: r.label, href: `/hire/${slug}` }] : [];
  }),
}));

/** Who does what on a project. Also shown on /our-process. */
export const workSplit: {
  title: string;
  body: string;
  items: string[];
  lead?: boolean;
}[] = [
  {
    title: "AI drafts",
    body: "The repetitive, time-consuming groundwork.",
    items: [
      "Scaffolding and boilerplate code",
      "First versions of tests",
      "Documentation drafts",
      "Research across code and documents",
    ],
  },
  {
    title: "Our engineers decide",
    body: "Everything that needs judgment and accountability.",
    items: [
      "Architecture and technical choices",
      "Review of every change, whoever wrote it",
      "Security, accessibility and performance",
      "What is ready to release",
    ],
    lead: true,
  },
  {
    title: "You steer",
    body: "The calls only you can make.",
    items: [
      "Priorities and scope",
      "Trade-offs between time and budget",
      "Access to your systems and data",
      "When it goes live",
    ],
  },
];
