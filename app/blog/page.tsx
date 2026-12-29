import type { Metadata } from "next";
import { PageHero, CtaBanner } from "@/components/sections/pieces";
import { blogPosts } from "@/content/blog";
import { JsonLd } from "@/components/seo/json-ld";
import { webPageJsonLd } from "@/lib/structured-data";

const description =
  "Engineering notes from Rapid Tech Plus on AI, web development, and product engineering — how we build reliable, modern software.";

export const metadata: Metadata = {
  title: "Insights",
  description,
  alternates: { canonical: "/blog" },
};

const dateFmt = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      {/* Blog/Article markup waits for Phase H — posts have no routes yet. */}
      <JsonLd
        data={webPageJsonLd({ name: "Insights", description, path: "/blog" })}
      />
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        title="Notes from our engineering desk"
        lead="Practical writing on AI, web development, and product engineering — what we're learning as we build software. These are summaries for now; the full articles are on the way."
      />

      <section>
        <div className="container">
          {/* Featured post */}
          <div className="post post-featured">
            <div className="post-meta">
              <span className="post-cat">{featured.category}</span>
              <span>{dateFmt.format(new Date(featured.date))}</span>
              <span>{featured.readingTime}</span>
            </div>
            <h2>{featured.title}</h2>
            <p>{featured.excerpt}</p>
          </div>

          <div className="post-grid grid-3 grid">
            {rest.map((post) => (
              <div className="post" key={post.slug}>
                <div className="post-meta">
                  <span className="post-cat">{post.category}</span>
                  <span>{post.readingTime}</span>
                </div>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Want to talk through a build?"
        body="Have a project in mind? Tell us what you're building and we'll help you scope it."
      />
    </>
  );
}
