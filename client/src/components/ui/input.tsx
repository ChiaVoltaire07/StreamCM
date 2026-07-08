import { type ReactNode, type InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({ label, error, className = '', ...props }: InputProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-1 block text-sm font-medium">
          {label}
        </label>
      )}
      <input
        className={`w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm outline-none ring-0 focus:border-ring ${error ? 'border-destructive' : ''} ${className}`}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-destructive">{error}</p>
      )}
    </div>
  );
}