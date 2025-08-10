import { PrismaClient, QuestionType } from '@prisma/client'
const prisma = new PrismaClient()

async function upsertQuestionnaire(code: string, count: number) {
  const qn = await prisma.questionnaire.upsert({
    where: { code_version: { code, version: 1 } },
    update: {},
    create: { code, version: 1, isActive: true },
  })

  // Create questions if not exists
  for (let i = 0; i < count; i++) {
    const typeCycle: QuestionType[] = ['single', 'multi', 'scale', 'text']
    const type = typeCycle[i % typeCycle.length]
    await prisma.question.upsert({
      where: { questionnaireId_index: { questionnaireId: qn.id, index: i } },
      update: {},
      create: {
        questionnaireId: qn.id,
        index: i,
        promptKey: `${code}.q${i + 1}`,
        type,
        options: type !== 'scale' && type !== 'text' ? { options: ['A', 'B', 'C'] } : null,
        min: type === 'scale' ? 1 : null,
        max: type === 'scale' ? 5 : null,
      },
    })
  }
}

async function seedI18n() {
  const samples = [
    { ns: 'ui', key: 'start', tr: 'Başla', en: 'Start' },
    { ns: 'errors', key: 'required', tr: 'Bu alan zorunlu', en: 'This field is required' },
    { ns: 'questions.intro', key: 'title', tr: 'Giriş Testi', en: 'Intro Test' },
    { ns: 'questions.deep', key: 'title', tr: 'Derin Test', en: 'Deep Test' },
    { ns: 'ui', key: 'submit', tr: 'Gönder', en: 'Submit' },
  ]
  for (const s of samples) {
    const k = await prisma.i18nKey.upsert({
      where: { namespace_key: { namespace: s.ns, key: s.key } },
      update: {},
      create: { namespace: s.ns, key: s.key },
    })
    await prisma.i18nTranslation.upsert({
      where: { keyId_language: { keyId: k.id, language: 'tr' } },
      update: { value: s.tr },
      create: { keyId: k.id, language: 'tr', value: s.tr },
    })
    await prisma.i18nTranslation.upsert({
      where: { keyId_language: { keyId: k.id, language: 'en' } },
      update: { value: s.en },
      create: { keyId: k.id, language: 'en', value: s.en },
    })
  }
}

export async function main() {
  await upsertQuestionnaire('intro-100', 100)
  await upsertQuestionnaire('deep-500', 500)
  await seedI18n()
}
if (require.main === module) {
  main().then(() => prisma.$disconnect()).catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1) })
}


