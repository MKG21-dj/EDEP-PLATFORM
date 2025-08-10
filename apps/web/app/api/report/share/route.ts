import { json, badRequest, validate } from '@/../../apps/web/app/api/_utils'
import { z } from 'zod'
import { signToken } from '@/../../apps/web/lib/token'

const Body = z.object({ responseId: z.string().min(1) })

export async function POST(req: Request) {
  const body = await req.json().catch(() => undefined)
  const v = await validate(Body, body)
  if (!v.ok) return badRequest('invalid_body', v.error)
  const token = signToken({ responseId: v.data.responseId }, { expiresInHours: 72 })
  return json({ url: `/report?token=${token}` })
}


