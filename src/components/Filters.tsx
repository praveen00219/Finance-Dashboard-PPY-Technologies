"use client";

import { TimeRangeKey } from "@/lib/types";

const map: { label: string; key: TimeRangeKey }[] = [
  { label: "3 Days", key: "3d" },
  { label: "7 Days", key: "7d" },
  { label: "10 Days", key: "10d" },
  { label: "30 Days", key: "30d" },
];

export function Filters({ value, onChange }: { value: TimeRangeKey; onChange: (v: TimeRangeKey) => void }) {
  return (
    <div className="mt-4 flex items-center gap-2">
      {map.map((f) => (
        <button
          key={f.key}
          className={`h-8 px-3 rounded border text-sm ${value === f.key ? "bg-[var(--brand-red)] text-white border-[var(--brand-red)]" : "bg-white border-gray-200"}`}
          onClick={() => onChange(f.key)}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}


