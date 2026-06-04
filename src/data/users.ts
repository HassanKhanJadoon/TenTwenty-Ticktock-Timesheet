/**
 * Mock user "database" for dummy authentication.
 * Passwords are stored in plain text only because this is a mock — never do
 * this in a real app.
 */
export interface MockUser {
  id: string;
  name: string;
  email: string;
  password: string;
}

export const users: MockUser[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    password: "password123",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    password: "password123",
  },
];

/** Returns the user (without password) when credentials match, else null. */
export function findUserByCredentials(
  email: string,
  password: string,
): Omit<MockUser, "password"> | null {
  const match = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
  );
  if (!match) return null;
  return { id: match.id, name: match.name, email: match.email };
}
