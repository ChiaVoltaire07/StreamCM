// Shared global types

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'viewer' | 'creator' | 'moderator' | 'admin';
}

export interface Video {
  id: string;
  title: string;
  category: string;
  description: string;
  duration: string;
  premium: boolean;
  thumbnail?: string;
  videoUrl?: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Recommendation {
  id: string;
  title: string;
  reason: string;
  videoId: string;
}

export interface ApiResponse<T> {
  data: T;
  meta?: {
    ok: boolean;
    message?: string;
  };
  error?: {
    code: string;
    message: string;
  };
}