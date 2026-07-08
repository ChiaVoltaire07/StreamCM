export function ModerationQueue() {
  return (
    <section className="rounded-2xl border border-border bg-background p-6">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-primary/10 p-2 text-primary">✓</div>
        <div>
          <h3 className="text-lg font-semibold">Moderation queue</h3>
          <p className="mt-1 text-sm text-muted-foreground">Review pending uploads before they go live.</p>
        </div>
      </div>
      <div className="mt-4 space-y-3">
        {['Studio Sessions', 'The Creator Lab'].map((item) => (
          <div key={item} className="flex items-center justify-between rounded-xl border border-border bg-secondary/50 px-3 py-3">
            <div>
              <p className="font-medium">{item}</p>
              <p className="text-sm text-muted-foreground">Pending review</p>
            </div>
            <button className="rounded-full border border-border px-3 py-1 text-sm text-foreground">Review</button>
          </div>
        ))}
      </div>
    </section>
  );
}
