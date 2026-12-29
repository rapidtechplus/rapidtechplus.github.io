import type { Metadata } from "next";
import {
  PageHero,
  SectionHead,
  IconCard,
  FaqSection,
  CtaBanner,
} from "@/components/sections/pieces";
import {
  tailoredProcess,
  processPrinciples,
  processFaqs,
} from "@/content/site";
import { JsonLd } from "@/components/seo/json-ld";
import { faqPageJsonLd, webPageJsonLd } from "@/lib/structured-data";
import { HeroIndex } from "@/components/sections/hero-aside";
import { ProcessScroll } from "@/components/sections/process-scroll";
import { WorkSplit } from "@/components/sections/work-split";

const description =
  "How Rapid Tech Plus works — a transparent, iterative five-stage process from discovery and design through agile development, QA, launch, and ongoing support.";

export const metadata: Metadata = {
  title: "Our Process",
  description,
  alternates: { canonical: "/our-process" },
};

export default function OurProcessPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: "Our Process",
          description,
          path: "/our-process",
        })}
      />
      <JsonLd data={faqPageJsonLd(processFaqs)} />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Process" }]}
        title="From idea to launch, without surprises"
        lead="We work in clear, reviewable stages so you can see progress, steer early, and trust what ships."
        aside={
          <HeroIndex
            title="The five stages"
            ordered
            items={tailoredProcess.map((s, i) => ({
              label: s.title,
              href: `#stage-${i + 1}`,
            }))}
          />
        }
      />

      <section>
        <div className="container">
          <ProcessScroll
            title="Five stages, one accountable partner"
            lead="A tailored engagement, not a template. Each stage builds on the last, and each one ends with something you can review."
            steps={tailoredProcess}
          />
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="Who does what">
            AI speeds up the drafting. Our engineers and your team make the
            decisions.
          </SectionHead>
          <WorkSplit />
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="Principles behind every engagement" />
          <div className="grid-2 grid">
            {processPrinciples.map((p) => (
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

      <FaqSection title="Working with us" items={processFaqs} />

      <CtaBanner
        title="Ready to get started?"
        body="Tell us what you're building and we'll help you scope it and recommend the right approach."
      />
    </>
  );
}
