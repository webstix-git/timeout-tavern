"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import PhoneIcon from "@/components/PhoneIcon";

const SERVICES = [
  "General",
  "Private Event",
  "Corporate Event",
  "Catering",
] as const;

type Service = (typeof SERVICES)[number];

function FieldLabel({ children, required }: { children: string; required?: boolean }) {
  return (
    <span>
      {children}
      {required ? <span className="contact-required" aria-hidden="true"> *</span> : null}
    </span>
  );
}

export default function ContactForm() {
  const searchParams = useSearchParams();
  const initial = searchParams.get("inq");
  const start: Service = SERVICES.includes(initial as Service)
    ? (initial as Service)
    : "General";

  const [service, setService] = useState<Service>(start);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setService(start);
  }, [start]);

  const isEvent = service === "Private Event" || service === "Corporate Event";
  const isCatering = service === "Catering";
  const showGroupFields = isEvent || isCatering;

  const placeholder = useMemo(() => {
    if (isEvent) return "Tell us about your gathering, preferred setup, and any menu ideas.";
    if (isCatering) return "Tell us what you would like to order and when you need pickup.";
    return "How can we help?";
  }, [isEvent, isCatering]);

  const dateLabel = isCatering ? "Pickup date" : "Event date";
  const guestsLabel = isCatering ? "Headcount" : "Number of guests";

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSent(true);
    window.scrollTo(0, 0);
  }

  if (sent) {
    return (
      <div className="contact-form-card">
        <div className="contact-form-thanks">
          <h2 className="display contact-form-title">Thanks!</h2>
          <p className="contact-form-thanks-lead">
            We got your {service.toLowerCase()} message and will get back to you soon. Need an
            answer fast? Call{" "}
            <a className="phone-link" href="tel:5078954239">
              <PhoneIcon className="phone-link-icon" />
              (507) 895-4239
            </a>
            .
          </p>
          <button type="button" className="btn btn-outline" onClick={() => setSent(false)}>
            Send another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-form-card">
      <div className="eyebrow">Inquiry</div>
      <h2 className="display contact-form-title">Send us a message</h2>
      <p className="contact-form-lead">
        Pick what you need help with and we will follow up.
        <br />
        For a quick answer, call{" "}
        <a className="phone-link" href="tel:5078954239">
          <PhoneIcon className="phone-link-icon" />
          (507) 895-4239
        </a>
        .
      </p>

      <p className="contact-form-required-note">
        Fields marked with an asterisk (<span className="contact-required">*</span>) are required.
      </p>

      <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
        <label className="contact-field">
          <FieldLabel required>Name</FieldLabel>
          <input required name="name" autoComplete="name" />
        </label>

        <label className="contact-field">
          <FieldLabel>Phone</FieldLabel>
          <input type="tel" name="phone" autoComplete="tel" />
        </label>

        <label className="contact-field contact-field-full">
          <FieldLabel required>Email</FieldLabel>
          <input type="email" required name="email" autoComplete="email" />
        </label>

        <label className="contact-field contact-field-full">
          <FieldLabel required>Service</FieldLabel>
          <select
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value as Service)}
            required
          >
            {SERVICES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        {showGroupFields ? (
          <>
            <label className="contact-field">
              <FieldLabel required>{dateLabel}</FieldLabel>
              <input type="date" name="date" required />
            </label>
            <label className="contact-field">
              <FieldLabel required>{guestsLabel}</FieldLabel>
              <input type="number" min={1} name="guests" required />
            </label>
          </>
        ) : null}

        {isCatering ? (
          <label className="contact-field contact-field-full">
            <FieldLabel>Preferred pickup time</FieldLabel>
            <input type="time" name="pickupTime" />
          </label>
        ) : null}

        {isEvent ? (
          <label className="contact-field contact-field-full">
            <FieldLabel required>Preferred setup</FieldLabel>
            <select name="setup" defaultValue="" required>
              <option value="" disabled>
                Choose one
              </option>
              <option value="Back dining room">Back dining room</option>
              <option value="Dine-in group">Dine-in group</option>
              <option value="Not sure yet">Not sure yet</option>
            </select>
          </label>
        ) : null}

        <label className="contact-field contact-field-full">
          <FieldLabel required>Message</FieldLabel>
          <textarea rows={5} name="message" placeholder={placeholder} required />
        </label>

        <div className="contact-form-actions">
          <button className="btn btn-navy" type="submit">
            Send message
          </button>
        </div>
      </form>
    </div>
  );
}
