import { prisma } from '@/../../apps/web/lib/prisma'
import { json, badRequest } from '@/../../apps/web/app/api/_utils'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const code = searchParams.get('code') || 'intro-100'
  const version = Number(searchParams.get('version') || '1')
  try {
    const qn = await prisma.questionnaire.findUnique({ where: { code_version: { code, version } } })
    if (!qn) return badRequest('not_found', { code, version })
    const questions = await prisma.question.findMany({ where: { questionnaireId: qn.id }, orderBy: { index: 'asc' } })
    return json({ questionnaire: { id: qn.id, code: qn.code, version: qn.version }, questions })
  } catch (e: any) {
    return badRequest('db_error', { message: e?.message })
  }
}


