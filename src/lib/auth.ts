import { cookies } from "next/headers";
import type { AuthUser, UserRole } from "@/types/auth.types";


export const SESSION_COOKIE_NAME = "meet24_session";

interface MockUser extends AuthUser {
  password: string;
}

export const MOCK_USERS: MockUser[] = [
  {
    email: "mentee@bootcamp.id",
    password: "password123",
    name: "Mentee Bootcamp",
    role: "mentee",
  },
  {
    email:"henry@bootcamp.id",
    password:"bootcamp123",
    name:"Henry",
    role:"mentor"
  }
];

export function findUser(email: string, password: string): AuthUser | null {
  const found = MOCK_USERS.find(
    (u) => u.email === email && u.password === password,
  );
  if (!found) return null;
  return { email: found.email, name: found.name, role: found.role };
}

function isUserRole(value: unknown): value is UserRole {
  return value === "mentee" || value === "mentor";
}

export function findUserByEmail(email: string): AuthUser | null {
  const found = MOCK_USERS.find((u) => u.email === email);
  if (!found || !isUserRole(found.role)) return null;
  return { email: found.email, name: found.name, role: found.role };
}

export async function getAuthUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const email = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!email) return null;
  return findUserByEmail(email);
}
