import type { User, CreateUser, UpdateUser, UserPreview } from "./models";
import { findById } from "./utils";

const users: User[] = [];

export function addUser(data: CreateUser): User {
  const newUser: User = {
    id: Date.now(),
    ...data,
  };

  users.push(newUser);
  return newUser;
}

export function updateUser(id: number, data: UpdateUser): User {
  const user = findById(users, id);

  if (!user) throw new Error(`No user found with id: ${id}`);

  Object.assign(user, data);
  return user;
}

export function getUser(id: number): UserPreview | undefined {
  const user = findById(users, id);
  if (!user) return undefined;
  
  const { name, email } = user;
  return { id, name, email };
}
