import { NextResponse } from "next/server";
import { checkCredentials } from "@/lib/auth";
import { createSession, SESSION_COOKIE, sessionMaxAge } from "@/lib/session";

const attempts = new Map<string, { n: number; t: number }>();

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || "local";
  const a = attempts.get(ip);
  if (a && a.n >= 8 && Date.now() - a.t < 10 * 60 * 1000) {
    return NextResponse.json({ error: "Too many attempts. Try again in 10 minutes." }, { status: 429 });
  }
  const { email, password } = await req.json().catch(() => ({}));
  if (!email || !password || !(await checkCredentials(String(email), String(password)))) {
    attempts.set(ip, { n: (a?.n || 0) + 1, t: Date.now() });
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }
  attempts.delete(ip);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSession(String(email)), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production" && !process.env.ALLOW_HTTP_ADMIN,
    path: "/",
    maxAge: sessionMaxAge,
  });
  return res;
}
