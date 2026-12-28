"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpDown,
  CalendarDays,
  Clock,
  MapPin,
  Navigation,
  Plus,
} from "lucide-react";
import { whatsappHref } from "@/data/site";

type RideType = "airport" | "outstation" | "hourly";
type TripChoice = "one-way" | "round-trip" | "pickup" | "drop";
type Period = "AM" | "PM";

const rideTabs: { id: RideType; label: string }[] = [
  { id: "airport", label: "Airport Rides" },
  { id: "outstation", label: "Outstation" },
  { id: "hourly", label: "Hourly Rentals" },
];

const airportTerminals = [
  "TIA Domestic Terminal",
  "TIA International Terminal",
  "Pokhara Airport",
] as const;

const hourlyPackages = [
  "1 Hour",
  "2 Hours",
  "3 Hours",
  "4 Hours",
  "5 Hours",
  "6 Hours",
  "8 Hours",
  "10 Hours",
  "12 Hours",
] as const;

const hours = Array.from({ length: 12 }, (_, index) =>
  String(index + 1).padStart(2, "0"),
);
const minutes = ["00", "15", "30", "45"];

const inputClass =
  "peer h-[3.6rem] w-full rounded-r-[10px] border border-[#E4ECF1] bg-white px-3 pt-5 pb-1 text-[15px] font-medium text-[#143A77] outline-none transition-shadow focus:border-[#3476E1] focus:ring-[3px] focus:ring-[#3476E1]/10";
const selectClass =
  "h-[3.6rem] w-full appearance-none rounded-r-[10px] border border-[#E4ECF1] bg-white px-3 pt-5 pb-1 text-[15px] font-medium text-[#143A77] outline-none transition-shadow focus:border-[#3476E1] focus:ring-[3px] focus:ring-[#3476E1]/10";
const iconBoxClass =
  "flex w-11 shrink-0 items-center justify-center rounded-l-[10px] border border-r-0 border-[#E4ECF1] bg-white text-[#2561c4]";
const floatingLabelClass =
  "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[14px] text-[#5B6472] transition-all duration-150 peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-[10px] peer-focus:font-semibold peer-focus:text-[#2561c4] peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:translate-y-0 peer-[:not(:placeholder-shown)]:text-[10px] peer-[:not(:placeholder-shown)]:font-semibold peer-[:not(:placeholder-shown)]:text-[#2561c4]";
const selectLabelClass =
  "pointer-events-none absolute left-3 top-2 text-[10px] font-semibold text-[#2561c4]";

const dateLabelClass =
  "pointer-events-none absolute left-3 top-2 text-[10px] font-semibold text-[#2561c4]";

const timeSelectClass =
  "h-9 min-w-0 flex-1 rounded-[8px] border border-[#e5e7eb] bg-white px-2 text-center text-[15px] font-semibold tabular-nums text-[#1f2937] shadow-[0_1px_2px_rgba(15,23,42,0.05)] outline-none focus:border-[#3476E1] focus:ring-[3px] focus:ring-[#3476E1]/20";

function defaultTimePlusOneHour(): { hour: string; minute: string; period: Period } {
  const time = new Date(Date.now() + 60 * 60 * 1000);
  let hour = time.getHours() % 12;
  if (hour === 0) hour = 12;
  const mins = time.getMinutes();
  const snapped = Math.round(mins / 15) * 15;
  const minute = snapped === 60 ? "00" : String(snapped).padStart(2, "0");
  const adjusted = new Date(time);
  if (snapped === 60) adjusted.setHours(adjusted.getHours() + 1);
  const finalHour24 = adjusted.getHours();
  let finalHour = finalHour24 % 12;
  if (finalHour === 0) finalHour = 12;
  return {
    hour: String(finalHour).padStart(2, "0"),
    minute,
    period: finalHour24 >= 12 ? "PM" : "AM",
  };
}

