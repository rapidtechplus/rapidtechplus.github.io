import type { ReactNode } from "react";
import { gridClass } from "@/lib/utils";
import type { Crumb } from "@/components/sections/breadcrumbs";
import type { Feature, Faq } from "@/content/types";
import { caseStudyHref, type CaseStudy } from "@/content/case-studies";
import {
  PageHero,
  SectionHead,
  IconCard,
  RelatedGrid,
  FaqSection,
  FeatureList,
  CaseCard,
  CtaBanner,
  CtaActions,
  Tag,
} from "@/components/sections/pieces";
import type { RelatedItem } from "@/components/sections/detail-layout";
import { ProcessScroll } from "@/components/sections/process-scroll";
import {
  SectionNav,
  type SectionLink,
} from "@/components/sections/section-nav";
import { EngagementFacts } from "@/components/sections/hero-aside";

type ProcessStep = { icon: string; title: string; body: string };

/**
 * Rich service landing template. Each service `/services/[slug]` reads like a
 * dedicated landing page: hero → overview → business problems → technologies →
 * development process → benefits → industries → case studies → FAQs → CTA.
 * Every section hides gracefully when its data is absent, so the same template
 * serves both fully-authored and lightly-authored records. A sticky section
 * nav lists only the sections that render; `assistant` is an optional slot
 * for the page's guided assistant.
 */
export function ServiceLanding({
  crumbs,
  title,
  lead,
  overview,
  overviewTitle,
  capabilities,
  problems,
  technologies,
  process,
  benefits,
  industries,
  caseStudies,
  faqs,
  related,
  relatedTitle,
  cta,
  assistant,
}: {
  crumbs: Crumb[];
  title: string;
  lead?: ReactNode;
  overview?: ReactNode;
  overviewTitle: string;
  capabilities: Feature[];
  problems?: Feature[];
  technologies?: string[];
  process: readonly ProcessStep[];
  benefits?: Feature[];
  industries?: RelatedItem[];
  caseStudies?: CaseStudy[];
  faqs?: Faq[];
  related?: RelatedItem[];
  relatedTitle?: string;
  cta: { title: string; body: string };
  assistant?: ReactNode;
}) {
  const sections: SectionLink[] = [
    { id: "overview", label: "Overview" },
    ...(problems?.length ? [{ id: "problems", label: "Problems" }] : []),
    ...(technologies?.length ? [{ id: "stack", label: "Stack" }] : []),
    { id: "process", label: "Process" },
    ...(benefits?.length ? [{ id: "benefits", label: "Benefits" }] : []),
    ...(caseStudies?.length ? [{ id: "proof", label: "Case studies" }] : []),
    ...(faqs?.length ? [{ id: "faq", label: "FAQ" }] : []),
  ];

  return (
    <>
      <PageHero
        crumbs={crumbs}
        title={title}
        lead={lead}
        actions={<CtaActions />}
        aside={<EngagementFacts tools={technologies} />}
      />

      <SectionNav sections={sections} />

      {/* Overview + what we deliver */}
      <section id="overview">
        <div className="split container">
          <div>
            <h2>{overviewTitle}</h2>
            {overview ? <p>{overview}</p> : null}
          </div>
          <FeatureList items={capabilities} />
        </div>
      </section>

      {/* Business problems solved */}
      {problems && problems.length > 0 ? (
        <section id="problems">
          <div className="container">
            <SectionHead title="Problems we solve">
              Where teams get stuck — and where this service makes the
              difference.
            </SectionHead>
            <div className="grid-3 grid">
              {problems.map((p) => (
                <IconCard
                  key={p.title}
                  icon={p.icon}
                  title={p.title}
                  body={p.body}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Technologies */}
      {technologies && technologies.length > 0 ? (
        <section id="stack">
          <div className="container">
            <SectionHead title="Our toolkit">
              A modern, proven stack chosen to fit the job — not the other way
              round.
            </SectionHead>
            <div className="chips">
              {technologies.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Development process — scroll-told */}
      <section id="process">
        <div className="container">
          <ProcessScroll
            title="Our development process"
            lead="A clear, collaborative path from first conversation to launch and beyond."
            steps={process}
            actions={<CtaActions />}
          />
        </div>
      </section>

      {/* Benefits */}
      {benefits && benefits.length > 0 ? (
        <section id="benefits">
          <div className="container">
            <SectionHead title="What you get out of it">
              The outcomes this service is built to deliver for your business.
            </SectionHead>
            <div className="grid-3 grid">
              {benefits.map((b) => (
                <IconCard
                  key={b.title}
                  icon={b.icon}
                  title={b.title}
                  body={b.body}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Industries */}
      {industries && industries.length > 0 ? (
        <RelatedGrid title="Industries we serve" items={industries} />
      ) : null}

      {/* Case studies */}
      {caseStudies && caseStudies.length > 0 ? (
        <section id="proof">
          <div className="container">
            <SectionHead title="Related case studies">
              Representative engagements that put this work into practice.
            </SectionHead>
            <div className={gridClass(caseStudies.length)}>
              {caseStudies.map((c) => (
                <CaseCard
                  key={c.slug}
                  title={c.title}
                  client={c.client}
                  category={c.category}
                  summary={c.summary}
                  metrics={c.metrics}
                  href={caseStudyHref(c.slug)}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* FAQs */}
      {faqs && faqs.length > 0 ? (
        <FaqSection title="Frequently asked questions" items={faqs} />
      ) : null}

      {/* Related services */}
      {related && related.length > 0 ? (
        <RelatedGrid title={relatedTitle ?? "More services"} items={related} />
      ) : null}

      <CtaBanner title={cta.title} body={cta.body} />
      {assistant}
    </>
  );
}
