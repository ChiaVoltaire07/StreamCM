// Simple JWT utilities for MVP
// In production, use a proper JWT library like jsonwebtoken

export function createToken(payload: { userId: string; email: string; role: string }): string {
  // Simple base64 encoding for MVP (NOT secure for production)
  const data = JSON.stringify(payload);
  return Buffer.from(data).toString('base64');
}

export function verifyToken(token: string): { userId: string; email: string; role: string } | null {
  try {
    const data = Buffer.from(token, 'base64').toString('utf-8');
    return JSON.parse(data);
  } catch {
    return null;
  }
}

export function extractTokenFromHeader(authHeader: string): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  return authHeader.split(' ')[1];
}