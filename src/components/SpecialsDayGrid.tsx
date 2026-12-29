"use client";

import { useEffect, useState } from "react";
import { SPECIALS } from "@/data/content";

export default function SpecialsDayGrid() {
  const [dow, setDow] = useState<number | null>(null);

  useEffect(() => {
    setDow(new Date().getDay());
  }, []);

  return (
    <div className="hh-days-grid">
      {SPECIALS.map((sp) => {
        const isToday = dow !== null && sp.d.includes(dow);
        return (
          <article key={sp.day} className={`hh-card${isToday ? " is-today" : ""}`}>
            <div className="hh-card-media">
              <img src={sp.img} alt={`${sp.title} specials`} loading="lazy" decoding="async" />
              {isToday ? <span className="hh-card-badge">Today&apos;s offer</span> : null}
            </div>
            <div className="hh-card-body">
              <div className="hh-card-heading">
                <h3 className="display hh-card-title">{sp.title}</h3>
                {isToday ? <span className="hh-card-today-pill">Today</span> : null}
              </div>
              <ul className="hh-card-list">
                {sp.items.map((item) => (
                  <li key={item.t}>
                    <span className="hh-card-item">{item.t}</span>
                    {item.s ? <span className="hh-card-note">{item.s}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        );
      })}
    </div>
  );
}
