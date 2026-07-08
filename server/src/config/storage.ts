// S3/Storage client placeholder
// In production, install @aws-sdk/client-s3 and initialize
// import { S3Client } from '@aws-sdk/client-s3';

// For MVP without S3, export a mock client
export const storage = {
  upload: async (_params: any) => ({ url: 'https://placeholder.com/video.mp4' }),
  delete: async (_key: string) => {},
  getSignedUrl: async (_key: string) => 'https://placeholder.com/video.mp4'
};

// When S3 is installed:
// const client = new S3Client({
//   region: process.env.S3_REGION,
//   credentials: {
//     accessKeyId: process.env.S3_ACCESS_KEY,
//     secretAccessKey: process.env.S3_SECRET_KEY
//   }
// });
// export const storage = client;