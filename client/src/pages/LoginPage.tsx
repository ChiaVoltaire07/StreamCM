import { AuthPanel } from '../features/auth/components/AuthPanel';

interface LoginPageProps {
  onAuthenticated: (payload: { user: { name: string } }) => void;
}

export function LoginPage({ onAuthenticated }: LoginPageProps) {
  return <AuthPanel onSuccess={(payload) => onAuthenticated(payload)} />;
}
