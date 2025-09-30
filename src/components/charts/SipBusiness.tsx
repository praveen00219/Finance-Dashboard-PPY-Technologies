"use client";

import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Legend,
  Tooltip,
} from "chart.js";
import { SipBusinessData } from "@/lib/types";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  LineElement,
  PointElement,
  Legend,
  Tooltip
);

export function SipBusiness({ source }: { source: SipBusinessData }) {
  const data = {
    labels: source.labels,
    datasets: [
      {
        type: "bar" as const,
        label: "SIP Amount",
        backgroundColor: "#60a5fa",
        data: source.bars,
        yAxisID: "y",
        borderRadius: 6,
      },
      {
        type: "line" as const,
        label: "Count",
        borderColor: "#ef4444",
        backgroundColor: "#ef4444",
        data: source.line,
        yAxisID: "y1",
        tension: 0.4,
        pointRadius: 2,
      },
    ],
  };
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { position: "left" as const, grid: { display: false } },
      y1: { position: "right" as const, grid: { display: false } },
      x: { grid: { display: false } },
    },
  };

  return (
    <div className="card p-4" style={{ minHeight: 300 }}>
      <div className="font-semibold mb-2">SIP BUSINESS CHART</div>
      <div className="h-[240px]">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
}


