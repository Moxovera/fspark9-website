import { NextResponse } from "next/server";
import type { QuickCheckKindKey, QuickCheckSubmission } from "@/types/content";

/**
 * Ön Kontrol sonucu (talimat §7.5). Kişiyi Kit'e yazar: abone (yoksa açılır,
 * varsa alanları güncellenir), `on-kontrol` ve `on-kontrol-{tür}` etiketleri,
 * dört özel alan. Bülten formuna eklemez; sonuç mailini Kit'teki otomasyon
 * (`on-kontrol` etiketi) gönderir.
 *
 * Anahtar sadece sunucuda: KIT_API_KEY (Kit v4, NEXT_PUBLIC_ öneki yok).
 * Oran sınırı: IP başına dakikada 5 istek. Bellekte tutulur, sunucu örneği
 * başına geçerli (Fluid Compute örneği tekrar kullanır; kötüye kullanımı
 * yavaşlatmak için yeterli).
 */

const KIT_API = "https://api.kit.com/v4";
const KINDS: readonly QuickCheckKindKey[] = ["fintech", "bank", "company"];
const LOCALES = ["en", "tr"] as const;
const FIELD_KEYS = ["quick_check_kind", "quick_check_total", "quick_check_weakest", "quick_check_locale"] as const;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const WINDOW_MS = 60_000;
const LIMIT = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
  return recent.length > LIMIT;
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
}

function parse(body: unknown): QuickCheckSubmission | null {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  const email = typeof b.email === "string" ? b.email.trim() : "";
  if (!email || email.length > 254 || !EMAIL.test(email)) return null;
  if (!LOCALES.includes(b.locale as (typeof LOCALES)[number])) return null;
  if (!KINDS.includes(b.kind as QuickCheckKindKey)) return null;
  const scores = b.areaScores;
  if (!Array.isArray(scores) || scores.length !== 5 || !scores.every((s) => Number.isInteger(s) && s >= 0 && s <= 4)) return null;
  const total = (scores as number[]).reduce((sum, s) => sum + s, 0);
  if (b.total !== total) return null;
  const weakest = b.weakest;
  if (!Array.isArray(weakest) || weakest.length !== 3 || !weakest.every((w) => typeof w === "string" && w.length > 0 && w.length <= 120)) return null;
  return {
    email,
    locale: b.locale as QuickCheckSubmission["locale"],
    kind: b.kind as QuickCheckKindKey,
    total,
    areaScores: scores as number[],
    weakest: weakest as string[],
  };
}

async function kit<T>(key: string, path: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const res = await fetch(`${KIT_API}${path}`, {
    method: init?.method ?? "GET",
    headers: { "X-Kit-Api-Key": key, "Content-Type": "application/json", Accept: "application/json" },
    body: init?.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Kit ${init?.method ?? "GET"} ${path}: ${res.status}`);
  return (await res.json()) as T;
}

interface KitPage<T> {
  pagination?: { has_next_page?: boolean; end_cursor?: string | null };
  tags?: T[];
  custom_fields?: T[];
}

async function listAll<T>(key: string, path: string, prop: "tags" | "custom_fields"): Promise<T[]> {
  const out: T[] = [];
  let after: string | null | undefined;
  for (let i = 0; i < 20; i++) {
    const page = await kit<KitPage<T>>(key, `${path}?per_page=1000${after ? `&after=${encodeURIComponent(after)}` : ""}`);
    out.push(...(page[prop] ?? []));
    if (!page.pagination?.has_next_page) break;
    after = page.pagination.end_cursor;
  }
  return out;
}

// Etiket kimlikleri ve özel alanlar örnek başına bir kez çözülür.
const tagIds = new Map<string, number>();
let fieldsReady: Promise<void> | null = null;

async function ensureFields(key: string) {
  const existing = await listAll<{ key: string }>(key, "/custom_fields", "custom_fields");
  const have = new Set(existing.map((f) => f.key));
  for (const field of FIELD_KEYS) {
    if (!have.has(field)) await kit(key, "/custom_fields", { method: "POST", body: { label: field } });
  }
}

async function tagId(key: string, name: string): Promise<number> {
  const cached = tagIds.get(name);
  if (cached) return cached;
  const tags = await listAll<{ id: number; name: string }>(key, "/tags", "tags");
  for (const tag of tags) tagIds.set(tag.name, tag.id);
  const found = tagIds.get(name);
  if (found) return found;
  const created = await kit<{ tag: { id: number } }>(key, "/tags", { method: "POST", body: { name } });
  tagIds.set(name, created.tag.id);
  return created.tag.id;
}

export async function POST(request: Request) {
  if (rateLimited(clientIp(request))) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }
  const data = parse(body);
  if (!data) return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });

  const key = process.env.KIT_API_KEY;
  if (!key) {
    console.error("quick-check: KIT_API_KEY is not set");
    return NextResponse.json({ ok: false, error: "unavailable" }, { status: 503 });
  }

  try {
    fieldsReady ??= ensureFields(key).catch((err) => {
      fieldsReady = null;
      throw err;
    });
    await fieldsReady;

    await kit(key, "/subscribers", {
      method: "POST",
      body: {
        email_address: data.email,
        fields: {
          quick_check_kind: data.kind,
          quick_check_total: String(data.total),
          quick_check_weakest: data.weakest.join(", "),
          quick_check_locale: data.locale,
        },
      },
    });

    for (const name of ["on-kontrol", `on-kontrol-${data.kind}`]) {
      const id = await tagId(key, name);
      await kit(key, `/tags/${id}/subscribers`, { method: "POST", body: { email_address: data.email } });
    }
  } catch (err) {
    console.error("quick-check:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "kit" }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
