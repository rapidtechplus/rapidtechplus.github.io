import type { Metadata } from "next";
import {
  PageHero,
  SectionHead,
  IconCard,
  CtaBanner,
} from "@/components/sections/pieces";
import { industries, industrySectors } from "@/content/industries";
import { JsonLd } from "@/components/seo/json-ld";
import { collectionPageJsonLd } from "@/lib/structured-data";

const description =
  "Rapid Tech Plus builds software for startups, SaaS companies, e-commerce, fintech, logistics, and professional services — tailored to each industry's needs.";

export const metadata: Metadata = {
  title: "Industries",
  description,
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      {/* The sector grid, not the audience segments below it — only sectors have pages. */}
      <JsonLd
        data={collectionPageJsonLd({
          name: "Industries",
          description,
          path: "/industries",
          items: industrySectors.map((s) => ({
            name: s.label,
            description: s.summary,
            path: `/industries/${s.slug}`,
          })),
        })}
      />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]}
        title="Software built for the way you work"
        lead="We partner with businesses across industries, adapting our engineering and design to the goals, users, and constraints of each one."
      />

      <section>
        <div className="container">
          <SectionHead title="Industries we build for">
            Deep, sector-specific engineering — each with its own approach to
            workflows, compliance, and integration.
          </SectionHead>
          <div className="grid-3 grid">
            {industrySectors.map((s) => (
              <IconCard
                key={s.slug}
                icon={s.icon}
                title={s.label}
                body={s.summary}
                href={`/industries/${s.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="Teams we partner with">
            Beyond specific sectors, we adapt to the goals and constraints of
            businesses at every stage.
          </SectionHead>
          <div className="grid-3 grid">
            {industries.map((i) => (
              <IconCard
                key={i.title}
                icon={i.icon}
                title={i.title}
                body={i.body}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Don't see your industry?"
        body="We work across sectors. Tell us about your business and the software you need."
      />
    </>
  );
}