function buildInquiryMessage(input: {
  rideType: RideType;
  tripChoice: TripChoice;
  pickup: string;
  drop: string;
  stop: string;
  date: string;
  time: string;
  hourlyPackage: string;
}): string {
  const serviceLabel =
    input.rideType === "airport"
      ? input.tripChoice === "drop"
        ? "Airport drop"
        : "Airport pickup"
      : input.rideType === "hourly"
        ? "Hourly / city rental"
        : input.tripChoice === "round-trip"
          ? "Multi-City / Round Trip"
          : "One Way";

  const lines = [
    "Hello Majestic Rentals, I would like to request a written quotation.",
    `Service: ${serviceLabel}`,
    `Pickup Location: ${input.pickup.trim() || "To be confirmed"}`,
  ];

  if (input.rideType === "hourly") {
    lines.push(`Package: ${input.hourlyPackage || "To be confirmed"}`);
  } else {
    if (input.tripChoice === "round-trip" && input.stop.trim()) {
      lines.push(`Stop: ${input.stop.trim()}`);
    }
    lines.push(`Drop / End Location: ${input.drop.trim() || "To be confirmed"}`);
  }

  lines.push(`Date of departure: ${input.date || "Flexible"}`);
  lines.push(`Time of departure: ${input.time || "Flexible"}`);
  lines.push("Please let me know vehicle availability and the included terms.");

  return lines.join("\n");
}

const defaultDate = () => new Date().toISOString().slice(0, 10);

