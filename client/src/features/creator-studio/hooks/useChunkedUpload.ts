import { useState, useCallback } from 'react';

interface UploadProgress {
  loaded: number;
  total: number;
  percentage: number;
}

export function useChunkedUpload() {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState<UploadProgress>({ loaded: 0, total: 0, percentage: 0 });
  const [error, setError] = useState('');

  const uploadFile = useCallback(async (file: File, onProgress?: (progress: UploadProgress) => void) => {
    setIsUploading(true);
    setError('');
    setProgress({ loaded: 0, total: file.size, percentage: 0 });

    try {
      const chunkSize = 1024 * 1024; // 1MB chunks
      const totalChunks = Math.ceil(file.size / chunkSize);
      
      for (let chunkIndex = 0; chunkIndex < totalChunks; chunkIndex++) {
        const start = chunkIndex * chunkSize;
        const end = Math.min(start + chunkSize, file.size);
        const chunk = file.slice(start, end);
        
        // Simulate upload progress
        await new Promise(resolve => setTimeout(resolve, 100));
        
        const loaded = end;
        const percentage = Math.round((loaded / file.size) * 100);
        setProgress({ loaded, total: file.size, percentage });
        onProgress?.({ loaded, total: file.size, percentage });
      }

      // In real app, send chunks to server
      console.log('Upload complete:', file.name);
      return { url: 'https://placeholder.com/uploaded-video.mp4' };
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Upload failed';
      setError(message);
      throw err;
    } finally {
      setIsUploading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setIsUploading(false);
    setProgress({ loaded: 0, total: 0, percentage: 0 });
    setError('');
  }, []);

  return { uploadFile, isUploading, progress, error, reset };
}