export type UserRole = "user" | "guest" | "admin";

export type User = {
  id: number;
  name: string;
  email: string;
  role: UserRole;
};

export type RegisterResponse = {
  message: string;
  data: User;
};
