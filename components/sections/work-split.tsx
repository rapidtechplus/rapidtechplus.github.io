import { workSplit } from "@/content/home";
import { cn } from "@/lib/utils";

/** Who does what on a project: AI, our engineers, and the client. */
export function WorkSplit() {
  return (
    <div className="split-roles">
      {workSplit.map((r) => (
        <article
          key={r.title}
          className={cn(
            "split-role",
            r.lead && "is-lead surface-dark surface-navy",
          )}
        >
          <h3>{r.title}</h3>
          <p>{r.body}</p>
          <ul>
            {r.items.map((it) => (
              <li key={it}>{it}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}