export function QuickInquiryCard() {
  const [rideType, setRideType] = useState<RideType>("outstation");
  const [tripChoice, setTripChoice] = useState<TripChoice>("one-way");
  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [stop, setStop] = useState("");
  const [hourlyPackage, setHourlyPackage] = useState("");
  const [date, setDate] = useState("");
  const [hour, setHour] = useState("");
  const [minute, setMinute] = useState("");
  const [period, setPeriod] = useState<Period>("PM");

  useEffect(() => {
    const id = setTimeout(() => {
      setDate(defaultDate());
      const time = defaultTimePlusOneHour();
      setHour(time.hour);
      setMinute(time.minute);
      setPeriod(time.period);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const time = hour && minute ? `${hour}:${minute} ${period}` : "";
  const whatsapp = whatsappHref(
    buildInquiryMessage({
      rideType,
      tripChoice,
      pickup,
      drop,
      stop,
      date,
      time,
      hourlyPackage,
    }),
  );

  const isAirport = rideType === "airport";
  const isHourly = rideType === "hourly";
  const isRoundTrip = rideType === "outstation" && tripChoice === "round-trip";
  const airportIsPickup = isAirport && tripChoice === "pickup";
  const airportIsDrop = isAirport && tripChoice === "drop";

  const tripOptions =
    rideType === "airport"
      ? [
          { id: "pickup" as const, label: "Pickup from Airport" },
          { id: "drop" as const, label: "Drop to Airport" },
        ]
      : [
          { id: "one-way" as const, label: "One Way" },
          { id: "round-trip" as const, label: "Multi-City / Round Trip" },
        ];

  const dropLabel = airportIsDrop
    ? "Drop to Airport"
    : isRoundTrip
      ? "End Location"
      : "Drop Location";

  return (
    <div className="relative mx-auto w-full max-w-[600px] overflow-hidden rounded-[20px] bg-white shadow-[0_14px_38px_-16px_rgba(20,58,119,0.22),0_2px_10px_rgba(20,58,119,0.06)]">
      <div
        aria-hidden="true"
        className="absolute inset-x-3 top-0 h-1 rounded-b-[3px] bg-gradient-to-r from-[#3476E1] to-[#FC4F01]"
      />
      <div className="p-5 sm:p-7">
        <ul
          role="tablist"
          aria-label="Rental type"
          className="flex gap-1 rounded-[14px] bg-[#F2F3F5] p-[5px]"
        >
          {rideTabs.map((tab) => {
            const active = rideType === tab.id;
            return (
              <li key={tab.id} role="presentation" className="flex-1">
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setRideType(tab.id);
                    if (tab.id === "airport") setTripChoice("pickup");
                    else if (tab.id === "outstation") setTripChoice("one-way");
                  }}
                  className={`w-full rounded-[10px] px-2 py-2.5 text-center text-[11px] font-bold uppercase tracking-[0.02em] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3476E1] sm:text-[13px] ${
                    active
                      ? "bg-white text-[#143A77] shadow-[0_3px_10px_rgba(20,58,119,0.12)]"
                      : "text-[#5B6472] hover:bg-[#143A77]/[0.06] hover:text-[#143A77]"
                  }`}
                >
                  {tab.label}
                </button>
              </li>
            );
          })}
        </ul>

        {rideType === "outstation" || isAirport ? (
          <div
            className="mt-3 grid grid-cols-2 gap-2"
            aria-label={isAirport ? "Airport trip type" : "Trip pattern"}
          >
            {tripOptions.map((option) => {
              const active = tripChoice === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setTripChoice(option.id)}
                  className={`min-h-[38px] rounded-[11px] border px-2 text-[13px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3476E1] ${
                    active
                      ? "border-[#2561c4] bg-[#2561c4] text-white shadow-[0_7px_16px_rgba(37,97,196,0.24)]"
                      : "border-[#dbe5ef] bg-white text-[#111827] shadow-[0_5px_13px_rgba(22,34,51,0.04)] hover:border-[#b9cce2] hover:bg-[#f3f7fb]"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        ) : null}

        <div className="mt-4 space-y-2">
          <div className="relative flex items-stretch">
            <span className={iconBoxClass} aria-hidden="true">
              <MapPin className="h-[18px] w-[18px]" />
            </span>
            <div className="relative flex-1">
              {airportIsPickup ? (
                <>
                  <select
                    id="quick-pickup"
                    value={pickup}
                    onChange={(event) => setPickup(event.target.value)}
                    className={selectClass}
                  >
                    <option value="">Select airport</option>
                    {airportTerminals.map((terminal) => (
                      <option key={terminal} value={terminal}>
                        {terminal}
                      </option>
                    ))}
                  </select>
                  <label htmlFor="quick-pickup" className={selectLabelClass}>
                    Pickup from Airport
                  </label>
                </>
              ) : (
                <>
                  <input
                    id="quick-pickup"
                    type="text"
                    value={pickup}
                    onChange={(event) => setPickup(event.target.value)}
                    placeholder=" "
                    autoComplete="off"
                    className={inputClass}
                  />
                  <label htmlFor="quick-pickup" className={floatingLabelClass}>
                    Pickup Location
                  </label>
                </>
              )}
            </div>
            {!isHourly ? (
              <button
                type="button"
                onClick={() => {
                  setPickup(drop);
                  setDrop(pickup);
                }}
                aria-label="Swap pickup and drop locations"
                className="ml-2 inline-flex w-10 shrink-0 items-center justify-center rounded-full bg-[#f4f7fa] text-[#2561c4] shadow-[0_2px_6px_rgba(20,58,119,0.12)] transition-transform hover:rotate-180 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3476E1]"
              >
                <ArrowUpDown className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {isRoundTrip ? (
            <div className="flex items-stretch">
              <span className={iconBoxClass} aria-hidden="true">
                <Plus className="h-[18px] w-[18px]" />
              </span>
              <div className="relative flex-1">
                <input
                  id="quick-stop"
                  type="text"
                  value={stop}
                  onChange={(event) => setStop(event.target.value)}
                  placeholder=" "
                  autoComplete="off"
                  className={inputClass}
                />
                <label htmlFor="quick-stop" className={floatingLabelClass}>
                  Add Stop (optional)
                </label>
              </div>
            </div>
          ) : null}

          {isHourly ? (
            <div className="flex items-stretch">
              <span className={iconBoxClass} aria-hidden="true">
                <Clock className="h-[18px] w-[18px]" />
              </span>
              <div className="relative flex-1">
                <select
                  id="quick-package"
                  value={hourlyPackage}
                  onChange={(event) => setHourlyPackage(event.target.value)}
                  className={selectClass}
                >
                  <option value="">Select hours</option>
                  {hourlyPackages.map((pkg) => (
                    <option key={pkg} value={pkg}>
                      {pkg}
                    </option>
                  ))}
                </select>
                <label htmlFor="quick-package" className={selectLabelClass}>
                  Rental Hours
                </label>
              </div>
            </div>
          ) : (
            <div className="flex items-stretch">
              <span className={iconBoxClass} aria-hidden="true">
                <Navigation className="h-[18px] w-[18px]" />
              </span>
              <div className="relative flex-1">
                {airportIsDrop ? (
                  <>
                    <select
                      id="quick-drop"
                      value={drop}
                      onChange={(event) => setDrop(event.target.value)}
                      className={selectClass}
                    >
                      <option value="">Select airport</option>
                      {airportTerminals.map((terminal) => (
                        <option key={terminal} value={terminal}>
                          {terminal}
                        </option>
                      ))}
                    </select>
                    <label htmlFor="quick-drop" className={selectLabelClass}>
                      Drop to Airport
                    </label>
                  </>
                ) : (
                  <>
                    <input
                      id="quick-drop"
                      type="text"
                      value={drop}
                      onChange={(event) => setDrop(event.target.value)}
                      placeholder=" "
                      autoComplete="off"
                      className={inputClass}
                    />
                    <label htmlFor="quick-drop" className={floatingLabelClass}>
                      {dropLabel}
                    </label>
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex items-stretch">
            <span className={iconBoxClass} aria-hidden="true">
              <CalendarDays className="h-[18px] w-[18px]" />
            </span>
            <div className="relative flex-1">
              <input
                id="quick-date"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className={inputClass}
              />
              <label htmlFor="quick-date" className={dateLabelClass}>
                Date of departure
              </label>
            </div>
          </div>

          <div className="relative flex items-stretch">
            <span className={iconBoxClass} aria-hidden="true">
              <Clock className="h-[18px] w-[18px]" />
            </span>
            <div className="relative flex-1 rounded-r-[10px] border border-[#E4ECF1] bg-white px-2 pb-1.5 pt-5">
              <span className={dateLabelClass}>Time of departure</span>
              <div className="flex items-center gap-1 rounded-[12px] bg-[#F2F3F5] p-1">
                <select
                  aria-label="Departure hour"
                  value={hour}
                  onChange={(event) => setHour(event.target.value)}
                  className={timeSelectClass}
                >
                  <option value="">--</option>
                  {hours.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
                <span
                  aria-hidden="true"
                  className="shrink-0 text-[1.05rem] font-bold leading-none text-[#4b5563]"
                >
                  :
                </span>
                <select
                  aria-label="Departure minute"
                  value={minute}
                  onChange={(event) => setMinute(event.target.value)}
                  className={timeSelectClass}
                >
                  <option value="">--</option>
                  {minutes.map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
                <div
                  role="group"
                  aria-label="AM or PM"
                  className="flex shrink-0 gap-[2px] rounded-[8px] bg-[#e5e7eb] p-[2px]"
                >
                  {(["AM", "PM"] as const).map((option) => (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={period === option}
                      onClick={() => setPeriod(option)}
                      className={`h-8 min-w-[40px] rounded-[6px] px-2 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3476E1] ${
                        period === option
                          ? "bg-[#2561c4] text-white shadow-[0_1px_3px_rgba(15,23,42,0.2)]"
                          : "bg-transparent text-[#4b5563] hover:text-[#1f2937]"
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-5 text-center">
          {whatsapp ? (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get a Quote on WhatsApp"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-br from-[#cc3c00] to-[#b23300] px-8 py-2.5 text-lg font-semibold tracking-[0.03em] text-white shadow-[0_10px_22px_-8px_rgba(252,79,1,0.55)] transition-transform hover:-translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#143A77] focus-visible:ring-offset-2"
            >
              Get a Quote
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
}
