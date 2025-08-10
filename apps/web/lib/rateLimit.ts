import IORedis from 'ioredis'

const redis = new IORedis(process.env.REDIS_URL as string)

export async function rateLimit(key: string, limit: number, windowSec: number) {
  const now = Date.now()
  const ttl = windowSec
  const cnt = await redis.incr(key)
  if (cnt === 1) {
    await redis.expire(key, ttl)
  }
  return { allowed: cnt <= limit, count: cnt, resetInSec: await redis.ttl(key) }
}


