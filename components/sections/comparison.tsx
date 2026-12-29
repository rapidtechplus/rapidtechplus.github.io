import { Check, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Comparison table; the last column is ours. It scrolls sideways inside its
 * own frame on narrow screens, so the frame is focusable for keyboard users.
 */
export function CompareTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: readonly string[];
  rows: readonly { aspect: string; values: readonly string[] }[];
}) {
  const last = columns.length - 1;
  return (
    <div
      className="compare-wrap"
      role="region"
      aria-label={caption}
      tabIndex={0}
    >
      <table className="compare">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <td />
            {columns.map((c, i) => (
              <th key={c} scope="col" className={cn(i === last && "is-us")}>
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.aspect}>
              <th scope="row">{r.aspect}</th>
              {r.values.map((v, i) => (
                <td key={columns[i]} className={cn(i === last && "is-us")}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Who we suit, and who we don't. */
export function FitLists({
  good,
  bad,
}: {
  good: readonly string[];
  bad: readonly string[];
}) {
  return (
    <div className="fit">
      <div>
        <h3>A good fit</h3>
        <ul>
          {good.map((g) => (
            <li key={g}>
              <Check aria-hidden />
              {g}
            </li>
          ))}
        </ul>
      </div>
      <div className="is-no">
        <h3>Probably not a fit</h3>
        <ul>
          {bad.map((b) => (
            <li key={b}>
              <Minus aria-hidden />
              {b}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
