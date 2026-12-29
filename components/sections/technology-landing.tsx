import type { ReactNode } from "react";
import type { Crumb } from "@/components/sections/breadcrumbs";
import type { Feature, Faq } from "@/content/types";
import type { TechProject } from "@/content/technologies";
import {
  PageHero,
  SectionHead,
  IconCard,
  RelatedGrid,
  FaqSection,
  CtaBanner,
  CtaActions,
  MetricStat,
} from "@/components/sections/pieces";
import type { RelatedItem } from "@/components/sections/detail-layout";
import {
  SectionNav,
  type SectionLink,
} from "@/components/sections/section-nav";
import { EngagementFacts } from "@/components/sections/hero-aside";

/**
 * Technology landing template. Each `/technologies/[slug]` reads like a
 * dedicated landing page, following the Priority 6 flow:
 * hero ([Tech] Development) → overview → Why [Tech] → Why Rapid Tech Plus →
 * Projects → FAQs → related technologies → CTA. Every optional section hides
 * gracefully when its data is absent. A sticky section nav lists the sections
 * that render; `assistant` is an optional slot for the guided assistant.
 */
export function TechnologyLanding({
  crumbs,
  title,
  lead,
  overview,
  overviewTitle,
  label,
  reasons,
  whyUs,
  projects,
  faqs,
  related,
  cta,
  assistant,
}: {
  crumbs: Crumb[];
  title: string;
  lead?: ReactNode;
  overview?: ReactNode;
  overviewTitle: string;
  label: string;
  reasons: Feature[];
  whyUs: Feature[];
  projects?: TechProject[];
  faqs?: Faq[];
  related?: RelatedItem[];
  cta: { title: string; body: string };
  assistant?: ReactNode;
}) {
  const sections: SectionLink[] = [
    ...(overview ? [{ id: "overview", label: "Overview" }] : []),
    ...(reasons.length ? [{ id: "why-tech", label: `Why ${label}` }] : []),
    ...(whyUs.length ? [{ id: "why-us", label: "Why us" }] : []),
    ...(projects?.length ? [{ id: "projects", label: "Projects" }] : []),
    ...(faqs?.length ? [{ id: "faq", label: "FAQ" }] : []),
  ];

  return (
    <>
      <PageHero
        crumbs={crumbs}
        title={title}
        lead={lead}
        actions={<CtaActions />}
        aside={<EngagementFacts />}
      />

      <SectionNav sections={sections} />

      {/* Overview */}
      {overview ? (
        <section id="overview">
          <div className="container">
            <SectionHead title={overviewTitle}>{overview}</SectionHead>
          </div>
        </section>
      ) : null}

      {/* Why [Tech] */}
      {reasons.length > 0 ? (
        <section id="why-tech">
          <div className="container">
            <SectionHead title={`Why build with ${label}`}>
              What makes {label} the right foundation for the product
              you&rsquo;re building.
            </SectionHead>
            <div className="grid-3 grid">
              {reasons.map((r) => (
                <IconCard
                  key={r.title}
                  icon={r.icon}
                  title={r.title}
                  body={r.body}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Why Rapid Tech Plus */}
      {whyUs.length > 0 ? (
        <section id="why-us">
          <div className="container">
            <SectionHead title="Why Rapid Tech Plus">
              Senior engineering, delivered the way your team already works.
            </SectionHead>
            <div className="grid-3 grid">
              {whyUs.map((w) => (
                <IconCard
                  key={w.title}
                  icon={w.icon}
                  title={w.title}
                  body={w.body}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Projects */}
      {projects && projects.length > 0 ? (
        <section id="projects">
          <div className="container">
            <SectionHead title={`${label} in action`}>
              Representative builds that show what {label} delivers in
              production.
            </SectionHead>
            <div className="grid-3 grid">
              {projects.map((p) => (
                <div className="card case-card" key={p.title}>
                  <p className="case-cat">{p.kind}</p>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                  <div className="case-metrics">
                    {p.metrics.map((m) => (
                      <MetricStat
                        key={m.label}
                        value={m.value}
                        label={m.label}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* FAQs */}
      {faqs && faqs.length > 0 ? (
        <FaqSection title="Frequently asked questions" items={faqs} />
      ) : null}

      {/* Related technologies */}
      {related && related.length > 0 ? (
        <RelatedGrid title="Explore more technologies" items={related} />
      ) : null}

      <CtaBanner title={cta.title} body={cta.body} />
      {assistant}
    </>
  );
}
