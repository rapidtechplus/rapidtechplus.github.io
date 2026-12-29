import type { Metadata } from "next";
import { PageHero, CtaBanner } from "@/components/sections/pieces";
import { solutionMenuColumns, solutions } from "@/content/solutions";
import { JsonLd } from "@/components/seo/json-ld";
import { collectionPageJsonLd, toListItems } from "@/lib/structured-data";
import { HeroIndex } from "@/components/sections/hero-aside";
import { Directory } from "@/components/sections/directory";
import { slugify } from "@/lib/utils";

const description =
  "AI agents, workflow and business automation, cloud solutions, data integrations, and managed delivery — outcome-focused solutions from Rapid Tech Plus.";

export const metadata: Metadata = {
  title: "Solutions",
  description,
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          name: "Solutions",
          description,
          path: "/solutions",
          items: toListItems(solutions),
        })}
      />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Solutions" }]}
        title="AI-powered solutions that do the work"
        lead="Beyond building software, we solve business problems — pairing senior engineering with AI and automation to remove manual work and unlock new capabilities."
        aside={
          <HeroIndex
            title="Solutions by goal"
            items={solutionMenuColumns.map((c) => ({
              label: c.title,
              href: `#${slugify(c.title)}`,
            }))}
          />
        }
      />

      <section>
        <div className="container">
          <Directory groups={solutionMenuColumns} />
        </div>
      </section>

      <CtaBanner
        title="Have a process worth automating?"
        body="Tell us where your team loses time. We'll design a solution that gives it back."
      />
    </>
  );
}
