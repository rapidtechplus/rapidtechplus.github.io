import type { Metadata } from "next";
import {
  PageHero,
  SectionHead,
  IconCard,
  FaqSection,
  CtaBanner,
} from "@/components/sections/pieces";
import {
  whyUsPillars,
  whyUsCompare,
  whyUsCompareColumns,
  whyUsFit,
  whyUsFaqs,
} from "@/content/site";
import { JsonLd } from "@/components/seo/json-ld";
import { faqPageJsonLd, webPageJsonLd } from "@/lib/structured-data";
import { CompareTable, FitLists } from "@/components/sections/comparison";

const description =
  "Why growing businesses choose Rapid Tech Plus — an AI-native, senior team that ships in weeks, builds engineering you can trust, and stays accountable well beyond launch.";

export const metadata: Metadata = {
  title: "Why Us",
  description,
  alternates: { canonical: "/why-us" },
};

export default function WhyUsPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({ name: "Why Us", description, path: "/why-us" })}
      />
      <JsonLd data={faqPageJsonLd(whyUsFaqs)} />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Why Us" }]}
        title="Reasons teams build with Rapid Tech Plus"
        lead="We pair senior engineering with genuine care for outcomes — shipping fast, building to last, and staying a real partner long after go-live."
      />

      <section>
        <div className="container">
          <SectionHead title="Built to earn your trust" />
          <div className="grid-3 grid">
            {whyUsPillars.map((p) => (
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
          <SectionHead title="How we compare">
            Generalisations, but fair ones. Ask any partner you are considering
            the same six questions.
          </SectionHead>
          <CompareTable
            caption="AI coding tools alone, a typical agency and Rapid Tech Plus compared"
            columns={whyUsCompareColumns}
            rows={whyUsCompare}
          />
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHead title="Are we right for you?">
            Knowing early saves both of us time.
          </SectionHead>
          <FitLists good={whyUsFit.good} bad={whyUsFit.bad} />
        </div>
      </section>

      <FaqSection title="Common questions" items={whyUsFaqs} />

      <CtaBanner
        title="See the difference for yourself"
        body="Tell us about your project and we'll show you how we'd approach it."
      />
    </>
  );
}
