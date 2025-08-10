/* eslint-disable */
const { PrismaClient, QuestionType } = require('@prisma/client');
const prisma = new PrismaClient();

async function upsertQuestionnaire(code, count) {
  const qn = await prisma.questionnaire.upsert({
    where: { code_version: { code, version: 1 } },
    update: {},
    create: { code, version: 1, isActive: true },
  });
  const types = [QuestionType.single, QuestionType.multi, QuestionType.scale, QuestionType.text];
  for (let i = 0; i < count; i++) {
    const type = types[i % types.length];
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
    });
  }
}

async function seedI18n() {
  const samples = [
    { ns: 'ui', key: 'start', tr: 'Başla', en: 'Start' },
    { ns: 'errors', key: 'required', tr: 'Bu alan zorunlu', en: 'This field is required' },
    { ns: 'questions.intro', key: 'title', tr: 'Giriş Testi', en: 'Intro Test' },
    { ns: 'questions.deep', key: 'title', tr: 'Derin Test', en: 'Deep Test' },
    { ns: 'ui', key: 'submit', tr: 'Gönder', en: 'Submit' },
  ];
  for (const s of samples) {
    const k = await prisma.i18nKey.upsert({
      where: { namespace_key: { namespace: s.ns, key: s.key } },
      update: {},
      create: { namespace: s.ns, key: s.key },
    });
    await prisma.i18nTranslation.upsert({
      where: { keyId_language: { keyId: k.id, language: 'tr' } },
      update: { value: s.tr },
      create: { keyId: k.id, language: 'tr', value: s.tr },
    });
    await prisma.i18nTranslation.upsert({
      where: { keyId_language: { keyId: k.id, language: 'en' } },
      update: { value: s.en },
      create: { keyId: k.id, language: 'en', value: s.en },
    });
  }
}

async function seedMedia() {
  const topics = [
    { code: 'guven', name: 'Güven', description: 'Güven duygusu, sadakat, tutarlılık' },
    { code: 'iletisim', name: 'İletişim', description: 'Anlama, ifade etme, çatışma çözümü' },
    { code: 'kriz', name: 'Kriz', description: 'Zor zaman yönetimi, kriz anı tepkileri' },
    { code: 'baglilik', name: 'Bağlılık', description: 'İlişkiye adanmışlık, fedakârlık' },
    { code: 'empati', name: 'Empati', description: 'Duyguları anlama, karşı tarafın bakış açısını gözetme' },
    { code: 'degervizyon', name: 'Değer & Vizyon', description: 'Ortak değerler, yaşam vizyonu uyumu' },
    { code: 'maddi', name: 'Maddi Uyum', description: 'Finansal uyum, para yönetimi' },
    { code: 'yakinlik', name: 'Yakınlık', description: 'Fiziksel ve duygusal yakınlık dengesi' },
  ];
  for (const t of topics) {
    await prisma.topic.upsert({
      where: { code: t.code },
      update: { name: t.name, description: t.description },
      create: { code: t.code, name: t.name, description: t.description },
    });
  }

  const videos = [
    { provider: 'youtube', externalId: 'abc123', title: 'İlişkide Güven Nasıl Sağlanır', durationSec: 420, language: 'tr', topicCode: 'guven' },
    { provider: 'youtube', externalId: 'def456', title: 'Sağlıklı İletişim İpuçları', durationSec: 380, language: 'tr', topicCode: 'iletisim' },
    { provider: 'youtube', externalId: 'ghi789', title: 'Kriz Anında Soğukkanlılık', durationSec: 400, language: 'tr', topicCode: 'kriz' },
    { provider: 'youtube', externalId: 'jkl012', title: 'Bağlılık ve Fedakârlık', durationSec: 360, language: 'tr', topicCode: 'baglilik' },
    { provider: 'youtube', externalId: 'mno345', title: 'Empatiyi Geliştirmek', durationSec: 300, language: 'tr', topicCode: 'empati' },
    { provider: 'youtube', externalId: 'pqr678', title: 'Ortak Değerler ve Vizyon', durationSec: 390, language: 'tr', topicCode: 'degervizyon' },
    { provider: 'youtube', externalId: 'stu901', title: 'Maddi Uyum ve Bütçe', durationSec: 410, language: 'tr', topicCode: 'maddi' },
    { provider: 'youtube', externalId: 'vwx234', title: 'Yakınlık ve Bağ', durationSec: 370, language: 'tr', topicCode: 'yakinlik' },
  ];

  for (const v of videos) {
    const video = await prisma.video.upsert({
      where: { externalId_provider: undefined },
      update: { title: v.title, durationSec: v.durationSec, language: v.language, isActive: true },
      create: { provider: v.provider, externalId: v.externalId, title: v.title, durationSec: v.durationSec, language: v.language },
    }).catch(async () => {
      // Fallback: find or create by (provider, externalId)
      const found = await prisma.video.findFirst({ where: { provider: v.provider, externalId: v.externalId } });
      if (found) return found;
      return prisma.video.create({ data: { provider: v.provider, externalId: v.externalId, title: v.title, durationSec: v.durationSec, language: v.language } });
    });

    const topic = await prisma.topic.findUnique({ where: { code: v.topicCode } });
    if (topic) {
      await prisma.videoTopic.upsert({
        where: { videoId_topicId: { videoId: video.id, topicId: topic.id } },
        update: {},
        create: { videoId: video.id, topicId: topic.id },
      });
    }
  }

  // minimal prescription rules (can expand in V2)
  const rules = [
    { topicCode: 'guven', thresholdLte: 2, priority: 10, limitPerReport: 1 },
    { topicCode: 'iletisim', thresholdLte: 2, priority: 10, limitPerReport: 1 },
  ];
  for (const r of rules) {
    await prisma.prescriptionRule.upsert({
      where: { id: `${r.topicCode}-lte-${r.thresholdLte ?? 'x'}-gte-${r.thresholdGte ?? 'x'}` },
      update: { thresholdLte: r.thresholdLte ?? null, thresholdGte: r.thresholdGte ?? null, priority: r.priority, limitPerReport: r.limitPerReport ?? null },
      create: { id: `${r.topicCode}-lte-${r.thresholdLte ?? 'x'}-gte-${r.thresholdGte ?? 'x'}`, topicCode: r.topicCode, thresholdLte: r.thresholdLte ?? null, thresholdGte: r.thresholdGte ?? null, priority: r.priority, limitPerReport: r.limitPerReport ?? null },
    });
  }
}

async function main() {
  await upsertQuestionnaire('intro-100', 100);
  await upsertQuestionnaire('deep-500', 500);
  await seedI18n();
  await seedMedia();
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });
