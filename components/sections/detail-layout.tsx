import type { ReactNode } from "react";
import type { Crumb } from "@/components/sections/breadcrumbs";
import type { Feature, Faq } from "@/content/types";
import {
  PageHero,
  SectionHead,
  IconCard,
  RelatedGrid,
  FaqSection,
  CtaActions,
  CtaBanner,
  FeatureList,
} from "@/components/sections/pieces";
import { EngagementFacts } from "@/components/sections/hero-aside";

export type RelatedItem = {
  icon: string;
  title: string;
  body: string;
  href: string;
};

/**
 * Reusable detail-page scaffold: hero + breadcrumb, an overview split with a
 * "what's included" panel, a capability card grid, an optional FAQ, a related
 * grid of cross-links, and a closing CTA banner. Shared by every `[slug]`
 * detail template so pages stay declarative and visually consistent.
 * `assistant` is an optional slot for the page's guided assistant.
 */
export function DetailLayout({
  crumbs,
  title,
  lead,
  overview,
  capabilities,
  capabilitiesTitle,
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
  capabilities: Feature[];
  capabilitiesTitle: string;
  faqs?: Faq[];
  related?: RelatedItem[];
  relatedTitle?: string;
  cta: { title: string; body: string };
  assistant?: ReactNode;
}) {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        title={title}
        lead={lead}
        actions={<CtaActions />}
        aside={<EngagementFacts />}
      />

      {overview ? (
        <section>
          <div className="split container">
            <div>
              <h2>{capabilitiesTitle}</h2>
              <p>{overview}</p>
            </div>
            <FeatureList items={capabilities} />
          </div>
        </section>
      ) : (
        <section>
          <div className="container">
            <SectionHead title={capabilitiesTitle} />
            <div className="grid-3 grid">
              {capabilities.map((c) => (
                <IconCard
                  key={c.title}
                  icon={c.icon}
                  title={c.title}
                  body={c.body}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {faqs && faqs.length > 0 ? (
        <FaqSection title="Frequently asked questions" items={faqs} />
      ) : null}

      {related && related.length > 0 ? (
        <RelatedGrid title={relatedTitle ?? "Related"} items={related} />
      ) : null}

      <CtaBanner title={cta.title} body={cta.body} />
      {assistant}
    </>
  );
}
