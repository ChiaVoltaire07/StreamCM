interface QualitySelectorProps {
  value: '240p' | '480p' | '720p';
  onChange: (quality: '240p' | '480p' | '720p') => void;
}

export function QualitySelector({ value, onChange }: QualitySelectorProps) {
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {(['240p', '480p', '720p'] as const).map((quality) => (
        <button
          key={quality}
          onClick={() => onChange(quality)}
          className={`rounded-full border px-3 py-1 text-sm ${value === quality ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-foreground'}`}
        >
          {quality}
        </button>
      ))}
    </div>
  );
}
