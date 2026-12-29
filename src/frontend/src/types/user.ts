export type User = {
  id: number;
  name: string;
  email: string;
};

export type RegisterResponse = {
  message: string;
  data: User;
};
