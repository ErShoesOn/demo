import type { ReactNode } from "react";
import { SectionHeading } from "@/components/section-heading";
import {
  outstationRateColumns,
  outstationRates,
  rateNote,
  valleyRateColumns,
  valleyRates,
  type RateRow,
} from "@/data/rates";

type RateTablesProps = {
  showValley?: boolean;
  showOutstation?: boolean;
  highlightRow?: string;
  heading?: string;
  description?: string;
  extraNote?: string;
  className?: string;
  children?: ReactNode;
};

function RateTable({
  title,
  columns,
  rows,
  highlightRow,
}: {
  title: string;
  columns: readonly string[];
  rows: RateRow[];
  highlightRow?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-navy-100 bg-white shadow-[0_10px_28px_rgba(26,72,108,0.06)]">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="px-5 py-4 text-left text-base font-bold text-navy-950">
          {title}
        </caption>
        <thead className="bg-navy-950 text-white">
          <tr>
            {columns.map((column, index) => (
              <th
                key={column}
                scope="col"
                className={`px-5 py-4 text-xs font-bold uppercase tracking-[0.1em] ${
                  index === 0 ? "text-left" : "text-center"
                }`}
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-navy-100">
          {rows.map((row) => {
            const highlighted = highlightRow === row.label;
            return (
              <tr
                key={row.label}
                className={highlighted ? "bg-[#fff4ee]" : undefined}
              >
                <th
                  scope="row"
                  className="px-5 py-4 font-semibold text-navy-950"
                >
                  {row.label}
                </th>
                {row.prices.map((price) => (
                  <td
                    key={price}
                    className={`px-5 py-4 text-center font-semibold ${
                      highlighted ? "text-[#b23300]" : "text-[#143A77]"
                    }`}
                  >
                    {price}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function RateTables({
  showValley = true,
  showOutstation = true,
  highlightRow,
  heading = "Starting rates with a professional driver",
  description = "Indicative starting prices in Nepali rupees. Your written quotation confirms the exact vehicle, route and inclusions before you book.",
  extraNote,
  className = "bg-white py-16 sm:py-20",
  children,
}: RateTablesProps) {
  return (
    <section className={className}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Starting prices"
          title={heading}
          description={description}
        />

        <div className="mt-10 space-y-8">
          {showValley ? (
            <RateTable
              title="Kathmandu Valley & Airport Rates (With Driver)"
              columns={valleyRateColumns}
              rows={valleyRates}
            />
          ) : null}
          {showOutstation ? (
            <RateTable
              title="Popular Outstation Routes (One-Way Drop, Fuel & Driver Included)"
              columns={outstationRateColumns}
              rows={outstationRates}
              highlightRow={highlightRow}
            />
          ) : null}
        </div>

        <p className="mt-6 text-sm leading-7 text-slate-600">{rateNote}</p>
        {extraNote ? (
          <p className="mt-2 text-sm leading-7 text-slate-600">{extraNote}</p>
        ) : null}
        <p className="mt-2 text-xs leading-6 text-slate-500">
          Vehicle category availability is confirmed on inquiry.
        </p>
        {children}
      </div>
    </section>
  );
}
