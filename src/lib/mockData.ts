import { DashboardData, TimeRangeKey } from "./types";

const base: DashboardData = {
  summary: [
    { label: "AUM", value: 12.19, unit: "Cr", momPercent: 0.77 },
    { label: "SIP", value: 1.39, unit: "Lakh", momPercent: 0.0 },
  ],
  stats: [
    { key: "purchases", label: "Purchases", amountInINR: 0 },
    { key: "redemptions", label: "Redemptions", amountInINR: 0 },
    { key: "rejected", label: "Rej. Transactions", amountInINR: 0 },
    { key: "sipRejected", label: "SIP Rejections", amountInINR: 0 },
    { key: "newSip", label: "New SIP", amountInINR: 0 },
  ],
  clients: [
    { x: 10, y: 12, r: 30, color: "#22c55e" },
    { x: 18, y: 9, r: 20, color: "#ef4444" },
    { x: 4, y: 15, r: 50, color: "#f59e0b" },
    { x: 20, y: 3, r: 12, color: "#22d3ee" },
  ],
  sipBusiness: {
    labels: ["Mar", "Apr", "May", "Jun", "Jul"],
    bars: [2.2, 2.1, 2.0, 1.9, 1.9],
    line: [120, 112, 110, 105, 100],
  },
  monthlyMis: {
    labels: ["Mar", "Apr", "May", "Jun", "Jul"],
    lines: [
      { name: "Equity", values: [0.2, 0.35, 0.25, 0.4, 0.5], color: "#22c55e" },
      { name: "Debt", values: [0.1, 0.15, 0.2, 0.15, 0.2], color: "#60a5fa" },
      { name: "Hybrid", values: [0.05, 0.08, 0.12, 0.1, 0.15], color: "#f97316" },
    ],
  },
};

const ranges: Record<TimeRangeKey, DashboardData> = {
  "3d": base,
  "7d": {
    ...base,
    summary: [
      { label: "AUM", value: 12.31, unit: "Cr", momPercent: 1.02 },
      { label: "SIP", value: 1.45, unit: "Lakh", momPercent: 0.7 },
    ],
  },
  "10d": {
    ...base,
    summary: [
      { label: "AUM", value: 12.05, unit: "Cr", momPercent: 0.5 },
      { label: "SIP", value: 1.34, unit: "Lakh", momPercent: -0.2 },
    ],
  },
  "30d": {
    ...base,
    summary: [
      { label: "AUM", value: 12.9, unit: "Cr", momPercent: 2.2 },
      { label: "SIP", value: 1.62, unit: "Lakh", momPercent: 1.2 },
    ],
  },
};

export function getDashboard(range: TimeRangeKey): DashboardData {
  return ranges[range] ?? base;
}

