"use client";

import { Bubble } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { BubblePoint } from "@/lib/types";

ChartJS.register(LinearScale, PointElement, Tooltip, Legend);

export function ClientsBubble({ points }: { points: BubblePoint[] }) {
  const data = {
    datasets: points.map((p, idx) => ({
      label: `Group ${idx + 1}`,
      data: [{ x: p.x, y: p.y, r: p.r }],
      backgroundColor: p.color,
    })),
  };
  const options = {
    plugins: { legend: { display: false } },
    scales: { x: { display: false }, y: { display: false } },
    maintainAspectRatio: false as const,
  };

  return (
    <div className="card p-4" style={{ minHeight: 300 }}>
      <div className="font-semibold mb-2">Clients</div>
      <div className="h-[240px]">
        <Bubble data={data} options={options} />
      </div>
    </div>
  );
}


