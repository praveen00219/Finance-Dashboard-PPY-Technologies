"use client";

import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
} from "chart.js";
import { MonthlyMisData } from "@/lib/types";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export function MonthlyMis({ source }: { source: MonthlyMisData }) {
  const data = {
    labels: source.labels,
    datasets: source.lines.map((l) => ({
      label: l.name,
      data: l.values,
      borderColor: l.color,
      backgroundColor: l.color,
      fill: false,
      tension: 0.4,
      pointRadius: 2,
    })),
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { display: false } },
    },
  };

  return (
    <div className="card p-4" style={{ minHeight: 300 }}>
      <div className="font-semibold mb-2">MONTHLY MIS</div>
      <div className="h-[240px]">
        <Line data={data} options={options} />
      </div>
    </div>
  );
}


