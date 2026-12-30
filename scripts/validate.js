#!/usr/bin/env node
/* Engli – validátor dátových súborov (web/data-*.js). Spustenie: node scripts/validate.js */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const WEB = path.join(__dirname, '..', 'web');
const ctx = {};
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ['data-vocab.js', 'data-grammar.js', 'data-phrases.js', 'data-tenses.js', 'data-tips.js']) {
  vm.runInContext(fs.readFileSync(path.join(WEB, f), 'utf8'), ctx, { filename: f });
}
const D = ctx.ENG_DATA;
const errs = [];
const LV = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);

/* ---------- vocab ---------- */
const topicNames = new Set((D.vocabTopics || []).map(t => t.name));
const seenEn = new Map();
(D.vocab || []).forEach((w, i) => {
  const tag = `vocab[${i}] ${w.en}`;
  if (!w.topic || !w.sk || !w.level || !w.pos || !w.ex) errs.push(`${tag} missing field`);
  if (!topicNames.has(w.topic)) errs.push(`${tag} unknown topic "${w.topic}"`);
  if (!LV.has(w.level)) errs.push(`${tag} bad level ${w.level}`);
  const key = String(w.en || '').toLowerCase();
  if (seenEn.has(key)) errs.push(`vocab dup en "${w.en}" (${seenEn.get(key) + 1} & ${i + 1})`);
  seenEn.set(key, i);
});
(D.vocabTopics || []).forEach(t => {
  if (!(D.vocab || []).some(w => w.topic === t.name)) errs.push(`topic without words: ${t.name}`);
});

/* ---------- grammar ---------- */
const gIds = new Set();
(D.grammar || []).forEach((s, i) => {
  const tag = `grammar ${s.id || i}`;
  if (!s.id || !s.title || !s.level || !s.rule) errs.push(`${tag} missing header field`);
  if (gIds.has(s.id)) errs.push(`${tag} duplicate id`);
  gIds.add(s.id);
  if (!LV.has(s.level)) errs.push(`${tag} bad level ${s.level}`);
  if (!Array.isArray(s.questions) || !s.questions.length) errs.push(`${tag} no questions`);
  (s.questions || []).forEach((q, qi) => {
    const qtag = `${tag} q${qi + 1}`;
    if (q.type === 'choice') {
      if (!Array.isArray(q.options) || q.options.length < 2) errs.push(`${qtag} choice options`);
      if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= (q.options || []).length) errs.push(`${qtag} bad answer index`);
    } else if (q.type === 'fill') {
      if (!Array.isArray(q.accept) || !q.accept.length) errs.push(`${qtag} fill accept empty`);
    } else if (q.type === 'order') {
      if (!q.answer) errs.push(`${qtag} order answer missing`);
    } else {
      errs.push(`${qtag} unknown type ${q.type}`);
    }
    if (!q.why) errs.push(`${qtag} missing why`);
  });
});

/* ---------- phrases ---------- */
const sitNames = new Set((D.phraseSituations || []).map(s => s.name));
const seenEnP = new Map();
(D.phrases || []).forEach((p, i) => {
  const tag = `phrase[${i}]`;
  if (!p.situation || !p.level || !p.en || !p.sk) errs.push(`${tag} missing field`);
  if (!sitNames.has(p.situation)) errs.push(`${tag} unknown situation "${p.situation}"`);
  if (!LV.has(p.level)) errs.push(`${tag} bad level ${p.level}`);
  const key = String(p.en || '').toLowerCase();
  if (seenEnP.has(key)) errs.push(`phrase dup en "${p.en}" (${seenEnP.get(key) + 1} & ${i + 1})`);
  seenEnP.set(key, i);
});
(D.phraseSituations || []).forEach(s => {
  if (!(D.phrases || []).some(p => p.situation === s.name)) errs.push(`situation without phrases: ${s.name}`);
});

/* ---------- tenses ---------- */
const tenseIds = new Set((D.tenses || []).map(t => t.id));
(D.tenses || []).forEach(t => { if (!t.trick) errs.push(`tense ${t.id} missing trick`); });
const tqIds = new Set();
let tqForm = 0, tqSit = 0;
(D.tenseQuestions || []).forEach((q, i) => {
  const tag = `tq ${q.id || i}`;
  if (tqIds.has(q.id)) errs.push(`${tag} duplicate id`);
  tqIds.add(q.id);
  if (q.tense && !tenseIds.has(q.tense) && q.tense !== 'third-conditional') errs.push(`${tag} unknown tense ${q.tense}`);
  if (q.type === 'form') tqForm++;
  if (q.type === 'situation') tqSit++;
  if (!Array.isArray(q.options) || q.options.length < 2) errs.push(`${tag} options`);
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer >= (q.options || []).length) errs.push(`${tag} bad answer`);
  if (!q.why) errs.push(`${tag} missing why`);
  if (!LV.has(q.level)) errs.push(`${tag} bad level`);
});
const spIds = new Set();
(D.speakingDrills || []).forEach((d, i) => {
  const tag = `drill ${d.id || i}`;
  if (spIds.has(d.id)) errs.push(`${tag} duplicate id`);
  spIds.add(d.id);
  if (d.tense && !tenseIds.has(d.tense) && d.tense !== 'third-conditional') errs.push(`${tag} unknown tense ${d.tense}`);
  if (!d.sk || !d.model) errs.push(`${tag} missing sk/model`);
});

