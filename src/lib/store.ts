import "server-only";
import { promises as fs } from "fs";
import path from "path";

/**
 * Tiny key/value storage adapter.
 *  - Default: JSON files in ./data (perfect for VPS, cPanel Node, Docker, local).
 *  - If UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN are set: Upstash Redis
 *    (required on Vercel / serverless where the filesystem is read-only).
 */

const DATA_DIR = process.env.DATA_DIR || path.join(process.cwd(), "data");
const REDIS_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const REDIS_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const PREFIX = "abp:";

export const storageMode = REDIS_URL && REDIS_TOKEN ? "redis" : "file";

async function redis(cmd: (string | number)[]) {
  const res = await fetch(REDIS_URL!, {
    method: "POST",
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, "Content-Type": "application/json" },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis error ${res.status}`);
  const json = await res.json();
  return json.result;
}

function safe(key: string) {
  return key.replace(/[^a-z0-9_.-]/gi, "_");
}

export async function readJSON<T>(key: string): Promise<T | null> {
  if (storageMode === "redis") {
    const v = await redis(["GET", PREFIX + key]);
    return v ? (JSON.parse(v) as T) : null;
  }
  try {
    const raw = await fs.readFile(path.join(DATA_DIR, safe(key) + ".json"), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function writeJSON(key: string, value: unknown) {
  const data = JSON.stringify(value);
  if (storageMode === "redis") {
    await redis(["SET", PREFIX + key, data]);
    return;
  }
  await fs.mkdir(DATA_DIR, { recursive: true });
  const file = path.join(DATA_DIR, safe(key) + ".json");
  const tmp = file + ".tmp";
  await fs.writeFile(tmp, JSON.stringify(value, null, 2), "utf8");
  await fs.rename(tmp, file);
}

/* ---------------- media (uploaded images) ---------------- */

export async function saveMedia(name: string, buf: Buffer, type: string) {
  if (storageMode === "redis") {
    await redis(["SET", PREFIX + "media:" + name, JSON.stringify({ type, data: buf.toString("base64") })]);
    return;
  }
  const dir = path.join(DATA_DIR, "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, safe(name)), buf);
}

export async function loadMedia(name: string): Promise<{ type: string; data: Buffer } | null> {
  if (storageMode === "redis") {
    const v = await redis(["GET", PREFIX + "media:" + name]);
    if (!v) return null;
    const j = JSON.parse(v);
    return { type: j.type, data: Buffer.from(j.data, "base64") };
  }
  try {
    const data = await fs.readFile(path.join(DATA_DIR, "uploads", safe(name)));
    return { type: mimeFromName(name), data };
  } catch {
    return null;
  }
}

export function mimeFromName(name: string) {
  const ext = name.split(".").pop()?.toLowerCase();
  return (
    {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      gif: "image/gif",
      svg: "image/svg+xml",
      ico: "image/x-icon",
      avif: "image/avif",
    } as Record<string, string>
  )[ext || ""] || "application/octet-stream";
}
