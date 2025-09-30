"use client";

import { SummaryCard } from "@/lib/types";

export function SummaryCards({ data }: { data: [SummaryCard, SummaryCard] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {data.map((card) => (
        <div key={card.label} className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-[var(--muted)]">Current</div>
              <div className="text-2xl font-semibold">
                {card.label} {card.value} <span className="text-base font-normal">{card.unit}</span>
              </div>
              <div className={`text-xs mt-1 ${card.momPercent >= 0 ? "text-[var(--success)]" : "text-red-500"}`}>
                {card.momPercent >= 0 ? "+" : ""}{card.momPercent}% MoM
              </div>
            </div>
            <button className="text-[var(--brand-red)] text-xs border border-[var(--brand-red)] rounded px-2 py-1 h-7">View Report</button>
          </div>
        </div>
      ))}
    </div>
  );
}


