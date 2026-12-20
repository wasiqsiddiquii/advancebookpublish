import "server-only";
import { scryptSync, randomBytes, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { readJSON, writeJSON } from "./store";
import { SESSION_COOKIE, verifySession } from "./session";

type AuthRecord = { email: string; salt: string; hash: string };

const DEFAULT_EMAIL = process.env.ADMIN_EMAIL || "admin@advancebookpublish.com";
const DEFAULT_PASSWORD = process.env.ADMIN_PASSWORD || "ChangeMe@2026";

function hash(password: string, salt: string) {
  return scryptSync(password, salt, 64).toString("hex");
}

export async function checkCredentials(email: string, password: string) {
  const rec = await readJSON<AuthRecord>("auth");
  if (rec) {
    if (email.trim().toLowerCase() !== rec.email.toLowerCase()) return false;
    const a = Buffer.from(hash(password, rec.salt), "hex");
    const b = Buffer.from(rec.hash, "hex");
    return a.length === b.length && timingSafeEqual(a, b);
  }
  return email.trim().toLowerCase() === DEFAULT_EMAIL.toLowerCase() && password === DEFAULT_PASSWORD;
}

export async function getAdminEmail() {
  const rec = await readJSON<AuthRecord>("auth");
  return rec?.email || DEFAULT_EMAIL;
}

export async function setCredentials(email: string, password: string) {
  const salt = randomBytes(16).toString("hex");
  await writeJSON("auth", { email: email.trim(), salt, hash: hash(password, salt) });
}

export async function requireAdmin() {
  const store = await cookies();
  const email = await verifySession(store.get(SESSION_COOKIE)?.value);
  return email;
}
