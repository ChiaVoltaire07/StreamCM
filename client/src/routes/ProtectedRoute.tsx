import { useAuth } from '../context/AuthContext';

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: string[];
  fallback?: React.ReactNode;
}

export function ProtectedRoute({ children, allowedRoles, fallback }: ProtectedRouteProps) {
  const { user, token } = useAuth();

  if (!token || !user) {
    return fallback || <div>Please log in to access this page.</div>;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return fallback || <div>Access denied. You don't have permission to view this page.</div>;
  }

  return <>{children}</>;
}