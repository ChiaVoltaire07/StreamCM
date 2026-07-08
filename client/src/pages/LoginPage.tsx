import { AuthPanel } from '../features/auth/components/AuthPanel';

interface LoginPageProps {
  onAuthenticated: (payload: { user: { name: string } }) => void;
  onSwitchToSignup?: () => void;
}

export function LoginPage({ onAuthenticated, onSwitchToSignup }: LoginPageProps) {
  return <AuthPanel onSuccess={(payload) => onAuthenticated(payload)} onSwitchToSignup={onSwitchToSignup} />;
}
