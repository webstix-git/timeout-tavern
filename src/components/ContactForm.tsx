"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PhoneIcon from "@/components/PhoneIcon";
import TurnstileWidget from "@/components/TurnstileWidget";
import { ROUTES } from "@/data/content";

const SERVICES = [
  "General",
  "Private Event",
  "Corporate Event",
  "Catering",
] as const;

type Service = (typeof SERVICES)[number];

type RequiredField = { name: string; label: string };

function FieldLabel({ children, required }: { children: string; required?: boolean }) {
  return (
    <span>
      {children}
      {required ? <span className="contact-required" aria-hidden="true"> *</span> : null}
    </span>
  );
}

function requiredFieldsFor(service: string): RequiredField[] {
  const isEvent = service === "Private Event" || service === "Corporate Event";
  const isCatering = service === "Catering";
  return [
    { name: "name", label: "Name" },
    { name: "phone", label: "Phone number" },
    { name: "email", label: "Email" },
    { name: "service", label: "Service" },
    ...(isEvent || isCatering
      ? [
          { name: "date", label: isCatering ? "Pickup date" : "Event date" },
          { name: "guests", label: isCatering ? "Headcount" : "Number of guests" },
        ]
      : []),
    ...(isEvent ? [{ name: "setup", label: "Preferred setup" }] : []),
    { name: "message", label: "Message" },
  ];
}

function listLabels(labels: string[]) {
  if (labels.length < 2) return labels.join("");
  return `${labels.slice(0, -1).join(", ")} and ${labels[labels.length - 1]}`;
}

function validate(form: HTMLFormElement) {
  const data = new FormData(form);
  const value = (name: string) => String(data.get(name) ?? "").trim();
  const missing = requiredFieldsFor(value("service")).filter((field) => !value(field.name));
  const invalid: RequiredField[] = [];
  const email = form.elements.namedItem("email") as HTMLInputElement | null;
  if (value("email") && email && !email.validity.valid) {
    invalid.push({ name: "email", label: "Email" });
  }
  const guests = form.elements.namedItem("guests") as HTMLInputElement | null;
  if (guests && value("guests") && !guests.validity.valid) {
    const field = requiredFieldsFor(value("service")).find((f) => f.name === "guests");
    if (field) invalid.push(field);
  }
  return { missing, invalid };
}

export default function ContactForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initial = searchParams.get("inq");
  const start: Service | "" = SERVICES.includes(initial as Service) ? (initial as Service) : "";

  const formRef = useRef<HTMLFormElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);
  const [attempt, setAttempt] = useState(0);
  const [service, setService] = useState<Service | "">(start);
  const [attempted, setAttempted] = useState(false);
  const [errors, setErrors] = useState<{ missing: RequiredField[]; invalid: RequiredField[] }>({
    missing: [],
    invalid: [],
  });
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileReset, setTurnstileReset] = useState(0);

  useEffect(() => {
    setService(start);
  }, [start]);

  useEffect(() => {
    if (attempted && formRef.current) setErrors(validate(formRef.current));
  }, [service, attempted]);

  useEffect(() => {
    if (!attempt || !errorRef.current) return;
    errorRef.current.focus({ preventScroll: true });
    errorRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [attempt]);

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

  const errorMessages = [
    errors.missing.length ? `Please fill: ${listLabels(errors.missing.map((f) => f.label))}` : "",
    errors.invalid.length
      ? `Please enter a valid ${listLabels(errors.invalid.map((f) => f.label))}`
      : "",
    submitError,
  ].filter(Boolean);

  const fieldState = (name: string) =>
    [...errors.missing, ...errors.invalid].some((f) => f.name === name)
      ? { "aria-invalid": true, "aria-describedby": "contact-form-error" }
      : {};

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const form = e.currentTarget;
    const result = validate(form);
    setAttempted(true);
    setErrors(result);
    setSubmitError("");
    if (result.missing.length || result.invalid.length) {
      setAttempt((n) => n + 1);
      return;
    }

    if (!turnstileToken) {
      setSubmitError("Please complete the verification check and try again.");
      setAttempt((n) => n + 1);
      return;
    }

    const payload = Object.fromEntries(
      [...new FormData(form).entries()].map(([key, value]) => [key, String(value).trim()]),
    );

    setSending(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, turnstileToken }),
      });
      const body = (await response.json().catch(() => null)) as
        | { success?: boolean; error?: string; redirect_url?: string }
        | null;

      if (!response.ok || body?.success === false) {
        throw new Error(body?.error || "Unable to send your message. Please try again or call us.");
      }

      const redirect =
        body?.redirect_url && body.redirect_url.startsWith("/")
          ? body.redirect_url
          : ROUTES.thankYou;
      router.push(redirect);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Unable to send your message. Please try again or call us.",
      );
      setTurnstileReset((n) => n + 1);
      setAttempt((n) => n + 1);
    } finally {
      setSending(false);
    }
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
          507-895-4239
        </a>
        .
      </p>

      <p className="contact-form-required-note">
        Fields marked with an asterisk (<span className="contact-required">*</span>) are required.
      </p>

      <form
        ref={formRef}
        className="contact-form"
        onSubmit={onSubmit}
        onInput={(e) => {
          if (attempted) setErrors(validate(e.currentTarget));
        }}
        noValidate
      >
        {errorMessages.length ? (
          <div
            ref={errorRef}
            id="contact-form-error"
            className="contact-form-error"
            role="alert"
            tabIndex={-1}
          >
            {errorMessages.map((message) => (
              <p key={message}>{message}</p>
            ))}
          </div>
        ) : null}

        <label className="contact-field">
          <FieldLabel required>Name</FieldLabel>
          <input required name="name" autoComplete="name" {...fieldState("name")} />
        </label>

        <label className="contact-field">
          <FieldLabel required>Phone number</FieldLabel>
          <input type="tel" required name="phone" autoComplete="tel" {...fieldState("phone")} />
        </label>

        <label className="contact-field contact-field-full">
          <FieldLabel required>Email</FieldLabel>
          <input type="email" required name="email" autoComplete="email" {...fieldState("email")} />
        </label>

        <label className="contact-field contact-field-full">
          <FieldLabel required>Service</FieldLabel>
          <select
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value as Service)}
            required
            {...fieldState("service")}
          >
            <option value="" disabled>
              Choose one
            </option>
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
              <input type="date" name="date" required {...fieldState("date")} />
            </label>
            <label className="contact-field">
              <FieldLabel required>{guestsLabel}</FieldLabel>
              <input type="number" min={1} name="guests" required {...fieldState("guests")} />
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
            <select name="setup" defaultValue="" required {...fieldState("setup")}>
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
          <textarea
            rows={5}
            name="message"
            placeholder={placeholder}
            required
            {...fieldState("message")}
          />
        </label>

        <TurnstileWidget onToken={setTurnstileToken} resetSignal={turnstileReset} />

        <div className="contact-form-actions">
          <button className="btn btn-navy" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send message"}
          </button>
        </div>
      </form>
    </div>
  );
}
