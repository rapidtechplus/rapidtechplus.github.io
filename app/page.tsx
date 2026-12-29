import {
  ArrowLink,
  CtaActions,
  CtaBanner,
  FaqSection,
  IconCard,
  SectionHead,
} from "@/components/sections/pieces";
import { BriefBox } from "@/components/sections/home/brief-box";
import { EngagementModels } from "@/components/sections/engagement-models";
import { ProcessScroll } from "@/components/sections/process-scroll";
import { WorkSplit } from "@/components/sections/work-split";
import { JsonLd } from "@/components/seo/json-ld";
import { briefOutlines, homeHero } from "@/content/home";
import { faqs, tailoredProcess } from "@/content/site";
import { services } from "@/content/services";
import { faqPageJsonLd } from "@/lib/structured-data";

/**
 * Homepage (Phase 44): the brief box, the ways to work with us, the services,
 * who does what, the process, FAQ and the closing CTA.
 */
export default function HomePage() {
  return (
    <>
      <JsonLd data={faqPageJsonLd(faqs)} />

      <section className="home-hero">
        <div className="container">
          <div className="home-hero-head">
            <h1>{homeHero.title}</h1>
            <p>{homeHero.lead}</p>
          </div>
          <BriefBox outlines={briefOutlines} />
        </div>
      </section>

      <section id="ways-to-work">
        <div className="container">
          <SectionHead title="Three ways to work with us">
            Add people to your team, take a team of your own, or hand us the
            whole outcome. You can switch as the work changes.
          </SectionHead>
          <EngagementModels />
        </div>
      </section>

      <section id="services">
        <div className="container">
          <SectionHead
            title="What we build"
            action={
              <ArrowLink href="/services">Compare all services</ArrowLink>
            }
          >
            Eight services that cover a product from first sketch to production.
          </SectionHead>
          <div className="grid-4 grid">
            {services.map((s) => (
              <IconCard
                key={s.slug}
                icon={s.icon}
                title={s.label}
                body={s.summary}
                href={`/services/${s.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      <section id="who-does-what">
        <div className="container">
          <SectionHead title="AI does the drafting. People stay in charge.">
            We use AI on every project, and we are specific about where it
            stops.
          </SectionHead>
          <WorkSplit />
        </div>
      </section>

      <section id="process">
        <div className="container">
          <ProcessScroll
            title="From first call to long after launch"
            lead="Five stages, each with something you can review before the next one begins."
            steps={tailoredProcess}
            actions={<CtaActions />}
          />
        </div>
      </section>

      <FaqSection title="Questions new clients ask" items={faqs} />

      <CtaBanner
        title="Have something in mind?"
        body="Tell us what you want to build or fix. We'll come back with questions, a suggested approach and the people we'd put on it."
      />
    </>
  );
}
