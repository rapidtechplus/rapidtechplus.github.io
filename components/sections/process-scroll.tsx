import type { ReactNode } from "react";

type Step = { icon: string; title: string; body: string };

/**
 * Scroll-told process: a sticky intro column beside a vertical list of
 * stages. A rail (`.proc-steps::before/::after`) fills as the section scrolls
 * through the viewport (CSS scroll-driven animation where supported; a static
 * full rail elsewhere — see `.proc-steps` in globals.css). No JS listeners.
 */
export function ProcessScroll({
  title,
  lead,
  steps,
  actions,
}: {
  title: string;
  lead: string;
  steps: readonly Step[];
  actions?: ReactNode;
}) {
  return (
    <div className="proc">
      <div className="proc-intro">
        <h2>{title}</h2>
        <p>{lead}</p>
        {actions}
      </div>
      <ol className="proc-steps">
        {steps.map((s, i) => (
          <li key={s.title} id={`stage-${i + 1}`} className="proc-step">
            <span className="proc-n" aria-hidden>
              {i + 1}
            </span>
            <div>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
