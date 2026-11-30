"use client";

import Link from "next/link";
import { useId, useState } from "react";
import type { FaqAnswerPart, FaqItem } from "@/data/faqs";

type FaqSectionProps = {
  items: FaqItem[];
  eyebrow?: string;
  title?: string;
  lead?: string;
  id?: string;
  /** split = side-by-side, center = stacked centered, stack = stacked left. */
  align?: "split" | "center" | "stack";
  /** Show every answer open with no expand/collapse controls. */
  alwaysOpen?: boolean;
  /** Hide eyebrow/lead for a single-line title. */
  titleOnly?: boolean;
};

function FaqAnswer({ item }: { item: FaqItem }) {
  const parts: FaqAnswerPart[] = item.parts ?? [{ type: "text", value: item.a }];

  return (
    <p>
      {parts.map((part, index) => {
        if (part.type === "text") {
          return <span key={index}>{part.value}</span>;
        }
        if (part.external || part.href.startsWith("tel:") || part.href.startsWith("mailto:")) {
          return (
            <a
              key={index}
              href={part.href}
              className="faq-inline-link"
              {...(part.external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {part.label}
            </a>
          );
        }
        return (
          <Link key={index} href={part.href} className="faq-inline-link">
            {part.label}
          </Link>
        );
      })}
    </p>
  );
}

export default function FaqSection({
  items,
  eyebrow,
  title = "FAQs",
  lead,
  id = "faqs",
  align = "split",
  alwaysOpen = false,
  titleOnly = false,
}: FaqSectionProps) {
  const baseId = useId();
  const [open, setOpen] = useState<number | null>(0);
  const showIntro = !titleOnly;
  const showEyebrow = showIntro && Boolean(eyebrow);
  const showLead = showIntro && Boolean(lead);
  const layoutClass =
    align === "center"
      ? " faq-layout--center"
      : align === "stack"
        ? " faq-layout--stack"
        : "";

  return (
    <section
      className={`faq-section${align === "center" ? " faq-section--center" : ""}${alwaysOpen ? " faq-section--open" : ""}${titleOnly ? " faq-section--title-only" : ""}`}
      id={id}
      aria-labelledby={`${baseId}-title`}
    >
      <div className={`wrap faq-layout${layoutClass}`}>
        <div className="faq-intro">
          {showEyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
          <h2 id={`${baseId}-title`} className="display faq-title">
            {title}
          </h2>
          {showLead ? <p className="faq-lead">{lead}</p> : null}
        </div>

        <div className="faq-list">
          {items.map((item, index) => {
            if (alwaysOpen) {
              return (
                <div key={item.q} className="faq-item is-open faq-item--static">
                  <h3 className="faq-static-q">{item.q}</h3>
                  <div className="faq-panel">
                    <FaqAnswer item={item} />
                  </div>
                </div>
              );
            }

            const isOpen = open === index;
            const panelId = `${baseId}-panel-${index}`;
            const buttonId = `${baseId}-button-${index}`;

            return (
              <div key={item.q} className={`faq-item${isOpen ? " is-open" : ""}`}>
                <button
                  type="button"
                  id={buttonId}
                  className="faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : index)}
                >
                  <span>{item.q}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="faq-panel"
                  hidden={!isOpen}
                >
                  <FaqAnswer item={item} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
