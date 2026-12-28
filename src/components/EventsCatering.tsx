import Link from "next/link";
import PhoneIcon from "@/components/PhoneIcon";

const SERVICES = [
  {
    eyebrow: "Dine in · Back dining room",
    where: "Fit for any size party",
    title: "Private events & parties",
    img: "/assets/web/store/dining-room.jpg",
    alt: "Dining room ready for private parties and gatherings",
    text: "Book the back dining room for birthdays, team parties, showers and corporate gatherings. Fit for any size party, big or small.",
    uses: ["Birthdays", "Team parties", "Showers", "Corporate gatherings"],
    cta: "Plan an event",
    href: "/private-backroom-party",
    chip: "lime" as const,
  },
  {
    eyebrow: "Take out catering",
    where: "Large group orders to go",
    title: "Large group orders to go",
    img: "/assets/web/tatonka-flatbread.jpg",
    alt: "Tatonka flatbread sliced for sharing",
    text: "Feeding the office, the team or the whole family? We handle take out catering and large group pickup orders.",
    uses: ["Office lunches", "Team meals", "Family gatherings", "Large group pickup"],
    cta: "Large group take out",
    href: "/catering",
    chip: "green" as const,
  },
] as const;

const STEPS = [
  { n: "1", t: "Reach out", d: "Call, email, or send an inquiry with your date and headcount." },
  { n: "2", t: "Plan it together", d: "We help pick the menu and set up the details." },
  { n: "3", t: "Enjoy", d: "Show up to your party, or pick up your order ready to go." },
] as const;

export default function EventsCatering() {
  return (
    <section className="events-catering">
      <div className="wrap">
        <div className="events-catering-top">
          <div className="eyebrow">Groups, parties &amp; catering</div>
          <h2 className="display events-catering-title">
            <span className="events-catering-title-line">Bring the crew.</span>
            <span className="events-catering-title-line">We&apos;ll handle the rest.</span>
          </h2>
          <p className="events-catering-lead">
            Host it here in the back room, or take TimeOut favorites to the office, the team or the
            family.
          </p>
        </div>

        <div className="events-catering-grid">
          {SERVICES.map((sv) => (
            <article key={sv.title} className="events-catering-card">
              <div className="events-catering-media">
                <img src={sv.img} alt={sv.alt} loading="lazy" />
                <div className="events-catering-shade" />
                <span className={`events-catering-chip is-${sv.chip}`}>{sv.eyebrow}</span>
                <span className="events-catering-where">{sv.where}</span>
              </div>

              <div className="events-catering-body">
                <div>
                  <h3 className="display events-catering-card-title">{sv.title}</h3>
                  <p>{sv.text}</p>
                </div>

                <div className="events-catering-uses">
                  <div className="events-catering-uses-label">Great for</div>
                  <div className="events-catering-uses-grid">
                    {sv.uses.map((u) => (
                      <div key={u} className="events-catering-use">
                        <span className="events-catering-check" aria-hidden="true">
                          ✓
                        </span>
                        {u}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="events-catering-actions">
                  <Link className="btn btn-navy" href={sv.href}>
                    {sv.cta}
                    <svg className="btn-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                      <path
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 12h12M13 6l6 6-6 6"
                      />
                    </svg>
                  </Link>
                  <a className="btn events-catering-call" href="tel:5078954239">
                    <PhoneIcon className="btn-icon" />
                    Call to book
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="events-catering-steps">
          <div className="events-catering-steps-head">
            <div className="events-catering-steps-eyebrow">How it works</div>
            <div className="display events-catering-steps-title">Three easy steps</div>
          </div>
          {STEPS.map((st) => (
            <div key={st.n} className="events-catering-step">
              <span className="display events-catering-step-n">{st.n}</span>
              <div>
                <div className="events-catering-step-t">{st.t}</div>
                <div className="events-catering-step-d">{st.d}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="events-catering-contact">
          <p className="events-catering-contact-line">
            <span>Questions? Call</span>
            <a href="tel:5078954239">
              <PhoneIcon className="events-catering-contact-icon" />
              507-895-4239
            </a>
            <span className="events-catering-contact-sep">or email</span>
            <a href="mailto:hailey@schmittystimeout.com">
              <svg
                className="events-catering-contact-icon"
                viewBox="0 0 24 24"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  fill="currentColor"
                  d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5L4 8V6l8 5 8-5v2z"
                />
              </svg>
              hailey@schmittystimeout.com
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
