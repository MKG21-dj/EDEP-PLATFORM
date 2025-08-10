import { prisma } from '@/../../apps/web/lib/prisma'
import { json, badRequest } from '@/../../apps/web/app/api/_utils'

function startOfDay(d: Date) {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}

function addDays(d: Date, n: number) {
  const x = new Date(d)
  x.setDate(x.getDate() + n)
  return x
}

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url)
  const range = (searchParams.get('range') || 'day') as 'day' | 'all'

  const now = new Date()
  const from = range === 'all' ? new Date(0) : startOfDay(now)
  const to = range === 'all' ? now : addDays(startOfDay(now), 1)

  // Group by questionnaire for the window
  const groups = await prisma.response.groupBy({
    by: ['questionnaireId'],
    _count: { _all: true },
    where: { createdAt: { gte: from, lt: to } },
  })

  const data: Record<string, any> = { totals: {} }
  for (const g of groups) data.totals[g.questionnaireId] = g._count._all

  const key = `responses:${range}`
  const period = startOfDay(now)

  await prisma.cohortStats.upsert({
    where: { cohortKey_period: { cohortKey: key, period } },
    update: { data },
    create: { cohortKey: key, period, data },
  })

  return json({ ok: true, period, groups: data.totals })
}


