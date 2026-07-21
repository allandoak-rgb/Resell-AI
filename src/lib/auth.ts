import { sql } from "~/db";
import { ensureAuthTables } from "~/lib/db-schema";
import bcrypt from "bcryptjs";
// Use global crypto (available in Bun/Node 19+ without import)

const SESSION_COOKIE = "resell_session";
const SESSION_MAX_AGE = 30 * 24 * 60 * 60 * 1000; // 30 days

export interface User {
  id: number;
  email: string;
  name: string | null;
  plan: string;
  created_at: string;
}

// ---- Password helpers ----

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// ---- Session helpers ----

export function getSessionMaxAge(): number {
  return SESSION_MAX_AGE;
}

export function getSessionCookieName(): string {
  return SESSION_COOKIE;
}

export async function createSession(userId: number): Promise<string> {
  await ensureAuthTables();
  const db = sql();
  const sessionId = crypto.randomUUID();
  const expiresAt = new Date(Date.now() + SESSION_MAX_AGE);
  await db`
    INSERT INTO sessions (id, user_id, expires_at)
    VALUES (${sessionId}, ${userId}, ${expiresAt.toISOString()})
  `;
  return sessionId;
}

export async function getUserFromSession(
  sessionId: string | undefined,
): Promise<User | null> {
  if (!sessionId) return null;
  try {
    await ensureAuthTables();
    const db = sql();
    const rows = await db`
      SELECT u.id, u.email, u.name, u.plan, u.created_at
      FROM users u
      JOIN sessions s ON s.user_id = u.id
      WHERE s.id = ${sessionId} AND s.expires_at > NOW()
    `;
    if (!rows || rows.length === 0) return null;
    const row = rows[0] as Record<string, unknown>;
    return {
      id: row.id as number,
      email: row.email as string,
      name: row.name as string | null,
      plan: row.plan as string,
      created_at: String(row.created_at),
    };
  } catch {
    return null;
  }
}

export async function deleteSession(sessionId: string): Promise<void> {
  await ensureAuthTables();
  const db = sql();
  await db`DELETE FROM sessions WHERE id = ${sessionId}`;
}

// ---- User CRUD ----

export async function createUser(
  email: string,
  password: string,
  name?: string,
): Promise<User> {
  await ensureAuthTables();
  const db = sql();
  const passwordHash = await hashPassword(password);
  const rows = await db`
    INSERT INTO users (email, password_hash, name)
    VALUES (${email.toLowerCase().trim()}, ${passwordHash}, ${name ?? null})
    RETURNING id, email, name, plan, created_at
  `;
  const row = rows[0] as Record<string, unknown>;
  return {
    id: row.id as number,
    email: row.email as string,
    name: row.name as string | null,
    plan: row.plan as string,
    created_at: String(row.created_at),
  };
}

export async function getUserByEmail(email: string): Promise<{
  id: number;
  email: string;
  password_hash: string;
  name: string | null;
  plan: string;
} | null> {
  await ensureAuthTables();
  const db = sql();
  const rows = await db`
    SELECT id, email, password_hash, name, plan
    FROM users
    WHERE email = ${email.toLowerCase().trim()}
  `;
  if (!rows || rows.length === 0) return null;
  return rows[0] as {
    id: number;
    email: string;
    password_hash: string;
    name: string | null;
    plan: string;
  };
}
