import request from "./fetchClient";
import { User } from "../types/user";

export async function getLoggedInUser(): Promise<{ data: User }> {
  return await request("/api/me");
}

export async function updateAccountInfo(
  name: string,
  email: string,
  password: string,
): Promise<{ data: User }> {
  return await request("/api/me", "PATCH", {
    name,
    email,
    password,
  });
}

export async function updatePassword(
  currentPassword: string,
  password: string,
  passwordConfirmation: string,
): Promise<{ data: User }> {
  return await request("/api/me/password", "PUT", {
    current_password: currentPassword,
    password,
    password_confirmation: passwordConfirmation,
  });
}

export async function deleteAccount(password: string): Promise<void> {
  await request("/api/me", "DELETE", {
    password,
  });
}
