import { NextResponse } from "next/server";
import { checkCredentials, getAdminEmail, setCredentials, requireAdmin } from "@/lib/auth";

export async function GET() {
  return NextResponse.json({ email: await getAdminEmail() });
}

export async function POST(req: Request) {
  const me = await requireAdmin();
  if (!me) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { currentPassword, email, newPassword } = await req.json().catch(() => ({}));
  const currentEmail = await getAdminEmail();
  if (!(await checkCredentials(currentEmail, String(currentPassword || "")))) {
    return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
  }
  if (!newPassword || String(newPassword).length < 8) {
    return NextResponse.json({ error: "New password must be at least 8 characters." }, { status: 400 });
  }
  if (!email || !/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "Enter a valid email." }, { status: 400 });
  await setCredentials(String(email), String(newPassword));
  return NextResponse.json({ ok: true });
}
