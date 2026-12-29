import { ArrowLink } from "@/components/sections/pieces";
import { engagementModels } from "@/content/hire";

/** The three ways to work with us, compared on the same rows. */
export function EngagementModels() {
  return (
    <div className="engage">
      {engagementModels.map((m) => (
        <article className="engage-col" key={m.title}>
          <h3>{m.title}</h3>
          <p>{m.body}</p>
          {/* `display: contents` keeps the rows on the shared subgrid. */}
          <dl className="contents">
            <div className="engage-row">
              <dt>Who leads</dt>
              <dd>{m.leads}</dd>
            </div>
            <div className="engage-row">
              <dt>Who does the work</dt>
              <dd>{m.people}</dd>
            </div>
            <div className="engage-row">
              <dt>Choose it when</dt>
              <dd>{m.bestWhen}</dd>
            </div>
          </dl>
          <ArrowLink href={m.href}>{m.linkLabel}</ArrowLink>
        </article>
      ))}
    </div>
  );
}
