import { prisma } from '@/../../apps/web/lib/prisma'
import { badRequest, json, validate } from '@/../../apps/web/app/api/_utils'
import { rateLimit } from '@/../../apps/web/lib/rateLimit'
import { enqueueAnalysis } from '@/../../apps/web/lib/queue'
import { z } from 'zod'

const BodySchema = z.object({ responseId: z.string().min(1) })

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0] || null
  const rl = await rateLimit(`analysis:${ip}`, 5, 10)
  if (!rl.allowed) return badRequest('rate_limited', { resetInSec: rl.resetInSec })
  const body = await req.json().catch(() => undefined)
  const v = await validate(BodySchema, body)
  if (!v.ok) return badRequest('invalid_body', v.error)
  const { responseId } = v.data

  // Idempotent: return existing job if any
  const existing = await prisma.analysisJob.findUnique({ where: { responseId } })
  if (existing) return json({ jobId: existing.id, status: existing.status }, 202)

  const job = await prisma.analysisJob.create({ data: { responseId, status: 'pending' } })
  await enqueueAnalysis(responseId)
  return json({ jobId: job.id, status: job.status }, 202)
}


