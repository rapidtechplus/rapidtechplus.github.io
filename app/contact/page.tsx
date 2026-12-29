import type { Metadata } from "next";
import { Ico } from "@/components/icon";
import { PageHero, FaqSection } from "@/components/sections/pieces";
import { ContactForm } from "@/components/contact-form";
import { site, contactFaqs } from "@/content/site";
import { JsonLd } from "@/components/seo/json-ld";
import { webPageJsonLd, faqPageJsonLd } from "@/lib/structured-data";

const description =
  "Get in touch with Rapid Tech Plus. Email, call, or send us a message to discuss your software project, product idea, or engineering needs.";

export const metadata: Metadata = {
  title: "Contact",
  description,
  alternates: { canonical: "/contact" },
};

/** A single "way to reach us" card: icon, label, value, and a short line. */
type Method = {
  icon: string;
  label: string;
  value: string;
  href?: string;
  note: string;
};

const { contact } = site;

const methods: Method[] = [
  {
    icon: "mail",
    label: "General & sales",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "New projects, quotes, and partnership enquiries.",
  },
  {
    icon: "life-buoy",
    label: "Product support",
    value: site.supportEmail,
    href: `mailto:${site.supportEmail}`,
    note: "Help for existing clients and live products.",
  },
  {
    icon: "briefcase",
    label: "Careers",
    value: contact.hrEmail,
    href: `mailto:${contact.hrEmail}`,
    note: "Join the team — we're always meeting good people.",
  },
  {
    icon: "phone",
    label: "Call us",
    value: contact.phone,
    href: `tel:${contact.phoneHref}`,
    note: `${site.hours}.`,
  },
  {
    icon: "map-pin",
    label: "Studio",
    value: contact.address,
    note: "A remote-first team.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={webPageJsonLd({
          type: "ContactPage",
          name: "Contact",
          description,
          path: "/contact",
        })}
      />
      <JsonLd data={faqPageJsonLd(contactFaqs)} />

      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        title="Let's talk about your project"
        lead="Whether you arrive with a fully scoped brief or just the seed of an idea, we'd love to hear it. Tell us where you're headed and we'll help you map a route there."
      />

      <section>
        <div className="container">
          <div className="contact-grid">
            {/* Ways to reach us */}
            <div className="contact-info">
              <h2 className="contact-info-title">Start a conversation</h2>
              <p className="contact-info-lead">
                Pick whichever channel suits you, or use the form. Either way,
                your message reaches an engineer.
              </p>
              <p className="contact-promise">
                We reply within one business day, and the first consultation is
                free.
              </p>

              <div className="contact-methods">
                {methods.map((m) => {
                  const body = (
                    <>
                      <Ico name={m.icon} size={20} />
                      <span className="cm-body">
                        <span className="cm-label">{m.label}</span>
                        <span className="cm-value">{m.value}</span>
                        <span className="cm-note">{m.note}</span>
                      </span>
                    </>
                  );
                  return m.href ? (
                    <a key={m.label} className="contact-method" href={m.href}>
                      {body}
                    </a>
                  ) : (
                    <div key={m.label} className="contact-method">
                      {body}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Message form */}
            <div className="panel contact-form-panel">
              <h2 className="contact-form-title">Tell us what you need</h2>
              <p className="contact-form-lead">
                Share a little about your goals, timeline, or the problem
                you&apos;re solving. The more you tell us, the sharper our first
                reply.
              </p>
              <ContactForm email={site.email} />
            </div>
          </div>
        </div>
      </section>

      {/* Contact-stage FAQ — response time, demos, support, NDAs. */}
      <FaqSection title="Before you write" items={contactFaqs} />
    </>
  );
}
