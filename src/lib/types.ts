export type TimeRangeKey = "3d" | "7d" | "10d" | "30d";

export interface SummaryCard {
  label: "AUM" | "SIP";
  value: number;
  unit: string; // e.g., Cr, Lakh
  momPercent: number; // month over month percent
}

export interface StatCardData {
  key: string;
  label: string;
  amountInINR: number;
}

export interface BubblePoint {
  x: number;
  y: number;
  r: number;
  color: string;
}

export interface SipBusinessData {
  labels: string[];
  bars: number[];
  line: number[];
}

export interface MonthlyMisData {
  labels: string[];
  lines: { name: string; values: number[]; color: string }[];
}

export interface DashboardData {
  summary: [SummaryCard, SummaryCard];
  stats: StatCardData[];
  clients: BubblePoint[];
  sipBusiness: SipBusinessData;
  monthlyMis: MonthlyMisData;
}

