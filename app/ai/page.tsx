import type { Metadata } from "next";
import {
  PageHero,
  SectionHead,
  IconCard,
  FaqSection,
  FeatureList,
  CtaActions,
  CtaBanner,
  TimelineStep,
} from "@/components/sections/pieces";
import { aiOfferings, aiProcess, aiChain } from "@/content/ai";
import { SITE_URL } from "@/config/site";
import { JsonLd } from "@/components/seo/json-ld";
import {
  ORGANIZATION_ID,
  collectionPageJsonLd,
  faqPageJsonLd,
  toListItems,
} from "@/lib/structured-data";
import { HeroIndex } from "@/components/sections/hero-aside";

export const metadata: Metadata = {
  title: "AI Agents, RAG & Automation",
  description:
    "Production AI that does real work — AI agents, LLM integration, RAG, MCP servers, automation, enterprise AI, and AI consulting, built with guardrails and evaluation from day one.",
  alternates: { canonical: "/ai" },
  openGraph: {
    title: "AI Agents, RAG & Automation — Rapid Tech Plus",
    description:
      "Agents, LLMs, RAG, MCP servers, automation, and enterprise AI — production-grade, secure, and evaluated.",
    url: "/ai",
  },
};

/** What sets our AI work apart — the hub's "overview" panel. */
const differentiators = [
  {
    icon: "shield-check",
    title: "Built for production, not demos",
    body: "Guardrails, evaluation, and observability from day one — so AI ships and keeps working.",
  },
  {
    icon: "search-check",
    title: "Grounded and accountable",
    body: "Answers and actions grounded in your own data and tools, citable and audited.",
  },
  {
    icon: "layers",
    title: "Your data stays yours",
    body: "Private, enterprise endpoints — your data is never used to train third-party models.",
  },
];

/** Hub-level FAQs spanning the whole AI capability. */
const aiHubFaqs = [
  {
    q: "Where should we start with AI?",
    a: "Most engagements start with a short discovery to find the highest-value, most feasible use case — often an agent, a RAG assistant, or an automation. Our AI Consulting can produce a prioritised roadmap first if you'd like a wider view before building.",
  },
  {
    q: "How do you keep AI accurate and safe?",
    a: "We ground responses in your own data with retrieval, add evaluation suites that measure accuracy against real examples, and put guardrails, permissions, and monitoring around what the system can do.",
  },
  {
    q: "Will our data be used to train external models?",
    a: "No. We architect around enterprise model endpoints and your own infrastructure, so your data stays private and is never used to train third-party models.",
  },
  {
    q: "Can you add AI to our existing product?",
    a: "Yes — most of our AI work wires into systems you already run through your APIs and data, often over the Model Context Protocol, rather than replacing what you have.",
  },
];

export default function AiHubPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Artificial Intelligence",
    description:
      "Production AI — agents, LLM integration, RAG, MCP servers, automation, enterprise AI, and AI consulting.",
    serviceType: "Artificial Intelligence",
    url: `${SITE_URL}/ai`,
    provider: { "@id": ORGANIZATION_ID },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <JsonLd
        data={collectionPageJsonLd({
          name: "Artificial Intelligence",
          description:
            "Production AI — agents, LLM integration, RAG, MCP servers, automation, enterprise AI, and AI consulting.",
          path: "/ai",
          items: toListItems(aiOfferings),
        })}
      />
      {/* The hub renders these answers, so they are eligible for FAQ markup. */}
      <JsonLd data={faqPageJsonLd(aiHubFaqs)} />

      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Artificial Intelligence" },
        ]}
        title="Production AI that does real work"
        lead="Agents, LLM features, retrieval, and automation — engineered with the guardrails, evaluation, and observability production demands. This is our biggest differentiator, and we build it end to end."
        actions={<CtaActions />}
        aside={
          <HeroIndex
            title="A common path, start anywhere"
            ordered
            items={aiChain}
          />
        }
      />

      {/* Overview + what makes it different */}
      <section>
        <div className="split container">
          <div>
            <h2>AI, built to be trusted in production</h2>
            <p>
              Plenty of teams can produce an AI demo. We build AI that survives
              real users: autonomous agents that use your tools, retrieval
              grounded in your own data, and automation that removes real work —
              all with the security, evaluation, and observability that keep it
              trustworthy once your business depends on it.
            </p>
            <p>
              Explore each capability below, or start with a consulting
              conversation and we&apos;ll help you find the highest-value place
              to begin.
            </p>
          </div>
          <FeatureList items={differentiators} />
        </div>
      </section>

      {/* Capabilities grid — the funnel, each linking to its deep page */}
      <section>
        <div className="container">
          <SectionHead title="Our AI capabilities">
            A connected set of capabilities — from first integration to
            enterprise rollout. Each is a full engagement in its own right.
          </SectionHead>
          <div className="grid-3 grid">
            {aiOfferings.map((c) => (
              <IconCard
                key={c.href}
                icon={c.icon}
                title={c.title}
                body={c.body}
                href={c.href}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How we build AI */}
      <section>
        <div className="container">
          <SectionHead title="How we build AI">
            A clear path from first conversation to a system that&apos;s safe to
            run in production.
          </SectionHead>
          <div className="timeline timeline-5">
            {aiProcess.map((p, i) => (
              <TimelineStep
                key={p.title}
                n={i + 1}
                title={p.title}
                body={p.body}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FaqSection title="Frequently asked questions" items={aiHubFaqs} />

      <CtaBanner
        title="Ready to put AI to work?"
        body="Tell us what you're trying to achieve and we'll help you find the highest-value, production-ready place to start."
      />
    </>
  );
}