/* ---------- tips ---------- */
const tipIds = new Set();
(D.tips || []).forEach((t, i) => {
  const tag = `tip[${i}] ${t.id || t.kind}`;
  if (!t.kind || !t.id) errs.push(`${tag} missing kind/id`);
  if (tipIds.has(t.id)) errs.push(`${tag} duplicate id`);
  tipIds.add(t.id);
  if (t.kind === 'duel') {
    ['left', 'right'].forEach(side => {
      const c = t[side];
      if (!c) { errs.push(`${tag} missing ${side}`); return; }
      if (!c.label || !c.word || !c.form || !Array.isArray(c.when) || !c.when.length || !Array.isArray(c.examples) || !c.examples.length) errs.push(`${tag} ${side} incomplete`);
      (c.examples || []).forEach(e => { if (!e.en || !e.sk) errs.push(`${tag} ${side} example missing en/sk`); });
    });
    if (t.trap && !(t.trap.context && t.trap.wrong && t.trap.right)) errs.push(`${tag} trap incomplete`);
  } else if (t.kind === 'trick' || t.kind === 'pron') {
    if (!t.hook) errs.push(`${tag} ${t.kind} missing hook`);
    if (!Array.isArray(t.lines) || !t.lines.length) errs.push(`${tag} ${t.kind} lines empty`);
    (t.lines || []).forEach(l => { if (!l.label || !l.text) errs.push(`${tag} ${t.kind} line missing label/text`); });
    if (t.example && (!t.example.en || !t.example.sk)) errs.push(`${tag} ${t.kind} example missing en/sk`);
  } else if (t.kind === 'bloopers') {
    if (!Array.isArray(t.rows) || !t.rows.length) errs.push(`${tag} bloopers rows empty`);
    (t.rows || []).forEach(r => { if (!r.wrong || !r.right || !r.why) errs.push(`${tag} bloopers row missing wrong/right/why`); });
  } else if (t.kind === 'rhyme') {
    if (!Array.isArray(t.verses) || !t.verses.length) errs.push(`${tag} rhyme verses empty`);
    if (t.example && typeof t.example !== 'string') errs.push(`${tag} rhyme example must be string`);
  } else if (t.kind === 'fact') {
    if (!t.text) errs.push(`${tag} fact missing text`);
    if (t.word && typeof t.word !== 'string') errs.push(`${tag} fact word must be string`);
  } else if (t.kind === 'falsefriends') {
    if (!Array.isArray(t.rows) || !t.rows.length) errs.push(`${tag} falsefriends rows empty`);
    (t.rows || []).forEach(r => { if (!r.en || !r.looks || !r.real || !r.example) errs.push(`${tag} falsefriends row incomplete`); });
  } else {
    errs.push(`${tag} unknown kind ${t.kind}`);
  }
});

/* ---------- summary ---------- */
const byLevelVocab = {};
(D.vocab || []).forEach(w => { byLevelVocab[w.level] = (byLevelVocab[w.level] || 0) + 1; });
const byLevelPhrases = {};
(D.phrases || []).forEach(p => { byLevelPhrases[p.level] = (byLevelPhrases[p.level] || 0) + 1; });
const tips = D.tips || [];
const rows = k => (tips.find(t => t.kind === k) || { rows: [] }).rows.length;

console.log('vocab:', D.vocab.length, 'topics:', D.vocabTopics.length, 'levels:', JSON.stringify(byLevelVocab));
console.log('grammar sets:', D.grammar.length, 'questions:', D.grammar.reduce((n, s) => n + s.questions.length, 0), 'C1 sets:', D.grammar.filter(s => s.level === 'C1').length);
console.log('phrases:', D.phrases.length, 'situations:', D.phraseSituations.length, 'levels:', JSON.stringify(byLevelPhrases));
console.log('tenses:', D.tenses.length, 'tenseQuestions:', D.tenseQuestions.length, `(form ${tqForm}, situation ${tqSit})`, 'drills:', D.speakingDrills.length);
console.log('tips:', tips.length, '(duels', tips.filter(t => t.kind === 'duel').length, ', tricks', tips.filter(t => t.kind === 'trick').length, ', prons', tips.filter(t => t.kind === 'pron').length, ', rhymes', tips.filter(t => t.kind === 'rhyme').length, ', facts', tips.filter(t => t.kind === 'fact').length, ', falsefriends rows', rows('falsefriends'), ', bloopers rows', rows('bloopers') + ')');
console.log('errors:', errs.length);
errs.forEach(e => console.log(' -', e));
process.exit(errs.length ? 1 : 0);
