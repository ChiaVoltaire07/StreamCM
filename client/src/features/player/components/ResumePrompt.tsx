interface ResumePromptProps {
  progressSeconds: number;
  onResume: () => void;
}

export function ResumePrompt({ progressSeconds, onResume }: ResumePromptProps) {
  return (
    <div className="mt-4 rounded-xl border border-border bg-secondary/60 p-3 text-sm">
      <p className="font-medium">Resume from {Math.round(progressSeconds)}s?</p>
      <button onClick={onResume} className="mt-2 rounded-full bg-primary px-3 py-1 text-sm text-primary-foreground">Resume</button>
    </div>
  );
}
