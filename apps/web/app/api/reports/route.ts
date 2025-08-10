import { prisma } from '@/../../apps/web/lib/prisma'
import { json, badRequest } from '@/../../apps/web/app/api/_utils'

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const responseId = searchParams.get('responseId')
  if (!responseId) return badRequest('missing_responseId')
  const report = await prisma.analysisReport.findUnique({ where: { responseId } })
  if (!report) return json({ error: 'not_found' }, 404)
  const payload: any = {
    summary: report.summary ?? null,
    insights: (report.summary as any)?.insights ?? null,
    cohort: null,
    pdfUrl: report.pdfUrl ?? null,
  }
  return json(payload)
}


