import type { Metadata } from "next";
import Link from "next/link";
import {
  PageHero,
  SectionHead,
  IconCard,
  CtaBanner,
  FeatureList,
} from "@/components/sections/pieces";
import {
  aboutValues,
  aboutGlance,
  companyTimeline,
  engineeringPrinciples,
  qualityStandards,
  site,
} from "@/content/site";
import { JsonLd } from "@/components/seo/json-ld";
import { webPageJsonLd } from "@/lib/structured-data";
import { HeroFacts } from "@/components/sections/hero-aside";
import { EngagementModels } from "@/components/sections/engagement-models";

const description =
  "Rapid Tech Plus is a modern software studio building web platforms, SaaS products, and digital systems for growing businesses.";

export const metadata: Metadata = {
  title: "About",
  description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "AboutPage",
          name: "About",
          description,
          path: "/about",
        })}
      />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        title="Building software with craft and clarity"
        lead="Rapid Tech Plus is a software studio helping growing businesses design, build, and scale modern digital products."
        aside={
          <HeroFacts
            facts={[
              { label: "Studio", value: site.contact.address },
              { label: "Working hours", value: site.hours },
              {
                label: "Email",
                value: <a href={`mailto:${site.email}`}>{site.email}</a>,
              },
            ]}
          />
        }
      />

      <section>
        <div className="split container">
          <div>
            <h2>A modern studio, built on engineering discipline</h2>
            <p>
              Rapid Tech Plus was founded on a simple belief: great software
              comes from combining strong engineering with genuine care for the
              people who use it. We work as an extension of your team — scoping
              problems carefully, building thoughtfully, and shipping reliably.
            </p>
            <p>
              Whether you&apos;re launching a new product or modernizing an
              existing platform, we bring the technical depth and the practical
              judgment to get it done right.
            </p>
          </div>

          <FeatureList items={aboutGlance} />
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="From first commit to AI-native engineering">
            An honest look at where we&apos;ve come from and where we&apos;re
            headed — milestones, not marketing.
          </SectionHead>
          <div className="milestones">
            {companyTimeline.map((m) => (
              <div className="milestone" key={m.title}>
                <span className="milestone-year">{m.year}</span>
                <div className="milestone-body">
                  <h3>{m.title}</h3>
                  <p>{m.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="Our values" />
          <div className="grid-3 grid">
            {aboutValues.map((v) => (
              <IconCard
                key={v.title}
                icon={v.icon}
                title={v.title}
                body={v.body}
              />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="Engineering principles">
            The technical standards behind every project — the same whether we
            ship a landing page or a platform.
          </SectionHead>
          <div className="grid-2 grid">
            {engineeringPrinciples.map((p) => (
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

      <section>
        <div className="container">
          <SectionHead title="What we hold ourselves to">
            Commitments we apply on every engagement. We don&apos;t claim
            certifications we haven&apos;t earned — these are practices,
            verified in our workflow.
          </SectionHead>
          <div className="grid-2 grid">
            {qualityStandards.map((q) => (
              <IconCard
                key={q.title}
                icon={q.icon}
                title={q.title}
                body={q.body}
              />
            ))}
          </div>
          <p className="about-links">
            See our <Link href="/our-process">development process</Link> for how
            these standards play out stage by stage, or our{" "}
            <Link href="/open-source">open-source work</Link> and{" "}
            <a
              href="https://github.com/rapidtechplus"
              target="_blank"
              rel="noreferrer"
            >
              GitHub organization
            </a>
            .
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="Client engagement models">
            Flexible ways to bring us in — from extending your team to owning a
            defined outcome end to end.
          </SectionHead>
          <EngagementModels />
        </div>
      </section>

      <CtaBanner
        title="Let's build something great together"
        body="We'd love to hear about your project and explore how we can help."
      />
    </>
  );
}
