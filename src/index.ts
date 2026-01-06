import { addUser, updateUser, getUser } from "./users";
  
const u1 = addUser({
  name: "Aryan",
  email: "aryan@test.com",
  role: "admin",
  isActive: true,
});

const u2 = addUser({
  name: "Riya",
  email: "riya@test.com",
  role: "user",
  isActive: true,
});

console.log("Created Users:", u1, u2);

updateUser(u2.id, {
  isActive: false,
});

const preview = getUser(u2.id);

if (preview) {
  console.log("User Preview:", preview);
} else {
  console.log("User not found");
}

const invalidUser = getUser(9999);
console.log("Invalid user:", invalidUser);
