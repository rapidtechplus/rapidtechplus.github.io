import type { Metadata } from "next";
import { PageHero, SectionHead, CtaBanner } from "@/components/sections/pieces";
import { hireGroups } from "@/content/hire";
import { JsonLd } from "@/components/seo/json-ld";
import { collectionPageJsonLd } from "@/lib/structured-data";
import { HeroIndex } from "@/components/sections/hero-aside";
import { Directory } from "@/components/sections/directory";
import { EngagementModels } from "@/components/sections/engagement-models";
import { slugify } from "@/lib/utils";

const description =
  "Hire senior, vetted developers and engineers — React, Next.js, Node.js, AI engineers, mobile, DevOps, UI/UX, and QA — through staff augmentation, dedicated teams, or managed delivery.";

export const metadata: Metadata = {
  title: "Hire Expert Developers & Engineers",
  description,
  alternates: { canonical: "/hire" },
};

const groups = hireGroups.map((g) => ({
  title: g.category,
  links: g.roles.map((r) => ({
    label: r.label,
    href: `/hire/${r.slug}`,
    desc: r.summary,
  })),
}));

export default function HirePage() {
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          name: "Hire Expert Developers & Engineers",
          description,
          path: "/hire",
          items: hireGroups.flatMap((g) =>
            g.roles.map((r) => ({
              name: r.label,
              description: r.summary,
              path: `/hire/${r.slug}`,
            })),
          ),
        })}
      />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Hire Expert" }]}
        title="Hire expert developers and engineers"
        lead="Add senior, vetted specialists to your team — or hand us the whole build. Choose the roles you need across engineering, AI, design, and QA, and the engagement model that fits."
        aside={
          <HeroIndex
            title="Find a role"
            items={groups.map((g) => ({
              label: g.title,
              href: `#${slugify(g.title)}`,
            }))}
          />
        }
      />

      <section>
        <div className="container">
          <Directory groups={groups} />
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="Flexible engagement models">
            Bring in individual specialists or a full team — scale up or down as
            your roadmap changes.
          </SectionHead>
          <EngagementModels />
        </div>
      </section>

      <CtaBanner
        title="Ready to build your team?"
        body="Tell us the roles you need and how you'd like to work — we'll help you assemble the right team fast."
      />
    </>
  );
}
