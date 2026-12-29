import type { Metadata } from "next";
import { Ico } from "@/components/icon";
import { ButtonLink } from "@/components/ui/button";
import {
  PageHero,
  SectionHead,
  IconCard,
  CtaBanner,
} from "@/components/sections/pieces";
import {
  culturePrinciples,
  cultureRituals,
  engineeringPractices,
  engineeringPrinciples,
  engineeringStandards,
  techGroups,
} from "@/content/site";

export const metadata: Metadata = {
  title: "Engineering & Culture",
  description:
    "How Rapid Tech Plus builds software and how the team behind it works — strict TypeScript, tested and reviewed code, CI/CD, security and accessibility by default, built by a senior, remote-first team.",
  alternates: { canonical: "/engineering" },
};

export default function EngineeringPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Engineering & Culture" },
        ]}
        title="Software built with discipline and care"
        lead="Type-safe, tested, reviewed, and shipped in small increments — by a small, senior, remote-first team that moves fast without cutting corners."
      />

      <section>
        <div className="container">
          <SectionHead title="Practices behind every release" />
          <div className="grid-3 grid">
            {engineeringPractices.map((p) => (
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
          <SectionHead title="Engineering principles" />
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
        <div className="split container">
          <div>
            <h2>What &ldquo;done&rdquo; means here</h2>
            <p>
              Every change clears the same bar before it ships. It&apos;s how we
              keep quality high while still moving fast — the standard
              doesn&apos;t bend under a deadline.
            </p>
            <div style={{ marginTop: 24 }}>
              <ButtonLink href="/our-process">See our process</ButtonLink>
            </div>
          </div>

          <ul className="checklist">
            {engineeringStandards.map((item) => (
              <li key={item}>
                <Ico name="check" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="Tools we build with">
            A modern, proven toolkit chosen for reliability and developer speed
            — not novelty for its own sake.
          </SectionHead>
          <div className="grid-2 grid">
            {techGroups.map((group) => (
              <div className="panel" key={group.title}>
                <h3>{group.title}</h3>
                <div className="chips" style={{ marginTop: 16 }}>
                  {group.items.map((item) => (
                    <span className="chip" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="The principles behind the team">
            The same care we put into the code goes into how the team runs.
          </SectionHead>
          <div className="grid-3 grid">
            {culturePrinciples.map((p) => (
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
          <SectionHead title="Everyday habits that make it real">
            Culture isn&apos;t a poster on a wall — it&apos;s the small rituals
            we repeat every week.
          </SectionHead>
          <div className="grid-2 grid">
            {cultureRituals.map((r) => (
              <IconCard
                key={r.title}
                icon={r.icon}
                title={r.title}
                body={r.body}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Have a project that demands solid engineering?"
        body="Tell us what you're building and we'll bring the technical depth to get it right."
      />
    </>
  );
}
