"use client";

import { ArrowRight } from "lucide-react";
import { useState, type FormEvent } from "react";
import { services, site } from "@/lib/site";

type Props = { service: string; onServiceChange: (service: string) => void; onSent?: () => void };

/** Enquiry form. It opens WhatsApp with the details filled in, so no backend is needed. */
export default function QuoteForm({ service, onServiceChange, onSent }: Props) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const text = [
      `Hello ${site.name}, I would like a quote.`,
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `Service: ${get("service")}`,
      get("message") && `Details: ${get("message")}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    onSent?.();
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="field-row">
        <label>
          Name
          <input name="name" required autoComplete="name" />
        </label>
        <label>
          Phone
          <input name="phone" type="tel" required autoComplete="tel" pattern="[0-9+\s\-]{10,16}" title="Enter a valid phone number" />
        </label>
      </div>
      <label>
        Service
        <select name="service" required value={service} onChange={(e) => onServiceChange(e.target.value)}>
          <option value="" disabled>
            Choose a service
          </option>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label>
        Project details (optional)
        <textarea name="message" rows={3} placeholder="Location, size, timeline" />
      </label>
      <button className="btn btn-green" type="submit">
        Continue on WhatsApp <ArrowRight size={18} />
      </button>
    </form>
  );
}

/** The same form placed directly on a page. */
export function InlineQuoteForm() {
  const [service, setService] = useState("");
  return <QuoteForm service={service} onServiceChange={setService} />;
}
