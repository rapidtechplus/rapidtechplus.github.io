import type { Metadata } from "next";
import { PageHero, CaseCard, CtaBanner } from "@/components/sections/pieces";
import {
  caseStudies,
  caseStudyCards,
  caseStudyHref,
} from "@/content/case-studies";
import { JsonLd } from "@/components/seo/json-ld";
import { collectionPageJsonLd, toListItems } from "@/lib/structured-data";

const description =
  "Representative engagements from Rapid Tech Plus — FinTech, healthcare, retail, SaaS, and automation projects with measurable outcomes.";

export const metadata: Metadata = {
  title: "Case Studies",
  description,
  alternates: { canonical: "/case-studies" },
};

export default function CaseStudiesPage() {
  return (
    <>
      {/* Phase G gave every study its own route, so the ItemList withheld in
          Phase L is now real: each entry resolves to a page a crawler can
          follow. Derived from the same array as the grid, so it cannot drift. */}
      <JsonLd
        data={collectionPageJsonLd({
          name: "Case Studies",
          description,
          path: "/case-studies",
          items: toListItems(caseStudyCards),
        })}
      />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Case Studies" }]}
        title="The kind of work we take on"
        lead="Representative engagements: the problem, what we would build, and the result it aims for. We will publish named client studies once each client has approved theirs."
      />

      <section>
        <div className="container">
          <h2 className="sr-only">All engagements</h2>
          <div className="grid-3 grid">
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

      <CtaBanner
        title="Working on something similar?"
        body="Tell us what you're building and we'll suggest how to approach it."
      />
    </>
  );
}
