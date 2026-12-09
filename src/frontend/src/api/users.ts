import request from "./fetchClient";
import { User } from "../types/user";

export async function register(
  name: string,
  email: string,
  password: string,
  passwordConfirmation: string,
): Promise<User> {
  return await request("/api/users", "POST", {
    name,
    email,
    password,
    passwordConfirmation,
  });
}

export default register;
