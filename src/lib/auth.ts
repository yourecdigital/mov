import "server-only";
import { cookies } from "next/headers";
import crypto from "crypto";

const COOKIE = "mov_admin";
const PASSWORD = process.env.ADMIN_PASSWORD ?? "movsocial2026";
const SECRET = process.env.ADMIN_SECRET ?? "mov-social-dev-secret";

function token(): string {
  return crypto.createHmac("sha256", SECRET).update(PASSWORD).digest("hex");
}

export async function isAuthed(): Promise<boolean> {
  const store = await cookies();
  return store.get(COOKIE)?.value === token();
}

export async function login(password: string): Promise<boolean> {
  if (password !== PASSWORD) return false;
  const store = await cookies();
  store.set(COOKIE, token(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return true;
}

export async function logout(): Promise<void> {
  const store = await cookies();
  store.delete(COOKIE);
}

export function expectedToken(): string {
  return token();
}
