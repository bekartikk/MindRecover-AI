import { NextResponse } from "next/server";

import { getProjectBrain } from "@/lib/brain";
import { getRequestKey, rateLimit } from "@/lib/security/rate-limit";

export async function GET(request: Request) {
  const limiter = rateLimit(getRequestKey(request.headers), 30, 60_000);
  if (!limiter.allowed) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const brain = getProjectBrain();

  if (!brain) {
    return NextResponse.json({ error: "Brain data not ready" }, { status: 404 });
  }

  return NextResponse.json({
    brain,
    refreshedAt: new Date().toISOString()
  });
}
