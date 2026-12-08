import crypto from "crypto";
import { cookies } from "next/headers";
import { db } from "@/lib/db";
import { getCustomerSecret } from "@/lib/security";
import { incrWindow, getCount, clearKey } from "@/lib/ratelimit";

const sign = (id) => crypto.createHmac("sha256", getCustomerSecret()).update("customer:" + id).digest("hex");
export const customerCookie = (id) => `${id}.${sign(id)}`;

// Login kora customer ke ferot dey (na thakle null)
export async function getCustomer() {
  const v = cookies().get("cust")?.value || "";
  const [id, sig] = v.split(".");
  if (!id || !sig || !/^\d+$/.test(id)) return null;
  const a = Buffer.from(sig), b = Buffer.from(sign(id));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  return db.customer.findUnique({ where: { id: Number(id) } });
}

// Naam / thana milano: space, comma, boro-choto hat oggahyo kore
export const norm = (s) => String(s || "").toLowerCase().replace(/[^\p{L}\p{N}\p{M}]+/gu, "");
// Mobile: (505) 575-0608 ba 01XXXXXXXXX, duitai chalbe. Save hoy shudhu digits diye.
export const normMobile = (m) => String(m || "").replace(/\D/g, "");
export const validMobile = (m) => /^01[3-9]\d{8}$/.test(m) || /^[2-9]\d{9}$/.test(m);
export const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
// Strong password: 8+ character, ekta letter ar ekta number thakte hobe
export const strongPw = (p) => p.length >= 8 && p.length <= 100 && /[A-Za-z]/.test(p) && /\d/.test(p);
export const fullAddress = (c) => [c.address, c.thana, c.district].filter(Boolean).join(", ");

// Password hash (plain password kokhono save hoy na)
export function hashPassword(pw) {
  const salt = crypto.randomBytes(16).toString("hex");
  return `${salt}:${crypto.scryptSync(pw, salt, 64).toString("hex")}`;
}
export function checkPassword(pw, stored) {
  const [salt, h] = String(stored || "").split(":");
  if (!salt || !h) return false;
  const t = crypto.scryptSync(String(pw), salt, 64), b = Buffer.from(h, "hex");
  return b.length === t.length && crypto.timingSafeEqual(b, t);
}

// Bar bar vul try thekate: 5 bar vul hole 10 minute lock (Redis / memory)
const WIN = 10 * 60 * 1000;
export const tooMany = async (k) => (await getCount("cfail:" + k, WIN)) >= 5;
export const failed = async (k) => { await incrWindow("cfail:" + k, WIN); };
export const cleared = async (k) => { await clearKey("cfail:" + k); };
