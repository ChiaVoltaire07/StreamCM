import { useAuth as useAuthContext } from '../../../context/AuthContext';

export function useAuth() {
  const context = useAuthContext();
  
  return {
    user: context.user,
    token: context.token,
    isAuthenticated: !!context.token && !!context.user,
    isLoading: context.isLoading,
    login: context.login,
    register: context.register,
    logout: context.logout
  };
}