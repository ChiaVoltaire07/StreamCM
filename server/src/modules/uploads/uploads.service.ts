export interface UploadSession {
  id: string;
  title: string;
  filename: string;
  status: 'pending' | 'ready' | 'approved' | 'rejected';
  createdAt: string;
  ownerRole: 'creator' | 'admin' | 'moderator' | 'viewer';
  sizeBytes: number;
}

const uploadSessions: UploadSession[] = [];

export function createUploadSession(input: { title: string; filename: string; ownerRole: UploadSession['ownerRole']; sizeBytes?: number }) {
  const session: UploadSession = {
    id: `upload-${uploadSessions.length + 1}`,
    title: input.title,
    filename: input.filename,
    status: 'pending',
    createdAt: new Date().toISOString(),
    ownerRole: input.ownerRole,
    sizeBytes: input.sizeBytes ?? 0
  };

  uploadSessions.push(session);
  return session;
}

export function completeUploadSession(uploadId: string) {
  const session = uploadSessions.find((item) => item.id === uploadId);
  if (!session) {
    throw new Error('Upload session not found');
  }

  session.status = 'ready';
  return session;
}

export function getUploadSessions() {
  return uploadSessions;
}
