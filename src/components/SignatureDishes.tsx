"use client";

import Link from "next/link";
import { useState } from "react";
import { ORDER_URL, SIGNATURE_FOOD } from "@/data/content";

function pad(n: number) {
  return String(n).padStart(2, "0");
}

export default function SignatureDishes() {
  const [i, setI] = useState(0);
  const cur = SIGNATURE_FOOD[i] ?? SIGNATURE_FOOD[0];
  const total = SIGNATURE_FOOD.length;

  return (
    <section className="sig-dishes">
      <div className="wrap sig-dishes-grid">
        <div className="sig-dishes-copy">
          <div className="sig-dishes-head">
            <div className="sig-dishes-eyebrow">House signatures</div>
            <h2 className="display sig-dishes-title">The dishes people come back for</h2>
            <p className="sig-dishes-lead">
              Homemade sauces, locally baked buns and plates built for sharing. Start with the
              favorites.
            </p>
          </div>

          <div className="sig-dishes-list">
            {SIGNATURE_FOOD.map((d, k) => {
              const on = k === i;
              return (
                <div
                  key={d.name}
                  role="button"
                  tabIndex={0}
                  className={`sig-dishes-item${on ? " is-active" : ""}`}
                  onClick={() => setI(k)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setI(k);
                    }
                  }}
                >
                  <img src={d.img} alt={`${d.name} at TimeOut Tavern`} loading="lazy" />
                  <span className="sig-dishes-item-body">
                    <span className="sig-dishes-item-top">
                      <span className="display sig-dishes-item-name">{d.name}</span>
                      <span className="sig-dishes-item-price">{d.price}</span>
                    </span>
                    <span className="sig-dishes-item-desc">
                      {d.desc}
                      {"descBold" in d && d.descBold ? (
                        <>
                          {" "}
                          <Link
                            href={d.href}
                            className="sig-dishes-inline-link"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <strong>{d.descBold}</strong>
                          </Link>
                        </>
                      ) : null}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>

          <div className="sig-dishes-actions">
            <Link className="btn sig-dishes-btn-ghost" href="/menu">
              View the full menu
            </Link>
            <a className="btn btn-green" href={ORDER_URL} target="_blank" rel="noreferrer">
              Order online
            </a>
          </div>
        </div>

        <div className="sig-dishes-stage" aria-live="polite">
          {SIGNATURE_FOOD.map((d, k) => (
            <img
              key={d.name}
              src={d.img}
              alt=""
              aria-hidden="true"
              className={`sig-dishes-stage-img${k === i ? " is-on" : ""}`}
            />
          ))}
          <div className="sig-dishes-stage-shade" />
          <div className="sig-dishes-stage-tag">{cur.tag}</div>
          <div className="sig-dishes-stage-foot">
            <div>
              <div className="sig-dishes-stage-num">
                {pad(i + 1)} / {pad(total)}
              </div>
              <div className="display sig-dishes-stage-name">{cur.name}</div>
            </div>
            <div className="sig-dishes-stage-price-wrap">
              <div className="sig-dishes-stage-price-label">{cur.priceLabel}</div>
              <div className="display sig-dishes-stage-price">{cur.price}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
