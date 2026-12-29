import request from "./fetchClient";
import type { RegisterResponse, User } from "../types/user";

export async function register(
  name: string,
  email: string,
  password: string,
  passwordConfirmation: string,
): Promise<RegisterResponse> {
  return await request("/api/users", "POST", {
    name,
    email,
    password,
    passwordConfirmation,
  });
}

export default register;
