import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';

interface UseLoginOptions {
  onSuccess?: () => void;
  onError?: (error: string) => void;
}

export function useLogin(options: UseLoginOptions = {}) {
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  async function execute(email: string, password: string) {
    setIsLoading(true);
    setError('');
    
    try {
      await login(email, password);
      options.onSuccess?.();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Login failed';
      setError(message);
      options.onError?.(message);
    } finally {
      setIsLoading(false);
    }
  }

  return { execute, isLoading, error };
}