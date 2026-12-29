import type { Crumb } from "@/components/sections/breadcrumbs";
import {
  CASE_STUDY_DISCLOSURE,
  caseStudyHref,
  type CaseStudy,
  type CaseStudyChapter,
} from "@/content/case-studies";
import { gridClass } from "@/lib/utils";
import {
  PageHero,
  SectionHead,
  IconCard,
  RelatedGrid,
  FaqSection,
  CaseCard,
  CtaBanner,
  CtaActions,
  MetricStat,
  Tag,
} from "@/components/sections/pieces";
import type { RelatedItem } from "@/components/sections/detail-layout";
import { HeroPanel } from "@/components/sections/hero-aside";

/**
 * One narrative chapter: title and prose side by side, then the supporting
 * points as a joined grid.
 */
function Chapter({
  title,
  chapter,
}: {
  title: string;
  chapter: CaseStudyChapter;
}) {
  return (
    <section>
      <div className="container">
        <div className="split chapter-intro">
          <h2>{title}</h2>
          <p>{chapter.body}</p>
        </div>
        <div className="grid-3 grid">
          {chapter.points.map((p) => (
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
  );
}

/**
 * Case-study detail template. Reads as a narrative: hero with outcome metrics →
 * challenge → approach → outcome → technologies → the services and industries
 * the engagement drew on → related studies → CTA. Optional sections hide when
 * their data is absent, so a lightly-authored record still renders cleanly.
 *
 * The disclosure strip is not optional: these studies are representative, and
 * the page says so where a reader will actually see it.
 */
export function CaseStudyLanding({
  study,
  crumbs,
  services,
  industries,
  related,
}: {
  study: CaseStudy;
  crumbs: Crumb[];
  services: RelatedItem[];
  industries: RelatedItem[];
  related: CaseStudy[];
}) {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        title={study.title}
        lead={study.intro}
        actions={<CtaActions />}
        aside={
          <HeroPanel title={study.client}>
            <div className="case-metrics">
              {study.metrics.map((m) => (
                <MetricStat key={m.label} value={m.value} label={m.label} />
              ))}
            </div>
            <p className="case-disclosure">{CASE_STUDY_DISCLOSURE}</p>
          </HeroPanel>
        }
      />

      <Chapter
        title="The problem we were brought in to solve"
        chapter={study.challenge}
      />
      <Chapter title="How we built it" chapter={study.approach} />
      <Chapter title="What shipping it changed" chapter={study.outcome} />

      {study.technologies && study.technologies.length > 0 ? (
        <section>
          <div className="container">
            <SectionHead title="What we built it with">
              The stack chosen for this engagement — picked to fit the job.
            </SectionHead>
            <div className="chips">
              {study.technologies.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {services.length > 0 ? (
        <RelatedGrid
          title="Services this engagement drew on"
          items={services}
        />
      ) : null}

      {industries.length > 0 ? (
        <RelatedGrid title="Where this work applies" items={industries} />
      ) : null}

      {study.faqs && study.faqs.length > 0 ? (
        <FaqSection title="Frequently asked questions" items={study.faqs} />
      ) : null}

      {related.length > 0 ? (
        <section>
          <div className="container">
            <SectionHead title="Related case studies">
              Other engagements that tackle a similar shape of problem.
            </SectionHead>
            <div className={gridClass(related.length)}>
              {related.map((c) => (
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
      ) : null}

      <CtaBanner
        title="Have a problem that looks like this?"
        body={`Tell us what you're building and we'll scope the fastest, most reliable path to shipping it.`}
      />
    </>
  );
}
