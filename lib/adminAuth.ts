import crypto from "crypto";
import { cookies } from "next/headers";
import { ADMIN_ACCOUNTS, type AdminScope } from "@/lib/adminAccounts";

export const ADMIN_COOKIE = "admin_session";

export interface AdminSession {
  role: "owner" | "branch";
  branchId: AdminScope;
  exp: number;
}

const secret = () => process.env.ADMIN_SESSION_SECRET || "";
const sign = (v: string) =>
  crypto.createHmac("sha256", secret()).update(v).digest("hex");

export function createSessionToken(branchId: AdminScope = "all") {
  const exp = Date.now() + 12 * 60 * 60 * 1000;
  const role = branchId === "all" ? "owner" : "branch";
  const payload = `${exp}.${role}.${branchId}`;
  return `${payload}.${sign(payload)}`;
}

export function parseSessionToken(token?: string): AdminSession | null {
  if (!token || !secret()) return null;
  const parts = token.split(".");
  if (parts.length !== 4) return null;

  const [expStr, role, branchId, sig] = parts;
  if (role !== "owner" && role !== "branch") return null;
  if (!ADMIN_ACCOUNTS.some((a) => a.id === branchId)) return null;

  const payload = `${expStr}.${role}.${branchId}`;
  const a = Buffer.from(sig);
  const b = Buffer.from(sign(payload));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp <= Date.now()) return null;

  return {
    role,
    branchId: branchId as AdminScope,
    exp,
  };
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const store = await cookies();
  return parseSessionToken(store.get(ADMIN_COOKIE)?.value);
}

export async function isAdmin() {
  return (await getAdminSession()) !== null;
}

export function passwordMatchesForScope(scope: AdminScope, input: string) {
  const envMap: Record<AdminScope, string | undefined> = {
    all: process.env.ADMIN_PASSWORD,
    "ho-kesavan-nagar": process.env.ADMIN_PASSWORD_KESAVAN,
    "bo-ukt-malai": process.env.ADMIN_PASSWORD_UKT,
    "bo-thillai-nagar": process.env.ADMIN_PASSWORD_THILLAI,
  };

  const expected = envMap[scope] || "";
  if (!expected || !input) return false;

  const h = (s: string) => crypto.createHash("sha256").update(s).digest();
  return crypto.timingSafeEqual(h(input), h(expected));
}