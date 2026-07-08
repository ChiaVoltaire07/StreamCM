export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: 'viewer' | 'creator' | 'moderator' | 'admin';
}

export interface AuthPayload {
  user: AuthUser;
  token: string;
}
