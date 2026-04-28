import type { Session, User } from "@/types/auth";
import { getSession, getUsers, makeId, saveSession, saveUsers, clearSession } from "@/lib/storage";

export type AuthResult<T> = { ok: true; value: T } | { ok: false; error: string };

export function signup(email: string, password: string): AuthResult<{ user: User; session: Session }> {
  const trimmedEmail = email.trim().toLowerCase();
  if (!trimmedEmail || !password) return { ok: false, error: "Email and password are required" };

  const users = getUsers();
  const exists = users.some((user) => user.email.toLowerCase() === trimmedEmail);
  if (exists) return { ok: false, error: "User already exists" };

  const user: User = {
    id: makeId(),
    email: trimmedEmail,
    password,
    createdAt: new Date().toISOString(),
  };

  const session: Session = { userId: user.id, email: user.email };
  saveUsers([...users, user]);
  saveSession(session);
  return { ok: true, value: { user, session } };
}

export function login(email: string, password: string): AuthResult<{ user: User; session: Session }> {
  const trimmedEmail = email.trim().toLowerCase();
  const user = getUsers().find((item) => item.email.toLowerCase() === trimmedEmail && item.password === password);
  if (!user) return { ok: false, error: "Invalid email or password" };

  const session: Session = { userId: user.id, email: user.email };
  saveSession(session);
  return { ok: true, value: { user, session } };
}

export function logout(): void {
  clearSession();
}

export function requireSession(): Session | null {
  return getSession();
}

