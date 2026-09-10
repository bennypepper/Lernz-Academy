import { cookies, headers } from "next/headers";
import crypto from "crypto";
import { dataService, User } from "./store";

const SESSION_COOKIE_NAME = "lernz_session";
const SECRET_KEY = process.env.SESSION_SECRET || "lernz_academy_secure_session_key_2026";

export function hashPassword(password: string): string {
  return crypto.scryptSync(password, "lernz_academy_salt", 32).toString("hex");
}

export function verifyPassword(password: string, hash: string): boolean {
  const incomingHash = hashPassword(password);
  return crypto.timingSafeEqual(Buffer.from(incomingHash), Buffer.from(hash));
}

export function signToken(payload: object): string {
  const header = Buffer.from(JSON.stringify({ alg: "HS256", typ: "JWT" })).toString("base64url");
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = crypto
    .createHmac("sha256", SECRET_KEY)
    .update(`${header}.${body}`)
    .digest("base64url");
  return `${header}.${body}.${signature}`;
}

export function verifyToken(token: string): any | null {
  try {
    const [header, body, signature] = token.split(".");
    if (!header || !body || !signature) return null;
    const expectedSig = crypto
      .createHmac("sha256", SECRET_KEY)
      .update(`${header}.${body}`)
      .digest("base64url");
    if (signature !== expectedSig) return null;
    return JSON.parse(Buffer.from(body, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

export async function createSession(user: User) {
  const cookieStore = await cookies();
  const token = signToken({
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
    phone: user.phone,
    exp: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
  });

  const isSecure = process.env.COOKIE_SECURE === "true";

  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: isSecure,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60
  });

  return token;
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const cookieStore = await cookies();
    let token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    
    if (!token) {
      const headerStore = await headers();
      const authHeader = headerStore.get("authorization");
      if (authHeader && authHeader.startsWith("Bearer ")) {
        token = authHeader.substring(7).trim();
      }
    }

    if (!token) return null;
    const payload = verifyToken(token);
    if (!payload || !payload.userId || payload.exp < Date.now()) return null;
    const user = dataService.findUserById(payload.userId);
    return user || null;
  } catch {
    return null;
  }
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}
