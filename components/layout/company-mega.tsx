"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Ico } from "@/components/icon";
import { MegaLink } from "@/components/layout/mega-link";
import type { MegaItem } from "@/content/site";

/**
 * Strips the trailing slash so a content href (`/about`) compares equal to the
 * pathname Next serves it at (`/about/` — the export sets `trailingSlash`).
 */
const normalize = (path: string) => path.replace(/\/+$/, "") || "/";

/**
 * The Company panel — a two-column trust surface: the navigation sidebar and a
 * mission and vision, closed by a promotional banner.
 *
 * On mobile the shared accordion rules keep the sidebar and the banner and drop
 * the story — the sidebar *is* the navigation, so it is the one column that
 * must always survive (see `.mega.is-company` in globals.css).
 */
export function CompanyMega({
  item,
  onNavigate,
}: {
  item: MegaItem;
  onNavigate: () => void;
}) {
  const pathname = usePathname();
  const panel = item.company;
  if (!panel || !item.links) return null;

  const { banner } = panel;
  const [primary, ...secondary] = panel.actions;
  const current = normalize(pathname);

  return (
    <div className="mega is-company">
      <div className="mega-inner">
        {/* Left — company navigation. */}
        <nav className="mm-co-nav" aria-label={`${item.label} navigation`}>
          <p className="mm-co-label">{panel.navLabel}</p>
          {item.links.map((link) => (
            <MegaLink
              key={link.label}
              link={link}
              active={normalize(link.href) === current}
              onNavigate={onNavigate}
            />
          ))}
        </nav>

        {/* Right — who we are, and the actions that follow from it. */}
        <aside className="mm-co-feature">
          <p className="mm-co-label">{panel.storyLabel}</p>
          {panel.story.map((s) => (
            <div className="mm-co-story" key={s.title}>
              <Ico name={s.icon} />
              <div>
                <h4>{s.title}</h4>
                <p>{s.body}</p>
              </div>
            </div>
          ))}
          <div className="mm-co-actions">
            {primary && (
              <Link
                className="mm-co-cta"
                href={primary.href}
                onClick={onNavigate}
              >
                {primary.label}
              </Link>
            )}
            {secondary.map((action) => (
              <Link
                key={action.label}
                className="mm-co-ghost"
                href={action.href}
                onClick={onNavigate}
              >
                {action.label}
              </Link>
            ))}
          </div>
        </aside>

        {/* Foot — promotional banner across both columns. */}
        <div className="mm-co-banner">
          <div className="mm-co-banner-text">
            <p className="mm-co-banner-title">{banner.title}</p>
            <p className="mm-co-banner-body">{banner.body}</p>
          </div>
          <Link
            className="mm-co-cta mm-co-banner-cta"
            href={banner.cta.href}
            onClick={onNavigate}
          >
            {banner.cta.label}
          </Link>
        </div>
      </div>
    </div>
  );
}
