export interface UserProfile { name: string; email: string; role: string; }

export function getUserProfileMock(): UserProfile {
  return {
    name: 'Demo Creator',
    email: 'creator@streamcm.local',
    role: 'creator'
  };
}
