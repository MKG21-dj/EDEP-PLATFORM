import { prisma } from '@/../../apps/web/lib/prisma'
import crypto from 'crypto'
import { badRequest, json, validate } from '@/../../apps/web/app/api/_utils'
import { rateLimit } from '@/../../apps/web/lib/rateLimit'
import { z } from 'zod'

const AnswerSchema = z.record(z.string(), z.any())
const ENC_ALGO = 'aes-256-gcm'
const ENC_KEY = process.env.DATA_ENC_KEY || '' // 32 bytes base64 or hex recommended
function encryptJson(obj: unknown) {
  if (!ENC_KEY) return obj // fallback: no encryption in dev if key missing
  const iv = crypto.randomBytes(12)
  const key = Buffer.from(ENC_KEY, ENC_KEY.length === 64 ? 'hex' : 'base64')
  const cipher = crypto.createCipheriv(ENC_ALGO, key, iv)
  const plaintext = Buffer.from(JSON.stringify(obj))
  const enc = Buffer.concat([cipher.update(plaintext), cipher.final()])
  const tag = cipher.getAuthTag()
  return { __enc: 'aes-256-gcm', iv: iv.toString('base64'), tag: tag.toString('base64'), data: enc.toString('base64') }
}
const BodySchema = z.object({
  questionnaireId: z.string().min(1),
  answers: AnswerSchema,
})

export async function POST(req: Request) {
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0] || null
  const rl = await rateLimit(`resp:${ip}`, 5, 10)
  if (!rl.allowed) return badRequest('rate_limited', { resetInSec: rl.resetInSec })
  const body = await req.json().catch(() => undefined)
  const v = await validate(BodySchema, body)
  if (!v.ok) return badRequest('invalid_body', v.error)

  // TODO: auth integration – for now userId optional
  const { questionnaireId, answers } = v.data
  try {
    const response = await prisma.response.create({
      data: { questionnaireId, answers: encryptJson(answers) },
      select: { id: true },
    })
    await prisma.auditLog.create({
      data: { action: 'response.create', meta: { questionnaireId, size: Object.keys(answers).length } },
    })
    return json({ responseId: response.id }, 201)
  } catch (e: any) {
    return badRequest('db_error', { message: e?.message })
  }
}


