import Link from "next/link";
import type { IndexGroup } from "@/data/siteIndex";

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type IndexGroupsProps = {
  groups: IndexGroup[];
  /** Card layout with blurbs (service index) vs simple link list (sitemap / 404). */
  variant?: "cards" | "simple";
};

export default function IndexGroups({ groups, variant = "simple" }: IndexGroupsProps) {
  return (
    <>
      {groups.map((group) => (
        <div className="index-group" key={group.title}>
          <h2 className="display">{group.title}</h2>
          {variant === "cards" ? (
            <div className="index-list">
              {group.links.map((item) => (
                <Link className="index-item" href={item.href} key={item.href}>
                  <strong>
                    {item.label} <ArrowIcon />
                  </strong>
                  {item.blurb ? <p>{item.blurb}</p> : null}
                </Link>
              ))}
            </div>
          ) : (
            <div className="index-simple">
              {group.links.map((link) => (
                <Link href={link.href} key={link.href}>
                  {link.label}
                  <ArrowIcon />
                </Link>
              ))}
            </div>
          )}
        </div>
      ))}
    </>
  );
}
