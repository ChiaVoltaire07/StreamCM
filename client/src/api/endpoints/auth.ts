import { apiRequest } from '../axiosClient';

export async function loginUser(email: string, password: string) {
  return apiRequest<{ data: { user: { name: string }; token: string } }>('/api/v1/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password, role: 'viewer' })
  });
}

export async function registerUser(name: string, email: string, password: string) {
  return apiRequest<{ data: { user: { name: string }; token: string } }>('/api/v1/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name, email, password, role: 'creator' })
  });
}
