"use client";

import { useState } from "react";
import { SERVICES, waLink } from "./data";

export default function Enquiry() {
  const [service, setService] = useState<string>(SERVICES[0]);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");

  const cleanName = name.trim().slice(0, 60);
  const message =
    `Hi Tushar Studio, I'd like to enquire about ${service.toLowerCase()}` +
    (date ? ` around ${date}` : "") +
    "." +
    (cleanName ? ` My name is ${cleanName}.` : "");

  return (
    <div className="enq">
      <div className="chips" role="group" aria-label="What do you need?">
        {SERVICES.map((s) => (
          <button
            key={s}
            type="button"
            className="chip"
            aria-pressed={s === service}
            onClick={() => setService(s)}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="fields">
        <label>
          Your name
          <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={60} />
        </label>
        <label>
          Date, if you have one
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </label>
      </div>
      <p className="preview" aria-live="polite">{message}</p>
      <div>
        <a className="btn" href={waLink(message)} target="_blank" rel="noopener noreferrer">
          Send on WhatsApp
        </a>
      </div>
    </div>
  );
}
