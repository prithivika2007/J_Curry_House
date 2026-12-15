import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE,
  createSessionToken,
  passwordMatchesForScope,
} from "@/lib/adminAuth";
import { ADMIN_ACCOUNTS, type AdminScope } from "@/lib/adminAccounts";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const branchId = (body.branchId || "all") as AdminScope;
  const password = String(body.password ?? "");

  if (!ADMIN_ACCOUNTS.some((a) => a.id === branchId)) {
    return NextResponse.json({ error: "Invalid branch selected" }, { status: 400 });
  }

  if (!passwordMatchesForScope(branchId, password)) {
    return NextResponse.json({ error: "Wrong password for selected branch" }, { status: 401 });
  }

  const res = NextResponse.json({
    ok: true,
    role: branchId === "all" ? "owner" : "branch",
    branchId,
  });

  res.cookies.set(ADMIN_COOKIE, createSessionToken(branchId), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 12 * 60 * 60,
  });

  return res;
}