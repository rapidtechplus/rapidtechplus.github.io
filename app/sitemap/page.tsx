import type { Metadata } from "next";
import Link from "next/link";
import { CtaBanner, PageHero } from "@/components/sections/pieces";
import { sitemapGroups } from "@/content/site";

export const metadata: Metadata = {
  title: "Sitemap",
  description:
    "A complete map of every page on the Rapid Tech Plus website — services, solutions, industries, case studies, insights, and legal information.",
  alternates: { canonical: "/sitemap" },
};

export default function SitemapPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Sitemap" }]}
        title="Everything on Rapid Tech Plus"
        lead="Every page on the website, grouped by topic."
      />

      <section>
        <div className="container">
          <h2 className="sr-only">All pages</h2>
          <div className="grid-4 grid">
            {sitemapGroups.map((group) => (
              <div className="card" key={group.title}>
                <h3>{group.title}</h3>
                <ul className="sitemap-links">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Can't find what you're looking for?"
        body="Tell us what you need and we'll point you in the right direction."
      />
    </>
  );
}
