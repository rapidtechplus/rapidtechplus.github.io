import type { Metadata } from "next";
import {
  PageHero,
  SectionHead,
  ArrowLink,
  TimelineStep,
  CtaBanner,
} from "@/components/sections/pieces";
import { serviceOfferings, services, process } from "@/content/services";
import { JsonLd } from "@/components/seo/json-ld";
import { collectionPageJsonLd, toListItems } from "@/lib/structured-data";
import { HeroIndex } from "@/components/sections/hero-aside";

const description =
  "Custom web applications, SaaS development, UI/UX implementation, frontend and backend engineering, API integration, software modernization, and business automation.";

export const metadata: Metadata = {
  title: "Services",
  description,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={collectionPageJsonLd({
          name: "Services",
          description,
          path: "/services",
          items: toListItems(serviceOfferings),
        })}
      />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        title="Everything you need to build and scale software"
        lead="From first concept to production and beyond, we cover the full software lifecycle with modern engineering and thoughtful design."
        aside={
          <HeroIndex
            title="Jump to a service"
            items={services.map((s) => ({
              label: s.label,
              href: `#${s.slug}`,
            }))}
          />
        }
      />

      <section>
        <div className="container">
          {services.map((s) => (
            <article className="svc-row" key={s.slug} id={s.slug}>
              <h2>{s.label}</h2>
              <div>
                <p>{s.intro}</p>
                {s.technologies?.length ? (
                  <p className="svc-tech">
                    Built with {s.technologies.slice(0, 5).join(", ")}
                  </p>
                ) : null}
              </div>
              <div>
                <ul>
                  {s.capabilities.slice(0, 4).map((c) => (
                    <li key={c.title}>{c.title}</li>
                  ))}
                </ul>
                <ArrowLink href={`/services/${s.slug}`}>
                  {`See ${s.label}`}
                </ArrowLink>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="A clear, collaborative process" />
          <div className="timeline">
            {process.map((p, i) => (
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

      <CtaBanner
        title="Ready to get started?"
        body="Tell us about your project and we'll help you plan the right approach."
      />
    </>
  );
}
