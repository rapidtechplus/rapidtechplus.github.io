import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { Ico } from "@/components/icon";
import { ButtonLink } from "@/components/ui/button";
import { Breadcrumbs, type Crumb } from "@/components/sections/breadcrumbs";
import { CONTACT_HREF, CTA_LABEL, HIRE_HREF } from "@/config/site";
import { site } from "@/content/site";
import type { Feature } from "@/content/types";
import { cn, gridClass } from "@/lib/utils";

/**
 * Section head: heading on the left, lead beside it. With `action` (an inline
 * link such as "All services") the lead moves under the heading and the action
 * aligns with the heading's baseline.
 */
export function SectionHead({
  title,
  children,
  action,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className={cn("section-head", action && "has-action")}>
      <h2>{title}</h2>
      {children ? <p>{children}</p> : null}
      {action ? <div className="section-head-action">{action}</div> : null}
    </div>
  );
}

/** Inline text link that leads to a fuller page ("All services"). */
export function ArrowLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="link-arrow">
      {children}
      <ArrowUpRight className="arrow" size={18} aria-hidden />
    </Link>
  );
}

/**
 * Inner-page hero: breadcrumb trail, h1, optional lead and actions. `aside`
 * fills the right column with something to use — an index of the page
 * (`HeroIndex`) or the key facts (`HeroFacts`), see `hero-aside.tsx`. Without
 * it the lead takes that column instead.
 */
export function PageHero({
  crumbs,
  title,
  lead,
  actions,
  aside,
}: {
  crumbs: Crumb[];
  title: string;
  lead?: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  const copy = (
    <>
      {lead ? <p className="page-hero-lead">{lead}</p> : null}
      {actions ? <div className="page-hero-actions">{actions}</div> : null}
    </>
  );
  return (
    <section className="page-hero">
      <div className="container">
        <Breadcrumbs items={crumbs} />
        <div className={cn("page-hero-grid", (aside || lead) && "is-split")}>
          <div>
            <h1>{title}</h1>
            {aside ? copy : null}
          </div>
          {aside ?? <div className="page-hero-copy">{copy}</div>}
        </div>
      </div>
    </section>
  );
}

/**
 * Icon + title + body cell. When `href` is supplied the whole cell becomes the
 * link, marked by a rising arrow.
 */
export function IconCard({
  icon,
  title,
  body,
  href,
}: {
  icon: string;
  title: string;
  body: string;
  href?: string;
}) {
  const inner = (
    <>
      <span className="ico">
        <Ico name={icon} />
      </span>
      <h3>{title}</h3>
      <p>{body}</p>
    </>
  );

  if (href) {
    return (
      <div className="card card-link">
        <Link href={href} className="card-link-a">
          {inner}
          <ArrowUpRight className="card-go" aria-hidden />
        </Link>
      </div>
    );
  }

  return <div className="card">{inner}</div>;
}

/**
 * A grid of cross-linked cells ("related services", "related industries", …).
 * Each item links to its own detail page.
 */
export function RelatedGrid({
  title,
  items,
}: {
  title: string;
  items: { icon: string; title: string; body: string; href: string }[];
}) {
  if (items.length === 0) return null;
  return (
    <section>
      <div className="container">
        <SectionHead title={title} />
        <div className={gridClass(items.length)}>
          {items.map((it) => (
            <IconCard
              key={it.href}
              icon={it.icon}
              title={it.title}
              body={it.body}
              href={it.href}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Hairline-separated rows of icon + title + body, beside overview copy. */
export function FeatureList({ items }: { items: readonly Feature[] }) {
  return (
    <ul className="features">
      {items.map((f) => (
        <li className="feature" key={f.title}>
          <Ico name={f.icon} />
          <div>
            <h3>{f.title}</h3>
            <p>{f.body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** A single "value + label" metric stat (e.g. case-study outcomes). */
export function MetricStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="case-metric">
      <span className="case-metric-value">{value}</span>
      <span className="case-metric-label">{label}</span>
    </div>
  );
}

/**
 * A case-study cell — category, title, client, summary, and the outcome
 * metrics. Shared by the `/case-studies` hub, the service/AI landing sections,
 * and the related grid on a study's own page. Supplying `href` makes the whole
 * cell a link to the study's detail page.
 */
export function CaseCard({
  title,
  client,
  category,
  summary,
  metrics,
  href,
}: {
  title: string;
  client: string;
  category: string;
  summary: string;
  metrics: readonly { value: string; label: string }[];
  href?: string;
}) {
  const inner = (
    <>
      <p className="case-cat">{category}</p>
      <h3>{title}</h3>
      <p className="case-client">{client}</p>
      <p>{summary}</p>
      <div className="case-metrics">
        {metrics.map((m) => (
          <MetricStat key={m.label} value={m.value} label={m.label} />
        ))}
      </div>
    </>
  );

  if (href) {
    return (
      <div className="card case-card card-link">
        <Link href={href} className="card-link-a">
          {inner}
          <ArrowUpRight className="card-go" aria-hidden />
        </Link>
      </div>
    );
  }

  return <div className="card case-card">{inner}</div>;
}

/** A plain label (technology names). */
export function Tag({ children }: { children: ReactNode }) {
  return <span className="chip">{children}</span>;
}

/**
 * FAQ section: heading and a contact card stay in view on the left while the
 * questions run on the right. Native details/summary, so it needs no JS.
 */
export function FaqSection({
  title,
  items,
  id = "faq",
}: {
  title: string;
  items: readonly { q: string; a: string }[];
  id?: string;
}) {
  return (
    <section id={id}>
      <div className="faq-layout container">
        <div className="faq-side">
          <h2>{title}</h2>
          <div className="faq-ask">
            <p>
              Something else on your mind? Ask us directly. We reply within one
              business day.
            </p>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phone}</a>
          </div>
        </div>
        <div className="faq-list">
          {items.map((f) => (
            <div className="faq-item" key={f.q}>
              <details>
                <summary>
                  {f.q}
                  <ChevronDown aria-hidden />
                </summary>
                <div className="faq-body">{f.a}</div>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** One numbered step of the `.timeline` strip. */
export function TimelineStep({
  n,
  title,
  body,
}: {
  n: number | string;
  title: string;
  body: string;
}) {
  return (
    <div className="step">
      <div className="n">{n}</div>
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}

/**
 * The paired actions used across the site: start a project, or look at the
 * people. `secondary` swaps the second action where that is not the useful
 * next step.
 */
export function CtaActions({
  secondary = { label: "Hire an engineer", href: HIRE_HREF },
}: {
  secondary?: { label: string; href: string };
}) {
  return (
    <div className="cta-actions">
      <ButtonLink href={CONTACT_HREF}>{CTA_LABEL}</ButtonLink>
      <ButtonLink href={secondary.href} variant="ghost">
        {secondary.label}
      </ButtonLink>
    </div>
  );
}

/** Closing call to action: a full-width navy band that runs into the footer. */
export function CtaBanner({ title, body }: { title: string; body: string }) {
  return (
    <section className="cta-band surface-dark surface-navy">
      <div className="cta-band-inner container">
        <h2>{title}</h2>
        <div>
          <p>{body}</p>
          <CtaActions
            secondary={{ label: "Email us", href: `mailto:${site.email}` }}
          />
        </div>
      </div>
    </section>
  );
}
