import IORedis from 'ioredis'

let client: IORedis | null = null

export function getRedis() {
  if (!client) {
    const url = process.env.REDIS_URL || 'redis://localhost:6379'
    client = new IORedis(url, { maxRetriesPerRequest: null })
  }
  return client
}


