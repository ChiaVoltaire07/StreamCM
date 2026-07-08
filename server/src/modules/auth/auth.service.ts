export type UserRole = 'viewer' | 'creator' | 'moderator' | 'admin';

export interface RegisterUserInput {
  name: string;
  email: string;
  password: string;
  role?: UserRole;
}

export interface LoginUserInput {
  email: string;
  password: string;
}

interface StoredUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

let users: StoredUser[] = [];

function createToken(email: string) {
  return `token-${email}-${Date.now()}`;
}

export function resetAuthState() {
  users = [];
}

export function registerUser(input: RegisterUserInput) {
  const existing = users.find((user) => user.email === input.email);
  if (existing) {
    throw new Error('User already exists');
  }

  const user: StoredUser = {
    id: `user-${users.length + 1}`,
    name: input.name,
    email: input.email,
    password: input.password,
    role: input.role ?? 'viewer'
  };

  users.push(user);

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    },
    token: createToken(user.email)
  };
}

export function loginUser(input: LoginUserInput) {
  const user = users.find((candidate) => candidate.email === input.email && candidate.password === input.password);
  if (!user) {
    throw new Error('Invalid credentials');
  }

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    },
    token: createToken(user.email)
  };
}
