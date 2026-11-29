import request from "./fetchClient";

export async function register(name, email, password, passwordConfirmation)
{
  return await request("/api/users", "POST", {
    name,
    email,
    password,
    passwordConfirmation,
  });
}

export default register;
