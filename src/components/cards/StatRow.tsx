import { StatCardData } from "@/lib/types";

export function StatRow({ stats }: { stats: StatCardData[] }) {
  return (
    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
      {stats.map((s) => (
        <div key={s.key} className="card p-3">
          <div className="flex items-center justify-between">
            <div className="text-sm text-[var(--muted)]">{s.label}</div>
            <button className="text-[var(--brand-red)] text-[10px] border border-[var(--brand-red)] rounded px-2 py-0.5 h-6">View Report</button>
          </div>
          <div className="mt-2 text-lg font-semibold">{s.amountInINR.toFixed(2)} INR</div>
        </div>
      ))}
    </div>
  );
}


