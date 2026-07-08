import { useState } from 'react';
import { apiRequest } from '../../../api/axiosClient';
import type { AuthPayload } from '../types';

interface AuthPanelProps {
  onSuccess?: (payload: AuthPayload) => void;
  onSwitchToSignup?: () => void;
}

export function AuthPanel({ onSuccess, onSwitchToSignup }: AuthPanelProps) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('');

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus('');

    const endpoint = mode === 'login' ? '/api/v1/auth/login' : '/api/v1/auth/register';
    const payload = await apiRequest<{ data: AuthPayload }>(endpoint, {
      method: 'POST',
      body: JSON.stringify({ name, email, password, role: mode === 'signup' ? 'creator' : 'viewer' })
    });

    setStatus(`Signed in as ${payload.data.user.name}`);
    onSuccess?.(payload.data);
  }

  return (
    <section className="rounded-2xl border border-border bg-background p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold">Authentication</h3>
          <p className="mt-1 text-sm text-muted-foreground">Use the local auth flow to enter the app.</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setMode('login')} className={`rounded-full px-3 py-2 text-sm ${mode === 'login' ? 'bg-primary text-primary-foreground' : 'border border-border text-foreground'}`}>Login</button>
          {onSwitchToSignup && (
            <button type="button" onClick={onSwitchToSignup} className="rounded-full border border-border px-3 py-2 text-sm text-foreground">Sign Up</button>
          )}
        </div>
      </div>
      <form onSubmit={handleSubmit} className="mt-5 space-y-3">
        {mode === 'signup' && (
          <input value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm outline-none ring-0 focus:border-ring" placeholder="Full name" />
        )}
        <input value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm outline-none ring-0 focus:border-ring" placeholder="Email" />
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm outline-none ring-0 focus:border-ring" placeholder="Password" />
        <button className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">{mode === 'login' ? 'Login' : 'Create account'}</button>
      </form>
      {status ? <p className="mt-3 text-sm text-muted-foreground">{status}</p> : null}
    </section>
  );
}
