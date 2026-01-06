export interface User {
  id: number;
  name: string;
  email: string;
  role: "admin" | "user";
  isActive: boolean;
}

export type UserPreview = Pick<User, "id" | "name" | "email">;

export type CreateUser = Omit<User, "id">;

export type UpdateUser = Partial<User>;
