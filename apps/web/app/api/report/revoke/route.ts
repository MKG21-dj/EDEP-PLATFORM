import { json, badRequest, validate } from '@/../../apps/web/app/api/_utils'
import { z } from 'zod'
import { getRedis } from '@/../../apps/web/lib/redis'

const Body = z.object({ responseId: z.string().min(1) })

export async function POST(req: Request) {
  const body = await req.json().catch(() => undefined)
  const v = await validate(Body, body)
  if (!v.ok) return badRequest('invalid_body', v.error)
  const redis = getRedis()
  await redis.set(`report:revoked:${v.data.responseId}`, '1', 'EX', 60 * 60 * 24 * 90) // 90 gün
  return json({ ok: true })
}


