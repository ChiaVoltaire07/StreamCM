export function UploadWorkspace() {
  return (
    <section className="rounded-2xl border border-border bg-background p-6">
      <div className="flex items-center gap-3">
        <div className="rounded-full bg-primary/10 p-2 text-primary">⬆</div>
        <div>
          <h3 className="text-lg font-semibold">Creator upload workspace</h3>
          <p className="mt-1 text-sm text-muted-foreground">Prepare a new upload session for your next video.</p>
        </div>
      </div>
      <div className="mt-4 rounded-2xl border border-dashed border-border bg-secondary/50 p-8 text-center">
        <p className="font-medium">Drop a video to begin your upload flow</p>
        <p className="mt-2 text-sm text-muted-foreground">This starter uses a mocked upload session endpoint and prepares the upload UI for the real implementation.</p>
      </div>
    </section>
  );
}
