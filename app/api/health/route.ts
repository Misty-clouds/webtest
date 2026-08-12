import { NextResponse } from "next/server";

// Two callers depend on this: the Docker HEALTHCHECK, which gates whether
// `clouds deploy` promotes the container, and Caddy's upstream check via the
// `health` path in clouds.yaml. Keep it dependency-free — it must answer even
// when everything downstream is broken, or a deploy stalls with no diagnosis.
export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "web",
    commit: process.env.GIT_COMMIT ?? "unknown",
    time: new Date().toISOString(),
  });
}
