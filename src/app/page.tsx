"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { SummaryCards } from "@/components/cards/SummaryCards";
import { StatRow } from "@/components/cards/StatRow";
import { ClientsBubble } from "@/components/charts/ClientsBubble";
import { SipBusiness } from "@/components/charts/SipBusiness";
import { MonthlyMis } from "@/components/charts/MonthlyMis";
import { Filters } from "@/components/Filters";
import { DashboardData, TimeRangeKey } from "@/lib/types";

export default function Home() {
  const [range, setRange] = useState<TimeRangeKey>("3d");
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch(`/api/dashboard?range=${range}`)
      .then((r) => r.json())
      .then((json) => {
        if (!cancelled) setData(json.data as DashboardData);
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [range]);

  return (
    <div>
      <Navbar />
      <div id="dashboard-root" className="container-app px-4 py-4">
        {data ? <SummaryCards data={data.summary} /> : <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="card h-[112px] animate-pulse" />
          <div className="card h-[112px] animate-pulse" />
        </div>}

        <Filters value={range} onChange={setRange} />

        {data ? <StatRow stats={data.stats} /> : <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {Array.from({length:5}).map((_,i)=> <div key={i} className="card h-[88px] animate-pulse" />)}
        </div>}

        {data ? (
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
            <ClientsBubble points={data.clients} />
            <SipBusiness source={data.sipBusiness} />
            <MonthlyMis source={data.monthlyMis} />
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="card h-[300px] animate-pulse" />
            <div className="card h-[300px] animate-pulse" />
            <div className="card h-[300px] animate-pulse" />
          </div>
        )}
        </div>
    </div>
  );
}
