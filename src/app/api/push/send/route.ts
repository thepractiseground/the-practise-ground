import { NextResponse } from "next/server";
import { pushConfigured, allSubscriptions, sendEmptyPush, deleteSubscription } from "@/lib/push-server";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const STALE_MS = 180 * 86400000; // forget devices not refreshed for 180 days

/** Weekly reminder, run by Vercel Cron (see vercel.json). */
export async function GET(req: Request) {
  if (!process.env.CRON_SECRET || req.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  if (!pushConfigured() || (process.env.NEXT_PUBLIC_PUSH_ENABLED ?? "").trim() !== "1") return NextResponse.json({ ok: false, reason: "disabled" });
  const subs = await allSubscriptions();
  let sent = 0, removed = 0, failed = 0;
  for (const s of subs) {
    if (Date.now() - s.ts > STALE_MS) { await deleteSubscription(s.endpoint); removed++; continue; }
    try {
      const status = await sendEmptyPush(s.endpoint);
      if (status === 404 || status === 410) { await deleteSubscription(s.endpoint); removed++; }
      else if (status >= 200 && status < 300) sent++;
      else failed++;
    } catch { failed++; }
  }
  return NextResponse.json({ ok: true, total: subs.length, sent, removed, failed });
}
