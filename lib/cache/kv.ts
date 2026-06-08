import { Redis } from '@upstash/redis';

let client: Redis | null = null;

function getClient(): Redis | null {
  if (client) return client;
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  client = new Redis({ url, token });
  return client;
}

export async function getCached<T>(key: string): Promise<T | null> {
  const redis = getClient();
  if (!redis) return null;
  return (await redis.get<T>(key)) ?? null;
}

export async function setCached<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
  const redis = getClient();
  if (!redis) return;
  await redis.set(key, value, { ex: ttlSeconds });
}

export const TTL = {
  exchangeRate: 15 * 60,
  baseRate: 24 * 60 * 60,
  cpi: 30 * 24 * 60 * 60,
} as const;
