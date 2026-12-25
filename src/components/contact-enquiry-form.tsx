"use client";

import { useId, useState } from "react";
import { MessageCircle, Send } from "lucide-react";
import { whatsappHref } from "@/data/site";

type Option = { value: string; label: string };

type Props = {
  serviceOptions: Option[];
  vehicleOptions: Option[];
};

const labelClass = "block text-sm font-semibold text-navy-900";
const inputClass =
  "mt-2 h-11 w-full rounded-lg border border-navy-200 bg-white px-3 text-sm text-navy-950 shadow-sm transition-colors focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-400/30";
const textareaClass = `${inputClass} min-h-28 resize-y py-3 leading-6`;

function buildMessage(data: Record<string, string>) {
  const lines = [
    "Hello Majestic Rentals, I would like to inquire about a professionally-driven rental.",
    "",
    `Name: ${data.name}`,
    `Phone/WhatsApp: ${data.phone}`,
  ];
  if (data.email) lines.push(`Email: ${data.email}`);
  lines.push(`Service: ${data.service}`);
  lines.push(`Travel date: ${data.travelDate}`);
  if (data.pickupTime) lines.push(`Preferred pickup time: ${data.pickupTime}`);
  lines.push(`Passengers: ${data.passengers}`);
  lines.push(`Pickup location: ${data.pickup}`);
  lines.push(`Destination: ${data.destination}`);
  if (data.vehicle) lines.push(`Vehicle preference: ${data.vehicle}`);
  if (data.message) lines.push(`Additional requirements: ${data.message}`);
  lines.push("", "Please check availability and send a written quotation.");
  return lines.join("\n");
}

export function ContactEnquiryForm({ serviceOptions, vehicleOptions }: Props) {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const [error, setError] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const fd = new FormData(form);
    const data: Record<string, string> = {};
    for (const [key, value] of fd.entries()) {
      data[key] = String(value).trim();
    }

    const required = ["name", "phone", "service", "travelDate", "passengers", "pickup", "destination"] as const;
    const missing = required.filter((k) => !data[k]);
    if (missing.length > 0) {
      setError("Please fill in all required fields before sending.");
      return;
    }

    const href = whatsappHref(buildMessage(data));
    if (!href) {
      setError("WhatsApp is currently unavailable. Please call or email us.");
      return;
    }

    window.open(href, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <p className="text-xs leading-5 text-slate-500">
        Required fields are marked with <span aria-hidden="true">*</span>. Once you submit, your enquiry will open in WhatsApp with all details filled in.
      </p>

      {error ? (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800">
          {error}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className={labelClass}>Full name <span aria-hidden="true">*</span></label>
          <input id={id("name")} name="name" type="text" required minLength={2} maxLength={80} autoComplete="name" className={inputClass} />
        </div>
        <div>
          <label htmlFor={id("phone")} className={labelClass}>Phone / WhatsApp <span aria-hidden="true">*</span></label>
          <input id={id("phone")} name="phone" type="tel" required inputMode="tel" maxLength={30} autoComplete="tel" placeholder="+977 ..." className={inputClass} />
        </div>
        <div>
          <label htmlFor={id("email")} className={labelClass}>Email <span className="font-normal text-slate-500">(optional)</span></label>
          <input id={id("email")} name="email" type="email" maxLength={120} autoComplete="email" className={inputClass} />
        </div>
        <div>
          <label htmlFor={id("service")} className={labelClass}>Service <span aria-hidden="true">*</span></label>
          <select id={id("service")} name="service" required defaultValue="" className={inputClass}>
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={id("travelDate")} className={labelClass}>Travel date <span aria-hidden="true">*</span></label>
          <input id={id("travelDate")} name="travelDate" type="date" required className={inputClass} />
        </div>
        <div>
          <label htmlFor={id("pickupTime")} className={labelClass}>Preferred pickup time <span className="font-normal text-slate-500">(optional)</span></label>
          <input id={id("pickupTime")} name="pickupTime" type="time" className={inputClass} />
        </div>
        <div>
          <label htmlFor={id("passengers")} className={labelClass}>Passengers <span aria-hidden="true">*</span></label>
          <input id={id("passengers")} name="passengers" type="number" required min={1} max={50} defaultValue={1} inputMode="numeric" className={inputClass} />
        </div>
        <div>
          <label htmlFor={id("vehicle")} className={labelClass}>Vehicle preference <span className="font-normal text-slate-500">(optional)</span></label>
          <select id={id("vehicle")} name="vehicle" defaultValue="" className={inputClass}>
            <option value="">No preference</option>
            {vehicleOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor={id("pickup")} className={labelClass}>Pickup location <span aria-hidden="true">*</span></label>
          <input id={id("pickup")} name="pickup" type="text" required minLength={2} maxLength={120} placeholder="Hotel, home, airport or city" className={inputClass} />
        </div>
        <div>
          <label htmlFor={id("destination")} className={labelClass}>Destination <span aria-hidden="true">*</span></label>
          <input id={id("destination")} name="destination" type="text" required minLength={2} maxLength={120} placeholder="City, hotel or region" className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={id("message")} className={labelClass}>Additional requirements <span className="font-normal text-slate-500">(optional)</span></label>
          <textarea id={id("message")} name="message" maxLength={2000} rows={4} placeholder="Luggage, child seat, flight number, stops, return journey..." className={textareaClass} />
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-6 text-sm font-bold text-white transition-colors hover:bg-[#188247] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          Send Enquiry on WhatsApp
        </button>
        <p className="text-xs leading-5 text-slate-500">
          <Send className="mr-1 inline h-3.5 w-3.5" aria-hidden="true" />
          Your details will open in WhatsApp ready to send.
        </p>
      </div>
    </form>
  );
}
