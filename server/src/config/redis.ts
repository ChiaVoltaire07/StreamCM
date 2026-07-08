// Redis client placeholder
// In production, install ioredis and initialize
// import Redis from 'ioredis';

// For MVP without Redis, export a mock client
export const redis = {
  get: async (_key: string) => null,
  set: async (_key: string, _value: any, _ttl?: number) => {},
  del: async (_key: string) => {},
  keys: async (_pattern: string) => [],
  flushall: async () => {}
};

// When Redis is installed:
// const client = new Redis(process.env.REDIS_URL);
// export const redis = client;