// Placeholder worker process.
//
// Phase 2 (per docs/progress-tracker.md) will replace this with real
// transcodeWorker.ts / notificationWorker.ts implementations backed by
// BullMQ queues (see docs/file-structure.md and docs/architecture.md).
//
// This stub exists only so `docker-compose up` (which starts a `worker`
// service running `npm run worker`) has something to run instead of
// failing immediately on a missing script.

console.log('[worker] No jobs configured yet — transcoding/notification workers are Phase 2 (pending).');
console.log('[worker] Idling. Replace this file when Phase 2 work begins.');

// Keep the process alive instead of exiting immediately (which would
// cause Docker to treat it as a crash and restart-loop it).
setInterval(() => {}, 1 << 30);
