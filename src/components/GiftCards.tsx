"use client";

import { useState } from "react";
import { GIFT_CARDS_URL, IMAGES } from "@/data/content";

const AMOUNTS = [25, 50, 75, 100, 150];

export default function GiftCards() {
  const [amount, setAmount] = useState(50);

  return (
    <section className="wrap two-col gift-cards">
      <div
        className="gift-cards-card"
        style={{
          background: "#26368c",
          borderRadius: 22,
          aspectRatio: "1.6/1",
          padding: "clamp(18px, 5vw, 30px)",
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          boxShadow: "0 24px 50px rgba(22,31,85,.25)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 16 }}>
          <div
            style={{
              background: "#fff",
              borderRadius: "50%",
              width: "clamp(64px, 20vw, 96px)",
              height: "clamp(64px, 20vw, 96px)",
              padding: 6,
              flex: "none",
            }}
          >
            <img
              src={IMAGES.logoCircle}
              alt="TimeOut Tavern logo"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain",
                display: "block",
                borderRadius: "50%",
              }}
            />
          </div>
          <div className="display" style={{ fontSize: "clamp(40px, 12vw, 64px)", color: "#d9e36b" }}>
            ${amount}
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "8px 12px", color: "#fff", marginTop: 16 }}>
          <div className="display" style={{ fontSize: "clamp(24px, 7vw, 30px)" }}>
            TimeOut Tavern
            <br />
            Gift Card
          </div>
          <div style={{ fontWeight: 700, fontSize: 14, color: "#d9e36b" }}>#getschmittfaced</div>
        </div>
      </div>

      <div>
        <div className="eyebrow">The easy gift</div>
        <h2 className="display" style={{ color: "var(--blue)", fontSize: "var(--section-title)", margin: "14px 0 0" }}>
          Gift Cards
        </h2>
        <p style={{ fontSize: 18, color: "var(--body)", margin: "20px 0 0" }}>
          Good for food and drinks, dine-in or carry-out. Pick an amount and check out online.
        </p>
        <div className="gift-cards-amounts">
          {AMOUNTS.map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setAmount(v)}
              style={{
                border: "2px solid #26368c",
                cursor: "pointer",
                fontWeight: 800,
                fontSize: 17,
                borderRadius: 10,
                background: amount === v ? "#26368c" : "transparent",
                color: amount === v ? "#fff" : "#26368c",
              }}
            >
              ${v}
            </button>
          ))}
        </div>
        <a
          className="btn btn-green gift-cards-buy"
          href={GIFT_CARDS_URL}
          target="_blank"
          rel="noreferrer"
          style={{ marginTop: 26, fontSize: 15, padding: "17px 28px", textAlign: "center" }}
        >
          Buy a ${amount} gift card
        </a>
        <p style={{ fontSize: 14, color: "var(--muted)", margin: "14px 0 0" }}>
          Prefer a physical card? Pick one up at the bar any day after 11 AM.
        </p>
      </div>
    </section>
  );
}
