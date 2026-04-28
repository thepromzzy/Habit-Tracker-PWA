import type { Session, User } from "@/types/auth";
import type { Habit } from "@/types/habit";
import { STORAGE_KEYS } from "@/lib/constants";

export { STORAGE_KEYS };

function parseJSON<T>(value: string | null, fallback: T): T {
  if (!value) {
    return fallback;
  }
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function getUsers(): User[] {
  if (typeof window === "undefined") return [];
  return parseJSON<User[]>(localStorage.getItem(STORAGE_KEYS.users), []);
}

export function saveUsers(users: User[]): void {
  localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
}

export function getSession(): Session | null {
  if (typeof window === "undefined") return null;
  return parseJSON<Session | null>(localStorage.getItem(STORAGE_KEYS.session), null);
}

export function saveSession(session: Session): void {
  localStorage.setItem(STORAGE_KEYS.session, JSON.stringify(session));
}

export function clearSession(): void {
  localStorage.setItem(STORAGE_KEYS.session, "null");
}

export function getHabits(): Habit[] {
  if (typeof window === "undefined") return [];
  return parseJSON<Habit[]>(localStorage.getItem(STORAGE_KEYS.habits), []);
}

export function saveHabits(habits: Habit[]): void {
  localStorage.setItem(STORAGE_KEYS.habits, JSON.stringify(habits));
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function makeId(): string {
  return (
    Math.random().toString(36).slice(2, 10) +
    Date.now().toString(36)
  ).toLowerCase();
}
