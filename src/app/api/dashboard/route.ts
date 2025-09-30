import { NextRequest } from "next/server";
import { getDashboard } from "@/lib/mockData";
import { TimeRangeKey } from "@/lib/types";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const range = (searchParams.get("range") as TimeRangeKey) || "3d";
  const data = getDashboard(range);
  return Response.json({ range, data });
}

