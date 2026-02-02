export type SimpleUser = { email: string };

const KEY = "agenda_user";

export function getUser(): SimpleUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SimpleUser;
  } catch {
    return null;
  }
}

export function signIn(email: string) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify({ email }));
}

export function signOut() {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}
