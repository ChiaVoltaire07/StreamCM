import { z } from 'zod';

export const uploadVideoSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  category: z.string().optional(),
  duration: z.string().optional(),
  premium: z.boolean().optional().default(false)
});

export type UploadVideoInput = z.infer<typeof uploadVideoSchema>;