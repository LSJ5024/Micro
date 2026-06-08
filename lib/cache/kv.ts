import { createClient, type RedisClientType } from 'redis';

let clientPromise: Promise<RedisClientType> | null = null;

function getClient(): Promise<RedisClientType> | null {
  const url = process.env.REDIS_URL;
  if (!url) return null;

  if (!clientPromise) {
    const client = createClient({ url });
    client.on('error', (err) => console.error('Redis error', err));
    clientPromise = client.connect().then(() => client as RedisClientType);
  }
  return clientPromise;
}

export async function getCached<T>(key: string): Promise<T | null> {
  const clientP = getClient();
  if (!clientP) return null;
  const client = await clientP;
  const raw = await client.get(key);
  if (!raw) return null;
  return JSON.parse(raw) as T;
}

export async function setCached<T>(key: string, value: T, ttlSeconds: number): Promise<void> {
  const clientP = getClient();
  if (!clientP) return;
  const client = await clientP;
  await client.set(key, JSON.stringify(value), { EX: ttlSeconds });
}

export const TTL = {
  exchangeRate: 15 * 60,
  baseRate: 24 * 60 * 60,
  cpi: 30 * 24 * 60 * 60,
} as const;
