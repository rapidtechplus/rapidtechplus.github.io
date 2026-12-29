import type { Metadata } from "next";
import { PageHero, IconCard, CtaBanner } from "@/components/sections/pieces";
import { products } from "@/content/products";
import { JsonLd } from "@/components/seo/json-ld";
import { webPageJsonLd } from "@/lib/structured-data";
import { SITE_URL } from "@/config/site";

const description =
  "A look at the kinds of software products and platforms Rapid Tech Plus builds — web apps, SaaS platforms, and automation systems.";

export const metadata: Metadata = {
  title: "Products & Work",
  description,
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const itemListJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Products & Work",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title,
      url: `${SITE_URL}/products/${p.slug}`,
    })),
  };

  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          name: "Products & Work",
          description,
          path: "/products",
        })}
      />
      <JsonLd data={itemListJsonLd} />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
        title="The kind of software we build"
        lead="We craft products and platforms across industries. Here's a snapshot of the solutions we specialize in delivering."
      />

      <section>
        <div className="container">
          <h2 className="sr-only">All products</h2>
          <div className="grid-3 grid">
            {products.map((p) => (
              <IconCard
                key={p.title}
                icon={p.icon}
                title={p.title}
                body={p.body}
                href={`/products/${p.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="New engagements welcome"
        body="We're taking on new projects, and we'll publish detailed case studies here as they complete. Want yours to be one of them?"
      />
    </>
  );
}
