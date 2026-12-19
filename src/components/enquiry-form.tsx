"use client";

import { useState } from "react";
import { destinations as allDestinations } from "@/lib/destinations";
import { retreats } from "@/lib/retreats";
import { legShortName, modeLabel, toTransferPayload, transferLegs } from "@/lib/transfers";
import { useShortlist } from "@/lib/use-shortlist";
import { useTransferSelections } from "@/lib/use-transfer-selections";

const destinationOptions = [
  "Puerto Princesa",
  "Taytay",
  "San Vicente",
  "Port Barton",
  "El Nido",
  "Linapacan",
  "Coron",
  "Balabac",
  "Cuyo Archipelago",
];

const guestOptions = ["1–2 guests", "3–4 guests", "5–8 guests", "9+ guests"];

type FormValues = {
  name: string;
  email: string;
  travelDates: string;
  guests: string;
  destinations: string[];
  retreat: string;
  message: string;
};

type Errors = Partial<Record<keyof FormValues, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  travelDates: "",
  guests: "",
  destinations: [],
  retreat: "The signature 14-day journey",
  message: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function EnquiryForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">(
    "idle",
  );
  const [reference, setReference] = useState<string | null>(null);
  const [serverMessage, setServerMessage] = useState<string>("");

  const { items: shortlist } = useShortlist();
  const { selections, seaplaneLegs } = useTransferSelections();
  const shortlistDestinations = shortlist
    .filter((item) => item.kind === "destination")
    .map((item) => allDestinations.find((entry) => entry.slug === item.slug)?.name)
    .filter((name): name is string => Boolean(name));
  const shortlistRetreats = shortlist
    .filter((item) => item.kind === "retreat")
    .map((item) => retreats.find((entry) => entry.slug === item.slug)?.name)
    .filter((name): name is string => Boolean(name));

  const update = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    setValues((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  };

  const toggleDestination = (option: string) => {
    const exists = values.destinations.includes(option);
    update(
      "destinations",
      exists
        ? values.destinations.filter((item) => item !== option)
        : [...values.destinations, option],
    );
  };

  function validate(): Errors {
    const next: Errors = {};
    if (values.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!emailPattern.test(values.email.trim()))
      next.email = "Please enter a valid email address.";
    if (!values.guests) next.guests = "Please choose the number of guests.";
    return next;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setStatus("sending");
    setServerMessage("");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          travelDates: values.travelDates,
          guests: values.guests,
          destinations: Array.from(new Set([...values.destinations, ...shortlistDestinations])),
          retreats: Array.from(
            new Set([
              ...(values.retreat && values.retreat !== "Still exploring" ? [values.retreat] : []),
              ...shortlistRetreats,
            ]),
          ),
          message: values.message,
          kind: "journey",
          transfers: toTransferPayload(selections),
        }),
      });

      const data = (await response.json()) as {
        ok: boolean;
        reference?: string;
        message?: string;
        error?: string;
        errors?: Errors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setServerMessage(
          data.error ??
            "Something went wrong. Please email concierge@palawancollective.com.",
        );
        setStatus("error");
        return;
      }

      setReference(data.reference ?? null);
      setStatus("success");
    } catch {
      setServerMessage(
        "We could not reach the server. Please email concierge@palawancollective.com.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="border-t border-gold/60 pt-8">
        <p className="eyebrow text-gold">Enquiry received</p>
        <h3 className="display mt-4 text-[2rem] font-light leading-tight text-navy sm:text-[2.5rem]">
          Thank you, {values.name.split(" ")[0]}.
        </h3>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-navy/70">
          Your enquiry has been received by the Palawan Collective concierge team.
          We reply personally within two working days — no automated booking
          confirmations, only a conversation.
        </p>
        {reference ? (
          <p className="mt-6 font-label text-[11px] uppercase tracking-[0.22em] text-navy/50">
            Reference <span className="text-navy">{reference}</span>
          </p>
        ) : null}
        <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-navy/10 pt-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="field-label">Email</dt>
            <dd className="text-navy/80">{values.email}</dd>
          </div>
          <div>
            <dt className="field-label">Guests</dt>
            <dd className="text-navy/80">{values.guests}</dd>
          </div>
          {values.travelDates ? (
            <div>
              <dt className="field-label">Preferred dates</dt>
              <dd className="text-navy/80">{values.travelDates}</dd>
            </div>
          ) : null}
          {values.destinations.length > 0 ? (
            <div>
              <dt className="field-label">Destinations</dt>
              <dd className="text-navy/80">{values.destinations.join(", ")}</dd>
            </div>
          ) : null}
        </dl>
        <button
          type="button"
          onClick={() => {
            setValues(initialValues);
            setErrors({});
            setReference(null);
            setStatus("idle");
          }}
          className="link-gold mt-8"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="field-label">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            className="field"
            placeholder="Your full name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name ? (
            <p id="name-error" className="field-error">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="field-label">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            className="field"
            placeholder="you@example.com"
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email ? (
            <p id="email-error" className="field-error">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="travelDates" className="field-label">
            Preferred travel dates
          </label>
          <input
            id="travelDates"
            name="travelDates"
            type="text"
            className="field"
            placeholder="e.g. March 2027, or flexible"
            value={values.travelDates}
            onChange={(event) => update("travelDates", event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="guests" className="field-label">
            Number of guests
          </label>
          <select
            id="guests"
            name="guests"
            className="field appearance-none bg-transparent pr-6"
            value={values.guests}
            onChange={(event) => update("guests", event.target.value)}
            aria-invalid={Boolean(errors.guests)}
          >
            <option value="" className="text-navy">
              Select guests
            </option>
            {guestOptions.map((option) => (
              <option key={option} value={option} className="text-navy">
                {option}
              </option>
            ))}
          </select>
          {errors.guests ? <p className="field-error">{errors.guests}</p> : null}
        </div>
      </div>

      <div>
        <p className="field-label">Preferred destinations</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {destinationOptions.map((option) => {
            const active = values.destinations.includes(option);
            return (
              <button
                key={option}
                type="button"
                onClick={() => toggleDestination(option)}
                aria-pressed={active}
                className={[
                  "border px-3 py-1.5 font-label text-[10px] uppercase tracking-[0.16em] transition-all duration-300",
                  active
                    ? "border-navy bg-navy text-ivory"
                    : "border-navy/20 text-navy/65 hover:border-gold hover:text-navy",
                ].join(" ")}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <label htmlFor="retreat" className="field-label">
            Retreat interest
          </label>
          <select
            id="retreat"
            name="retreat"
            className="field appearance-none bg-transparent pr-6"
            value={values.retreat}
            onChange={(event) => update("retreat", event.target.value)}
          >
            <option value="The signature 14-day journey">The signature 14-day journey</option>
            {retreats.map((retreat) => (
              <option key={retreat.slug} value={retreat.name} className="text-navy">
                {retreat.name}
              </option>
            ))}
            <option value="Still exploring">Still exploring</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="field-label">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={2}
            className="field resize-none"
            placeholder="What inspires you?"
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
          />
        </div>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {shortlist.length > 0 ? (
        <div className="border-l border-gold/60 pl-4">
          <p className="eyebrow text-[9px] text-navy/50">Included from your shortlist</p>
          <p className="mt-2 font-display text-[1.05rem] leading-snug text-navy">
            {[...shortlistDestinations, ...shortlistRetreats].join(" · ")}
          </p>
        </div>
      ) : null}

      {selections.length > 0 ? (
        <div className="border-l border-crimson/60 pl-4">
          <p className="eyebrow text-[9px] text-navy/50">
            Transfers included in this enquiry
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {selections.map((selection, index) => {
              const seaplane = selection.mode === "seaplane_charter";
              return (
                <li key={selection.legId} className="text-[12px] leading-relaxed">
                  <span className="text-navy/80">
                    Leg {index + 1}: {legShortName(transferLegs[index])}
                  </span>
                  {" — "}
                  <span className={seaplane ? "text-crimson" : "text-navy/50"}>
                    {modeLabel(selection.mode)}
                  </span>
                  {seaplane ? (
                    <span className="text-navy/45">
                      {" "}({selection.passengerCount} guests · {selection.preferredFlightWindow})
                    </span>
                  ) : null}
                </li>
              );
            })}
          </ul>
          {seaplaneLegs.length > 0 ? (
            <p className="mt-2.5 text-[10.5px] leading-relaxed text-navy/45">
              Seaplane legs are a request for quote, not a confirmed booking. The
              concierge returns the exact charter rate, baggage allowance and
              flight window before anything is held.
            </p>
          ) : null}
        </div>
      ) : null}

      {status === "error" ? (
        <p role="alert" className="field-error">
          {serverMessage}
        </p>
      ) : null}

      <div className="flex flex-col gap-4 border-t border-navy/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xs text-[11px] leading-relaxed text-navy/45">
          This is an enquiry, not a booking. No payment is taken and nothing is
          confirmed until we have spoken.
        </p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn btn-navy disabled:cursor-wait disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Request Your Journey"}
        </button>
      </div>
    </form>
  );
}
