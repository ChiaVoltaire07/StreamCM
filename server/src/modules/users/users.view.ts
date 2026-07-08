export interface UserProfileViewModel {
  name: string;
  email: string;
  role: string;
}

export function toUserProfileViewModel(profile: { name: string; email: string; role: string }): UserProfileViewModel {
  return {
    name: profile.name,
    email: profile.email,
    role: profile.role
  };
}