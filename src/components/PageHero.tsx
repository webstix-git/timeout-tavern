import type { ReactNode } from "react";
import SiteBreadcrumb from "@/components/SiteBreadcrumb";

type PageHeroProps = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  img: string;
  alt?: string;
  actions?: ReactNode;
  className?: string;
};

export default function PageHero({
  eyebrow,
  title,
  lead,
  img,
  alt = "",
  actions,
  className = "",
}: PageHeroProps) {
  return (
    <>
      <section className={`page-hero about-hero${className ? ` ${className}` : ""}`}>
        <img
          src={img}
          alt={alt}
          className="page-hero-media"
          fetchPriority="high"
          decoding="async"
        />
        <div className="page-hero-overlay" />
        <div className="wrap page-hero-copy">
          {eyebrow ? <div className="eyebrow about-hero-eyebrow">{eyebrow}</div> : null}
          <h1 className="display page-hero-title">{title}</h1>
          {lead ? <div className="page-hero-lead">{lead}</div> : null}
          {actions ? <div className="page-hero-actions">{actions}</div> : null}
        </div>
      </section>
      <SiteBreadcrumb />
    </>
  );
}
