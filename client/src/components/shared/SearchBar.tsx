import { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState('');

  return (
    <div className="mt-4 flex gap-2">
      <input
        value={query}
        onChange={(event) => {
          const next = event.target.value;
          setQuery(next);
          onSearch(next);
        }}
        className="w-full rounded-xl border border-border bg-secondary px-3 py-2 text-sm outline-none focus:border-ring"
        placeholder="Search catalog"
      />
    </div>
  );
}
