/*
  Imports prisma/data/intro-100.csv into Questionnaire/Question.
*/
const fs = require('fs');
const path = require('path');
const { PrismaClient, QuestionType } = require('@prisma/client');
const prisma = new PrismaClient();

const CSV = path.resolve(__dirname, '../data/intro-100.csv');

function parseCsv(text) {
  const [headerLine, ...rest] = text.split(/\r?\n/).filter(Boolean);
  const headers = headerLine.split(',');
  return rest.map((line) => {
    const cols = [];
    let cur = '';
    let inQ = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') { inQ = !inQ; continue; }
      if (ch === ',' && !inQ) { cols.push(cur); cur = ''; continue; }
      cur += ch;
    }
    cols.push(cur);
    const obj = {};
    headers.forEach((h, i) => obj[h] = cols[i] ?? '');
    return obj;
  });
}

async function run() {
  const code = 'intro-100';
  const csvText = fs.readFileSync(CSV, 'utf8');
  const rows = parseCsv(csvText);
  const qn = await prisma.questionnaire.upsert({
    where: { code_version: { code, version: 1 } },
    update: {},
    create: { code, version: 1, isActive: true },
  });

  for (const r of rows) {
    const index = Number(r.index);
    const type = r.type;
    const options = r.options ? r.options.split('|').filter(Boolean) : [];
    const min = r.min ? Number(r.min) : null;
    const max = r.max ? Number(r.max) : null;
    await prisma.question.upsert({
      where: { questionnaireId_index: { questionnaireId: qn.id, index } },
      update: {
        promptKey: r.promptKey,
        type: QuestionType[type] ?? QuestionType.text,
        options: options.length ? { options } : null,
        min, max,
      },
      create: {
        questionnaireId: qn.id,
        index,
        promptKey: r.promptKey,
        type: QuestionType[type] ?? QuestionType.text,
        options: options.length ? { options } : null,
        min, max,
      },
    });
  }
  console.log('Imported', rows.length, 'rows into', code);
}

run().then(() => prisma.$disconnect()).catch(async (e) => { console.error(e); await prisma.$disconnect(); process.exit(1); });


