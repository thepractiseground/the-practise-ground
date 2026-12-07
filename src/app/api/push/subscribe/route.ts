import { NextResponse } from "next/server";
import { pushConfigured, validEndpoint, saveSubscription, deleteSubscription, TOPIC_RE } from "@/lib/push-server";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (!pushConfigured()) return NextResponse.json({ ok: false }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { endpoint?: unknown; topics?: unknown } | null;
  const topics = Array.isArray(body?.topics) ? body.topics.filter((t): t is string => typeof t === "string" && TOPIC_RE.test(t)).slice(0, 10) : [];
  if (!validEndpoint(body?.endpoint) || topics.length === 0) return NextResponse.json({ ok: false }, { status: 400 });
  await saveSubscription(body.endpoint as string, topics);
  return NextResponse.json({ ok: true });
}

export async function DELETE(req: Request) {
  if (!pushConfigured()) return NextResponse.json({ ok: false }, { status: 503 });
  const body = (await req.json().catch(() => null)) as { endpoint?: unknown } | null;
  if (!validEndpoint(body?.endpoint)) return NextResponse.json({ ok: false }, { status: 400 });
  await deleteSubscription(body.endpoint as string);
  return NextResponse.json({ ok: true });
}
