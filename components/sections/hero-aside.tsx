import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { HIRE_HREF } from "@/config/site";
import { engagementModels } from "@/content/hire";
import { site } from "@/content/site";

/** The bordered panel that sits in a `PageHero`'s right column. */
export function HeroPanel({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <aside className="hero-panel">
      {title ? <h2>{title}</h2> : null}
      {children}
    </aside>
  );
}

/**
 * An index of the page (or of its destinations). `ordered` numbers the rows
 * and is only for real sequences, such as the stages of a process.
 */
export function HeroIndex({
  title,
  items,
  ordered = false,
}: {
  title: string;
  items: readonly { label: string; href: string }[];
  ordered?: boolean;
}) {
  const List = ordered ? "ol" : "ul";
  return (
    <HeroPanel title={title}>
      <List className="hero-index">
        {items.map((it, i) => (
          <li key={it.label}>
            <Link href={it.href}>
              {ordered ? (
                <span className="hero-index-n" aria-hidden>
                  {i + 1}
                </span>
              ) : null}
              {it.label}
              <ChevronRight aria-hidden />
            </Link>
          </li>
        ))}
      </List>
    </HeroPanel>
  );
}

/** Label/value facts. Rows without a value are skipped. */
export function HeroFacts({
  title,
  facts,
}: {
  title?: string;
  facts: readonly { label: string; value?: ReactNode }[];
}) {
  return (
    <HeroPanel title={title}>
      <dl className="hero-facts">
        {facts
          .filter((f) => f.value)
          .map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
      </dl>
    </HeroPanel>
  );
}

/** The practical facts every detail page opens with. */
export function EngagementFacts({ tools }: { tools?: readonly string[] }) {
  return (
    <HeroFacts
      facts={[
        { label: "Built with", value: tools?.slice(0, 5).join(", ") },
        {
          label: "Ways to work together",
          value: (
            <Link href={HIRE_HREF}>
              {engagementModels.map((m) => m.title).join(", ")}
            </Link>
          ),
        },
        { label: "First consultation", value: "Free" },
        {
          label: "Reply time",
          value: "Within one business day",
        },
        {
          label: "Email",
          value: <a href={`mailto:${site.email}`}>{site.email}</a>,
        },
      ]}
    />
  );
}
