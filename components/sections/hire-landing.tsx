import type { ReactNode } from "react";
import type { Crumb } from "@/components/sections/breadcrumbs";
import type { Feature, Faq } from "@/content/types";
import {
  PageHero,
  SectionHead,
  IconCard,
  RelatedGrid,
  FaqSection,
  CtaBanner,
  CtaActions,
  Tag,
} from "@/components/sections/pieces";
import type { RelatedItem } from "@/components/sections/detail-layout";
import { ProcessScroll } from "@/components/sections/process-scroll";
import {
  SectionNav,
  type SectionLink,
} from "@/components/sections/section-nav";
import { EngagementFacts } from "@/components/sections/hero-aside";
import { EngagementModels } from "@/components/sections/engagement-models";

type ProcessStep = { icon: string; title: string; body: string };

/**
 * Rich Hire Expert landing template. Each role `/hire/[slug]` reads like a
 * dedicated hire-a-specialist landing page, following the high-converting flow:
 * hero → why Rapid Tech Plus → developer skills → hiring models → technology
 * stack → development process → FAQs → related roles → contact CTA. Every
 * optional section hides gracefully when its data is absent. A sticky section
 * nav lists the sections that render; `assistant` is an optional slot for the
 * page's guided assistant.
 */
export function HireLanding({
  crumbs,
  title,
  lead,
  overview,
  overviewTitle,
  reasons,
  skills,
  skillsTitle,
  technologies,
  process,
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
  overviewTitle: string;
  reasons: Feature[];
  skills: Feature[];
  skillsTitle: string;
  technologies?: string[];
  process: readonly ProcessStep[];
  faqs?: Faq[];
  related?: RelatedItem[];
  relatedTitle?: string;
  cta: { title: string; body: string };
  assistant?: ReactNode;
}) {
  const sections: SectionLink[] = [
    ...(overview ? [{ id: "overview", label: "Overview" }] : []),
    ...(reasons.length ? [{ id: "why-us", label: "Why us" }] : []),
    ...(skills.length ? [{ id: "skills", label: "Skills" }] : []),
    { id: "models", label: "Hiring models" },
    ...(technologies?.length ? [{ id: "stack", label: "Stack" }] : []),
    { id: "process", label: "Process" },
    ...(faqs?.length ? [{ id: "faq", label: "FAQ" }] : []),
  ];

  return (
    <>
      <PageHero
        crumbs={crumbs}
        title={title}
        lead={lead}
        actions={<CtaActions />}
        aside={<EngagementFacts tools={technologies} />}
      />

      <SectionNav sections={sections} />

      {/* Overview */}
      {overview ? (
        <section id="overview">
          <div className="container">
            <SectionHead title={overviewTitle}>{overview}</SectionHead>
          </div>
        </section>
      ) : null}

      {/* Why Rapid Tech Plus */}
      {reasons.length > 0 ? (
        <section id="why-us">
          <div className="container">
            <SectionHead title="Why hire through Rapid Tech Plus">
              Senior specialists, matched fast, working the way your team
              already does.
            </SectionHead>
            <div className="grid-3 grid">
              {reasons.map((r) => (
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
      ) : null}

      {/* Developer skills */}
      {skills.length > 0 ? (
        <section id="skills">
          <div className="container">
            <SectionHead title={skillsTitle}>
              The core strengths this specialist brings to your team from day
              one.
            </SectionHead>
            <div className="grid-3 grid">
              {skills.map((s) => (
                <IconCard
                  key={s.title}
                  icon={s.icon}
                  title={s.title}
                  body={s.body}
                />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Hiring models */}

      <section id="models">
        <div className="container">
          <SectionHead title="Ways to hire">
            Choose the engagement that fits how you want to work — switch as
            your needs change.
          </SectionHead>
          <EngagementModels />
        </div>
      </section>

      {/* Technology stack */}
      {technologies && technologies.length > 0 ? (
        <section id="stack">
          <div className="container">
            <SectionHead title="Tools they work with">
              A modern, proven stack — matched to your project, not forced onto
              it.
            </SectionHead>
            <div className="chips">
              {technologies.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Hiring process — scroll-told */}
      <section id="process">
        <div className="container">
          <ProcessScroll
            title="From first call to shipping"
            lead="A clear, low-friction path from telling us your needs to a specialist delivering in your team."
            steps={process}
            actions={<CtaActions />}
          />
        </div>
      </section>

      {/* FAQs */}
      {faqs && faqs.length > 0 ? (
        <FaqSection title="Frequently asked questions" items={faqs} />
      ) : null}

      {/* Related roles */}
      {related && related.length > 0 ? (
        <RelatedGrid title={relatedTitle ?? "More roles"} items={related} />
      ) : null}

      <CtaBanner title={cta.title} body={cta.body} />
      {assistant}
    </>
  );
}
