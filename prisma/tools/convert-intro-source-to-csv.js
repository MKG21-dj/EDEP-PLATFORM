/*
  Converts domain JSON (intro-100-source.json) into flat CSV for our Questionnaire model.
  Output columns: index,promptKey,type,options,min,max,required,uiType
*/
const fs = require('fs');
const path = require('path');

const SRC = path.resolve(__dirname, '../data/intro-100-source.json');
const DEST = path.resolve(__dirname, '../data/intro-100.csv');

/** Map domain categories to our normalized types/ui */
function mapCategory(item) {
  const k = (item.kategori || '').toLowerCase();
  if (k.includes('likert') || k.includes('scale') || k.includes('slider')) {
    return { type: 'scale', uiType: 'slider' };
  }
  if (k.includes('matris')) {
    // For now, flatten as multiple scale rows is out of scope; keep as text placeholder
    return { type: 'text', uiType: 'matrix' };
  }
  if (k.includes('çoktan') && k.includes('tek')) {
    return { type: 'single', uiType: 'radio' };
  }
  if (k.includes('çoktan') && (k.includes('çoklu') || k.includes('multi'))) {
    return { type: 'multi', uiType: 'checkbox' };
  }
  if (k.includes('senaryo')) {
    return { type: 'single', uiType: 'radio' };
  }
  return { type: 'text', uiType: 'open' };
}

function extractOptions(item) {
  if (Array.isArray(item.cevaplar)) {
    // cevaplar can be array of strings or {secenek, puan}
    return item.cevaplar.map((c) => (typeof c === 'string' ? c : c.secenek)).filter(Boolean);
  }
  return [];
}

function extractMinMax(item) {
  if (item.puanlama && typeof item.puanlama === 'object') {
    if (typeof item.puanlama.min === 'number' && typeof item.puanlama.max === 'number') {
      return { min: item.puanlama.min, max: item.puanlama.max };
    }
  }
  return { min: '', max: '' };
}

function toCsvValue(v) {
  if (v == null) return '';
  const s = String(v);
  return s.includes(',') || s.includes('"') || s.includes('\n') ? '"' + s.replace(/"/g, '""') + '"' : s;
}

function extractFirstJsonArray(text) {
  // Be tolerant to accidental content after the first closing bracket
  let inString = false;
  let escapeNext = false;
  let depth = 0;
  let start = -1;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inString) {
      if (escapeNext) { escapeNext = false; continue; }
      if (ch === '\\') { escapeNext = true; continue; }
      if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') { inString = true; continue; }
    if (ch === '[') { if (depth === 0) start = i; depth++; continue; }
    if (ch === ']') { depth--; if (depth === 0 && start !== -1) { return text.slice(start, i + 1); } }
  }
  return null;
}

function run() {
  const raw = fs.readFileSync(SRC, 'utf8');
  const arrText = extractFirstJsonArray(raw);
  if (!arrText) throw new Error('Unable to locate JSON array in intro-100-source.json');
  const src = JSON.parse(arrText);
  // Optionally merge extra range (e.g., q91-100) if present
  const EXTRAS = [path.resolve(__dirname, '../data/intro-100-q91-100.json')];
  const byId = new Map();
  for (const it of src) byId.set(it.id || `anon-${byId.size+1}`, it);
  for (const p of EXTRAS) {
    if (fs.existsSync(p)) {
      try {
        const extra = JSON.parse(fs.readFileSync(p, 'utf8'));
        for (const it of extra) {
          const key = it.id || `anon-${byId.size+1}`;
          if (!byId.has(key)) byId.set(key, it);
        }
      } catch {}
    }
  }
  const merged = Array.from(byId.values());
  const rows = [];
  let index = 1;
  for (const item of merged) {
    const { type, uiType } = mapCategory(item);
    const { min, max } = extractMinMax(item);
    const opts = extractOptions(item);
    const promptKey = `questions.intro.q${String(index).padStart(3, '0')}`;
    rows.push({ index, promptKey, type, options: opts.join('|'), min, max, required: true, uiType });
    index += 1;
  }

  const header = 'index,promptKey,type,options,min,max,required,uiType';
  const lines = rows.map((r) => [r.index, r.promptKey, r.type, r.options, r.min, r.max, r.required, r.uiType].map(toCsvValue).join(','));
  const csv = [header, ...lines].join('\n');
  fs.writeFileSync(DEST, csv);
  console.log('Written:', DEST, `(${rows.length} rows)`);
}

if (require.main === module) run();


