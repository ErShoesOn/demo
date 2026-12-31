export type RateRow = {
  label: string;
  prices: [string, string, string];
};

export const valleyRateColumns = [
  "Service Type",
  "Sedan / EV",
  "SUV / 4WD",
  "Hiace Van (10–14 Seater)",
] as const;

export const valleyRates: RateRow[] = [
  {
    label: "TIA Airport Transfer (One-Way)",
    prices: ["From NPR 2,500", "From NPR 5,000", "From NPR 8,500"],
  },
  {
    label: "Half-Day Valley Hire (4 Hrs)",
    prices: ["From NPR 5,500", "From NPR 8,500", "From NPR 9,500"],
  },
  {
    label: "Full-Day Valley Sightseeing (8 Hrs)",
    prices: ["From NPR 7,500", "From NPR 12,000", "From NPR 13,500"],
  },
];

export const outstationRateColumns = [
  "Route",
  "Sedan / EV",
  "SUV / 4WD",
  "Hiace Van",
] as const;

export const outstationRates: RateRow[] = [
  {
    label: "Kathmandu – Pokhara",
    prices: ["From NPR 14,000", "From NPR 20,000", "From NPR 22,000"],
  },
  {
    label: "Kathmandu – Chitwan (Sauraha)",
    prices: ["From NPR 12,000", "From NPR 18,000", "From NPR 20,000"],
  },
  {
    label: "Kathmandu – Lumbini",
    prices: ["From NPR 18,000", "From NPR 26,000", "From NPR 28,000"],
  },
  {
    label: "Kathmandu – Nagarkot (Round Trip)",
    prices: ["From NPR 7,000", "From NPR 10,500", "From NPR 12,000"],
  },
];

export const rateNote =
  "Rates include vehicle, professional driver, and fuel. Final quotes vary slightly by exact pickup point, multi-day waiting, and seasonal fuel adjustments.";
