import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { slugify } from "@/lib/utils";

export type DirectoryGroup = {
  title: string;
  blurb?: string;
  links: readonly { label: string; href: string; desc?: string }[];
};

/**
 * Long collections as grouped link lists: the group on the left, its pages on
 * the right. Each group is an anchor target (`#ai-engineers`).
 */
export function Directory({ groups }: { groups: readonly DirectoryGroup[] }) {
  return (
    <div>
      {groups.map((g) => (
        <div className="dir-group" key={g.title} id={slugify(g.title)}>
          <div>
            <h2>{g.title}</h2>
            {g.blurb ? <p>{g.blurb}</p> : null}
          </div>
          <ul className="dir-links">
            {g.links.map((l) => (
              <li key={l.href}>
                <Link href={l.href}>
                  <b>{l.label}</b>
                  <ArrowUpRight aria-hidden />
                  {l.desc ? <span>{l.desc}</span> : null}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
