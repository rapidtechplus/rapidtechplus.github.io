import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import {
  PageHero,
  SectionHead,
  IconCard,
  CtaBanner,
} from "@/components/sections/pieces";
import { site, careerBenefits, careerRoles } from "@/content/site";
import { JsonLd } from "@/components/seo/json-ld";
import { webPageJsonLd } from "@/lib/structured-data";

const description =
  "Join Rapid Tech Plus — a remote-first software studio building AI-native products. Explore open roles in engineering and design, and how to apply.";

export const metadata: Metadata = {
  title: "Careers",
  description,
  alternates: { canonical: "/careers" },
};

const careersEmail = site.contact.hrEmail;

export default function CareersPage() {
  return (
    <>
      {/* Deliberately not JobPosting: the listed roles are representative, not
          live vacancies, and marking them up as real openings would be false. */}
      <JsonLd
        data={webPageJsonLd({ name: "Careers", description, path: "/careers" })}
      />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Careers" }]}
        title="Build things that actually ship"
        lead="We're a small, senior, remote-first team building modern, AI-native software. If you care about craft and outcomes, you'll fit right in."
      />

      <section>
        <div className="container">
          <SectionHead title="What working here is like" />
          <div className="grid-2 grid">
            {careerBenefits.map((b) => (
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

      <section>
        <div className="container">
          <SectionHead title="Where we're hiring">
            Don&apos;t see a perfect match? We&apos;re always glad to hear from
            exceptional people — introduce yourself below.
          </SectionHead>
          <div className="grid-2 grid">
            {careerRoles.map((role) => (
              <div className="panel" key={role.title}>
                <h3>{role.title}</h3>
                <p className="role-meta">
                  {role.dept}, {role.mode.toLowerCase()},{" "}
                  {role.type.toLowerCase()}
                </p>
                <p style={{ marginTop: 8 }}>{role.body}</p>
                <div style={{ marginTop: 20 }}>
                  <ButtonLink
                    href={`mailto:${careersEmail}?subject=${encodeURIComponent(
                      `Application: ${role.title}`,
                    )}`}
                    variant="ghost"
                  >
                    Apply for this role
                  </ButtonLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="Introduce yourself">
            Send us a short note about what you do and a link to your work or
            GitHub. We read every message and reply to strong fits.
          </SectionHead>
          <ButtonLink
            href={`mailto:${careersEmail}?subject=${encodeURIComponent(
              "Introduction — Careers",
            )}`}
          >
            Email {careersEmail}
          </ButtonLink>
        </div>
      </section>

      <CtaBanner
        title="Not the right time?"
        body="Follow along or reach out about your project — we're always happy to connect."
      />
    </>
  );
}
