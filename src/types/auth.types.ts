export type UserRole = "mentee" | "mentor";

export interface AuthUser {
  email: string;
  name: string;
  role: UserRole;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthResponse {
  ok: boolean;
  message: string;
  user?: AuthUser;
}
