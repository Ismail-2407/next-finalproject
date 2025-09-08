export type UserRole = "Admin" | "HR" | "Staff";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  password: string;
}

const USERS_KEY = "app.users";
const CURRENT_USER_ID_KEY = "app.currentUserId";

function readUsers(): UserRecord[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(USERS_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users: UserRecord[]): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getCurrentUser(): UserRecord | null {
  if (typeof window === "undefined") return null;
  const id = window.localStorage.getItem(CURRENT_USER_ID_KEY);
  if (!id) return null;
  return readUsers().find((u) => u.id === id) ?? null;
}

export function setCurrentUser(userId: string | null): void {
  if (typeof window === "undefined") return;
  if (userId) {
    window.localStorage.setItem(CURRENT_USER_ID_KEY, userId);
  } else {
    window.localStorage.removeItem(CURRENT_USER_ID_KEY);
  }
}

function generateId(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function registerUser(input: Omit<UserRecord, "id">): UserRecord {
  const users = readUsers();
  if (users.some((u) => u.email.toLowerCase() === input.email.toLowerCase())) {
    throw new Error("Email already registered");
  }
  const record: UserRecord = { id: generateId(), ...input };
  users.push(record);
  writeUsers(users);
  setCurrentUser(record.id);
  return record;
}

export function loginUser(email: string, password: string): UserRecord {
  const users = readUsers();
  const user = users.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) {
    throw new Error("Invalid email or password");
  }
  setCurrentUser(user.id);
  return user;
}

export function logoutUser(): void {
  setCurrentUser(null);
}

export function listUsers(): UserRecord[] {
  return readUsers();
}

export function updateUser(
  id: string,
  updates: Partial<Omit<UserRecord, "id" | "email">>
): UserRecord {
  const users = readUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) throw new Error("User not found");
  const updated: UserRecord = { ...users[idx], ...updates };
  users[idx] = updated;
  writeUsers(users);
  return updated;
}

export function deleteUser(id: string): void {
  const users = readUsers();
  const filtered = users.filter((u) => u.id !== id);
  writeUsers(filtered);
  const current = getCurrentUser();
  if (current && current.id === id) setCurrentUser(null);
}
