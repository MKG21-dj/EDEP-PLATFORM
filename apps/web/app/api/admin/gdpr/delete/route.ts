import { prisma } from '@/../../apps/web/lib/prisma'
import { json, badRequest } from '@/../../apps/web/app/api/_utils'
import { z } from 'zod'

const Body = z.object({ userId: z.string().min(1) })

// GDPR: Right to be Forgotten — purge user data within 24h
export async function POST(req: Request) {
  // Trust IP whitelist via middleware for admin access
  const body = await req.json().catch(() => undefined)
  const v = Body.safeParse(body)
  if (!v.success) return badRequest('invalid_body', v.error.flatten())
  const { userId } = v.data

  try {
    // Best-effort transactional delete
    await prisma.$transaction([
      prisma.analysisReport.deleteMany({ where: { response: { userId } } }),
      prisma.analysisJob.deleteMany({ where: { response: { userId } } }),
      prisma.response.deleteMany({ where: { userId } }),
      prisma.auditLog.deleteMany({ where: { userId } }),
      prisma.consent.deleteMany({ where: { userId } }),
      prisma.emailLog.deleteMany({ where: { userId } }),
      prisma.profile.deleteMany({ where: { userId } }),
      prisma.user.deleteMany({ where: { id: userId } }),
    ])
    return json({ ok: true })
  } catch (e: any) {
    return badRequest('gdpr_delete_failed', { message: e?.message })
  }
}


