// Prisma client placeholder
// In production, install @prisma/client and initialize
// import { PrismaClient } from '@prisma/client';

// For MVP without database, export a mock client
export const db = {
  user: {
    findUnique: async () => null,
    findMany: async () => [],
    create: async (data: any) => data,
    update: async () => ({}),
    delete: async () => ({})
  },
  video: {
    findUnique: async () => null,
    findMany: async () => [],
    create: async (data: any) => data,
    update: async () => ({}),
    delete: async () => ({})
  },
  category: {
    findMany: async () => []
  }
};

// When Prisma is installed:
// const prisma = new PrismaClient();
// export const db = prisma;