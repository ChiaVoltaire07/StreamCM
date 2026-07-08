export interface AuthViewModel {
  user: {
    name: string;
    email: string;
    role: string;
    password?: never;
  };
  token: string;
}

export function toAuthViewModel(payload: {
  user: {
    name: string;
    email: string;
    role: string;
    password?: string;
  };
  token: string;
}): AuthViewModel {
  return {
    user: {
      name: payload.user.name,
      email: payload.user.email,
      role: payload.user.role
    },
    token: payload.token
  };
}
