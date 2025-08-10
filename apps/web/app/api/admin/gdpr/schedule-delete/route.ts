import { prisma } from '@/../../apps/web/lib/prisma'
import { json, badRequest } from '@/../../apps/web/app/api/_utils'
import { z } from 'zod'

const Body = z.object({ userId: z.string().min(1) })

// Mark user for deletion within 24h (soft schedule)
export async function POST(req: Request) {
  const body = await req.json().catch(() => undefined)
  const v = Body.safeParse(body)
  if (!v.success) return badRequest('invalid_body', v.error.flatten())
  const { userId } = v.data
  await prisma.auditLog.create({ data: { userId, action: 'gdpr.schedule_delete', meta: { scheduled: true } } })
  return json({ ok: true })
}


