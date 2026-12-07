/**
 * Server side of the anonymous weekly reminders.
 * Stores only: push endpoint (a random URL the browser makes), topics, and
 * the date it was saved. No names, emails, phone numbers or IP addresses.
 * Needs env: KV_REST_API_URL, KV_REST_API_TOKEN (Upstash Redis),
 * VAPID_PUBLIC_KEY (= NEXT_PUBLIC_VAPID_PUBLIC_KEY), VAPID_PRIVATE_KEY, CRON_SECRET.
 */
import { createPrivateKey, sign } from "node:crypto";

const HASH = "push:subs";
const ALLOWED_PUSH_HOSTS = [/^fcm\.googleapis\.com$/, /^updates\.push\.services\.mozilla\.com$/, /\.push\.apple\.com$/, /\.notify\.windows\.com$/];
export const TOPIC_RE = /^[a-z0-9-]{1,48}$/;

const REDIS_URL = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const REDIS_TOKEN = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

export function pushConfigured(): boolean {
  return !!(REDIS_URL() && REDIS_TOKEN() && process.env.VAPID_PRIVATE_KEY && (process.env.VAPID_PUBLIC_KEY || process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY));
}

export function validEndpoint(endpoint: unknown): endpoint is string {
  if (typeof endpoint !== "string" || endpoint.length > 1000) return false;
  try {
    const u = new URL(endpoint);
    return u.protocol === "https:" && ALLOWED_PUSH_HOSTS.some((re) => re.test(u.hostname));
  } catch {
    return false;
  }
}

async function redis(cmd: (string | number)[]): Promise<unknown> {
  const res = await fetch(REDIS_URL() as string, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN()}`, "content-type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`redis ${res.status}`);
  return ((await res.json()) as { result: unknown }).result;
}

export async function saveSubscription(endpoint: string, topics: string[]) {
  await redis(["HSET", HASH, endpoint, JSON.stringify({ topics, ts: Date.now() })]);
}

export async function deleteSubscription(endpoint: string) {
  await redis(["HDEL", HASH, endpoint]);
}

export async function allSubscriptions(): Promise<{ endpoint: string; topics: string[]; ts: number }[]> {
  const flat = (await redis(["HGETALL", HASH])) as string[] | null;
  const out: { endpoint: string; topics: string[]; ts: number }[] = [];
  for (let i = 0; flat && i < flat.length; i += 2) {
    try {
      const v = JSON.parse(flat[i + 1]) as { topics: string[]; ts: number };
      out.push({ endpoint: flat[i], ...v });
    } catch {
      /* skip bad row */
    }
  }
  return out;
}

function b64url(buf: Buffer): string {
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function vapidJwt(audience: string): string {
  const pub = Buffer.from((process.env.VAPID_PUBLIC_KEY || process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY) as string, "base64url");
  const key = createPrivateKey({
    key: { kty: "EC", crv: "P-256", d: process.env.VAPID_PRIVATE_KEY as string, x: b64url(pub.subarray(1, 33)), y: b64url(pub.subarray(33, 65)) },
    format: "jwk",
  });
  const header = b64url(Buffer.from(JSON.stringify({ typ: "JWT", alg: "ES256" })));
  const body = b64url(Buffer.from(JSON.stringify({ aud: audience, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: "https://www.thepractiseground.in" })));
  const sig = sign("sha256", Buffer.from(`${header}.${body}`), { key, dsaEncoding: "ieee-p1363" });
  return `${header}.${body}.${b64url(sig)}`;
}

/** Send one empty (payload-free) push. Returns the push service's HTTP status. */
export async function sendEmptyPush(endpoint: string): Promise<number> {
  const aud = new URL(endpoint).origin;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `vapid t=${vapidJwt(aud)}, k=${process.env.VAPID_PUBLIC_KEY || process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY}`,
      TTL: "86400",
      Urgency: "normal",
      "Content-Length": "0",
    },
  });
  return res.status;
}
