/* Engli – angličtina každý deň: logika aplikácie (vanilla JS, bez závislostí) */
(function () {
  'use strict';

  const D = window.ENG_DATA || {};
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const STORE_KEY = 'engli.v1';
  const INTERVALS = [0, 1, 2, 4, 7, 15, 30, 60];
  const GOALS = [30, 50, 80];

  const app = document.getElementById('app');
  const levelSel = document.getElementById('levelSel');
  const streakChip = document.getElementById('streakChip');
  const tabbar = document.getElementById('tabbar');

  const ICON = {
    speaker: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>'
  };

  // ---------- pomocné funkcie ----------
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  function slug(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  }
  function shuffle(a) {
    const arr = a.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
  function normAns(s) {
    return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[’‘`´]/g, "'").replace(/[^a-z0-9' ]+/g, ' ')
      .replace(/'/g, '').replace(/\s+/g, ' ').trim();
  }
  function dkey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function addDaysKey(key, n) {
    const p = key.split('-').map(Number);
    const dt = new Date(p[0], p[1] - 1, p[2]);
    dt.setDate(dt.getDate() + n);
    return dkey(dt);
  }
  const TODAY = () => dkey(new Date());
  function dayWord(n) { return n === 1 ? 'deň' : (n >= 2 && n <= 4) ? 'dni' : 'dní'; }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  // ---------- údaje (indexy) ----------
  const TOPIC_INDEX = {};
  (D.vocabTopics || []).forEach((t, i) => { TOPIC_INDEX[t.name] = i; });
  const SIT_INDEX = {};
  (D.phraseSituations || []).forEach((s, i) => { SIT_INDEX[s.name] = i; });
  const SET_BY_ID = {};
  (D.grammar || []).forEach(s => { SET_BY_ID[s.id] = s; });

  const wk = w => 'w:' + slug(w.en);
  const pk = p => 'p:' + slug(p.en);
  const gk = (setId, qi) => setId + ':' + qi;

  // ---------- pokrok ----------
  function defaults() {
    return { v: 1, level: 'all', xp: 0, days: {}, srs: {}, gstat: {}, gdone: {}, heard: {}, speak: {}, rate: 0.9, goal: 50 };
  }
  let P;
  try {
    const raw = localStorage.getItem(STORE_KEY);
    P = raw ? Object.assign(defaults(), JSON.parse(raw)) : defaults();
  } catch (e) { P = defaults(); }
  if (!P.days) P.days = {};
  if (!P.srs) P.srs = {};
  if (!P.gstat) P.gstat = {};
  if (!P.gdone) P.gdone = {};
  if (!P.heard) P.heard = {};
  if (!P.speak) P.speak = {};

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(P)); } catch (e) { /* súkromný režim */ }
  }
  function addXp(n) {
    if (!n) return;
    P.xp = (P.xp || 0) + n;
    const t = TODAY();
    P.days[t] = (P.days[t] || 0) + n;
    save();
  }
  function todayXp() { return P.days[TODAY()] || 0; }
  function streakCount() {
    let n = 0;
    const dt = new Date();
    if ((P.days[dkey(dt)] || 0) < P.goal) dt.setDate(dt.getDate() - 1);
    for (let guard = 0; guard < 4000; guard++) {
      const k = dkey(dt);
      if ((P.days[k] || 0) >= P.goal) { n++; dt.setDate(dt.getDate() - 1); } else break;
    }
    return n;
  }

  function lvlOk(l) { return P.level === 'all' || l === P.level; }
  function vocabAll() { return D.vocab.filter(w => lvlOk(w.level)); }
  function vocabForTopic(topic) { return vocabAll().filter(w => w.topic === topic); }
  function grammarForLevel() { return D.grammar.filter(s => lvlOk(s.level)); }
  function phrasesAll() { return D.phrases.filter(p => lvlOk(p.level)); }
  function phrasesForSit(sit) { return phrasesAll().filter(p => p.situation === sit); }

  function wState(w) { return P.srs[wk(w)] || { b: 0, d: null }; }
  function dueWord(w) { const s = P.srs[wk(w)]; return !s || !s.d || s.d <= TODAY(); }
  function dueCount(words) { return words.filter(dueWord).length; }
  function srsHit(w, correct) {
    const key = wk(w);
    const st = P.srs[key] || { b: 0, d: null, seen: 0, ok: 0 };
    st.b = correct ? Math.min(7, (st.b || 0) + 1) : 0;
    st.d = addDaysKey(TODAY(), INTERVALS[st.b] || 0);
    st.seen = (st.seen || 0) + 1;
    st.ok = (st.ok || 0) + (correct ? 1 : 0);
    P.srs[key] = st;
    save();
  }
  function masteredCount(words) { return words.filter(w => (P.srs[wk(w)] && P.srs[wk(w)].b || 0) >= 3).length; }

  // rozprávacie drily (Časy) – vlastný SRS
  function speakingAll() { return (D.speakingDrills || []).filter(d => lvlOk(d.level)); }
  function spKey(d) { return 's:' + d.id; }
  function spDue(d) { const s = P.speak[spKey(d)]; return !s || !s.d || s.d <= TODAY(); }
  function spHit(d, ok) {
    const key = spKey(d);
    const st = P.speak[key] || { b: 0, d: null };
    st.b = ok ? Math.min(7, (st.b || 0) + 1) : 0;
    st.d = addDaysKey(TODAY(), INTERVALS[st.b] || 0);
    P.speak[key] = st;
    save();
  }
  function spMastered(list) { return list.filter(d => (P.speak[spKey(d)] && P.speak[spKey(d)].b || 0) >= 3).length; }
  function tenseLabel(id) {
    const t = (D.tenses || []).find(x => x.id === id);
    return t ? t.name : (id === 'third-conditional' ? '3. kondicionál' : '');
  }
  function tenseQKey(q) { return 'tq:' + q.id; }

  // ---------- TTS ----------
  let voices = [];
  function refreshVoices() {
    try {
      voices = ('speechSynthesis' in window ? window.speechSynthesis.getVoices() : []).filter(v => /^en(-|$)/i.test(v.lang));
    } catch (e) { voices = []; }
  }
  if ('speechSynthesis' in window) {
    refreshVoices();
    try { window.speechSynthesis.addEventListener('voiceschanged', refreshVoices); } catch (e) { /* starší prehliadač */ }
  }
  function makeUtter(text, slow) {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    const pref = voices.find(v => /Samantha|Google US English|Aria|Jenny|Zira/i.test(v.name)) ||
      voices.find(v => v.lang === 'en-US') || voices[0];
    if (pref) u.voice = pref;
    u.rate = slow ? Math.max(0.5, P.rate * 0.65) : P.rate;
    return u;
  }
  function speak(text, slow) {
    if (!('speechSynthesis' in window)) { toast('Tento prehliadač nepodporuje čítanie nahlas.'); return; }
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(makeUtter(text, slow));
    } catch (e) { /* nič */ }
  }
  function stopSpeak() {
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) { /* nič */ }
  }
  function speakAll(texts, btn) {
    if (!('speechSynthesis' in window)) { toast('Tento prehliadač nepodporuje čítanie nahlas.'); return; }
    try {
      window.speechSynthesis.cancel();
      if (btn && btn.dataset.playing === '1') {
        btn.dataset.playing = '0';
        btn.innerHTML = ICON.speaker + ' Prehrať celú sadu';
        return;
      }
      const list = texts.slice();
      if (btn) { btn.dataset.playing = '1'; btn.innerHTML = '■ Zastaviť prehrávanie'; }
      const reset = () => { if (btn) { btn.dataset.playing = '0'; btn.innerHTML = ICON.speaker + ' Prehrať celú sadu'; } };
      list.forEach((t, i) => {
        const u = makeUtter(t, false);
        if (i === list.length - 1) u.onend = reset;
        u.onerror = reset;
        window.speechSynthesis.speak(u);
      });
    } catch (e) { /* nič */ }
  }

  // ---------- toast ----------
  let toastTimer = null;
  function toast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  // ---------- hlavička a navigácia ----------
  function updateChrome() {
    if (levelSel && !levelSel.options.length) {
      levelSel.innerHTML = '<option value="all">Všetky úrovne</option>' +
        LEVELS.map(l => '<option value="' + l + '">' + l + '</option>').join('');
    }
    if (levelSel) levelSel.value = P.level;
    const st = streakCount();
    if (streakChip) {
      streakChip.innerHTML = '🔥 <b>' + st + '</b>';
      streakChip.classList.toggle('off', st === 0);
      streakChip.title = 'Séria: ' + st + ' ' + dayWord(st) + ' po sebe';
    }
  }
  function navFromRoute(name) {
    if (!name || name === 'home') return 'home';
    if (name === 'slovicka') return 'slovicka';
    if (name === 'gramatika' || name === 'casy' || name === 'tipy') return 'gramatika';
    if (name === 'frazy' || name === 'pocuvanie') return 'frazy';
    if (name === 'prehlad') return 'prehlad';
    return '';
  }
  function setTab(name) {
    if (!tabbar) return;
    $$('a[data-nav]', tabbar).forEach(a => a.classList.toggle('active', a.dataset.nav === name));
  }

  // ---------- router ----------
  let session = null;
  let lastOrigin = '#/';

  function parseHash() {
    const h = location.hash.replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean).map(decodeURIComponent);
    return { name: parts[0] || 'home', args: parts.slice(1) };
  }

  function render() {
    if (!D.vocab) { app.innerHTML = '<div class="card empty"><h1>Chyba dát</h1><p>Nepodarilo sa načítať obsah.</p></div>'; return; }
    const r = parseHash();
    updateChrome();
    if (r.name !== 'session' && session) { stopSpeak(); session = null; }
    document.body.classList.toggle('in-session', r.name === 'session' && !!session);
    setTab(r.name === 'session' && session ? navFromRoute(parseHashOf(session.origin).name) : navFromRoute(r.name));

    switch (r.name) {
      case 'home': renderHome(); break;
      case 'slovicka': r.args.length ? renderTopic(parseInt(r.args[0], 10)) : renderVocab(); break;
      case 'gramatika': r.args.length ? renderGrammarSet(parseInt(r.args[0], 10)) : renderGrammar(); break;
      case 'casy': renderTenses(); break;
      case 'tipy': renderTips(r.args[0]); break;
      case 'frazy': r.args.length ? renderPhraseSit(parseInt(r.args[0], 10)) : renderPhrases(); break;
      case 'pocuvanie': renderListen(); break;
      case 'prehlad': renderStats(); break;
      case 'session': renderSession(); break;
      default: app.innerHTML = '<div class="card empty"><h1>Hmm, túto stránku nepoznám</h1><p><a class="btn btn-primary" href="#/">Späť na domov</a></p></div>';
    }
  }
  function parseHashOf(hash) {
    const h = String(hash || '').replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    return { name: parts[0] || 'home', args: parts.slice(1) };
  }

  // =========================================================
  //  DOMOV
  // =========================================================
  function pickWordOfDay(words) {
    if (!words.length) return null;
    // slovo dňa vyberáme z pokročilejších úrovní, nech to nie je „house“ každý druhý deň
    const hard = words.filter(w => w.level === 'B2' || w.level === 'C1');
    const pool = hard.length ? hard : words;
    let h = 0;
    for (const ch of TODAY()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return pool[h % pool.length];
  }

  function pickTipOfDay() {
    const pool = (D.tips || []).filter(t => t.kind !== 'bloopers');
    if (!pool.length) return null;
    let h = 0;
    for (const ch of TODAY()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return pool[h % pool.length];
  }

  // kategórie Tipov a trikov (rovnaké poradie ako na stránke #/tipy) – používa úvod aj renderTips
  function tipCategories() {
    const tips = D.tips || [];
    const defs = [
      { k: 'duel', emoji: '⚔️', label: 'Duely' },
      { k: 'trick', emoji: '🧠', label: 'Fígle' },
      { k: 'pron', emoji: '🎤', label: 'Výslovnosť' },
      { k: 'rhyme', emoji: '🎵', label: 'Riekanky' },
      { k: 'falsefriends', emoji: '🎭', label: 'Falošní priatelia' },
      { k: 'fact', emoji: '💡', label: 'Zaujímavosti' },
      { k: 'bloopers', emoji: '🚨', label: 'Chyby' }
    ];
    return defs.map(d => {
      const items = tips.filter(t => t.kind === d.k);
      let count = items.length;
      if (d.k === 'falsefriends' || d.k === 'bloopers') count = items.reduce((n, it) => n + it.rows.length, 0);
      return Object.assign({}, d, { count, items });
    }).filter(c => c.count > 0);
  }

  function renderHome() {
    document.title = 'Engli – angličtina každý deň';
    const xp = todayXp(), goal = P.goal;
    const pct = Math.min(100, Math.round(xp / goal * 100));
    const st = streakCount();
    const vAll = vocabAll();
    const due = dueCount(vAll);
    const mastered = masteredCount(vAll);
    const gSets = grammarForLevel();
    const gDone = gSets.filter(s => P.gdone[s.id]).length;
    const phr = phrasesAll();
    const sits = (D.phraseSituations || []).filter(s => phrasesForSit(s.name).length);
    const wotd = pickWordOfDay(vAll);
    const tipDay = pickTipOfDay();

    const hour = new Date().getHours();
    const greet = hour < 9 ? 'Dobré ráno' : hour < 18 ? 'Dobrý deň' : 'Dobrý večer';
    const dateStr = cap(new Date().toLocaleDateString('sk-SK', { weekday: 'long', day: 'numeric', month: 'long' }));
    const left = Math.max(0, goal - xp);
    const sub = xp >= goal ? 'Dnešný cieľ máš za sebou. Skvelá práca!' : 'Dnes ti chýba ešte ' + left + ' XP do cieľa.';

    let wotdHtml = '';
    if (wotd) {
      wotdHtml = `
      <section class="card wotd">
        <div class="wotd-top"><span class="overline">Slovo dňa</span><span class="pill lv-${wotd.level}">${wotd.level}</span></div>
        <div class="wotd-word">${esc(wotd.en)} <button class="speak-btn" data-speak="${esc(wotd.en)}" aria-label="Prečítať slovo">${ICON.speaker}</button></div>
        <div class="wotd-sk">${esc(wotd.sk)}</div>
        <p class="wotd-ex">${esc(wotd.ex)}</p>
        <a class="wotd-link" href="#/slovicka/${TOPIC_INDEX[wotd.topic]}">Prejsť na tému ${esc(wotd.topic)} →</a>
      </section>`;
    }

    let tipDayHtml = '';
    if (tipDay) {
      let tdSub = '';
      if (tipDay.kind === 'duel') tdSub = tipDay.question || '';
      else if (tipDay.kind === 'trick') tdSub = tipDay.hook || '';
      else if (tipDay.kind === 'rhyme') tdSub = tipDay.note || (tipDay.verses && tipDay.verses[0]) || '';
      else if (tipDay.kind === 'fact') tdSub = tipDay.text || '';
      if (tdSub.length > 130) tdSub = tdSub.slice(0, 127).replace(/\s+\S*$/, '') + '…';
      tipDayHtml = `
      <section class="card tip-day">
        <div class="tip-day-top"><span class="overline">Fígeľ dňa</span><span class="tip-day-emoji">${tipDay.kind === 'duel' ? '⚔️' : (tipDay.emoji || '💡')}</span></div>
        <div class="tip-day-title">${esc(tipDay.title)}</div>
        <p class="tip-day-sub">${esc(tdSub)}</p>
        <a class="wotd-link" href="#/tipy">Všetky tipy a triky →</a>
      </section>`;
    }

    const phrasesNote = phr.length
      ? phr.length + ' fráz v ' + sits.length + ' situáciách'
      : 'Pre túto úroveň zatiaľ nemáme frázy';

    app.innerHTML = `
      <div class="home">
      <section class="hero">
        <div class="hero-row">
          <div class="hero-text">
            <p class="hero-kicker">${esc(dateStr)}</p>
            <h1 class="hero-title">${greet} <span class="h-emoji">👋</span></h1>
            <p class="hero-sub">${esc(sub)}</p>
          </div>
          <div class="goal-ring" style="--p:${pct}" role="img" aria-label="Dnešný cieľ: ${xp} z ${goal} XP">
            <div class="goal-ring-in"><b>${xp}</b><span>/ ${goal} XP</span></div>
          </div>
        </div>
        <button class="btn hero-cta" id="mixBtn">Denný mix <span>· 10 otázok →</span></button>
        <div class="hero-meta">
          <span>🔥 ${st} ${dayWord(st)} v sérii</span><span class="dot">·</span><span>💎 ${P.xp || 0} XP celkovo</span>
        </div>
      </section>

      <div class="tiles">
        <a class="tile" href="#/slovicka">
          <span class="tile-ico">🃏</span>
          <span class="tile-body"><b>Slovíčka</b><small>${due ? due + ' na zopakovanie' : 'Nič na dnes'} · ${mastered} z ${vAll.length} zvládnutých</small></span>
          <span class="tile-arrow">→</span>
        </a>
        <a class="tile" href="#/gramatika">
          <span class="tile-ico">✏️</span>
          <span class="tile-body"><b>Gramatika</b><small>${gSets.length ? gDone + ' z ' + gSets.length + ' tém hotových' : 'Pre túto úroveň zatiaľ bez cvičení'}</small></span>
          <span class="tile-arrow">→</span>
        </a>
        <a class="tile" href="#/frazy">
          <span class="tile-ico">💬</span>
          <span class="tile-body"><b>Frázy</b><small>${esc(phrasesNote)}</small></span>
          <span class="tile-arrow">→</span>
        </a>
        <a class="tile" href="#/pocuvanie">
          <span class="tile-ico">🎧</span>
          <span class="tile-body"><b>Počúvanie</b><small>Výber významu aj diktát</small></span>
          <span class="tile-arrow">→</span>
        </a>
        <div class="tile tile-wide tile-tips">
          <a class="tile-tips-link" href="#/tipy">
            <span class="tile-ico">🧠</span>
            <span class="tile-body"><b>Tipy a triky – čo kedy použiť a prečo</b><small>Vyber si kategóriu – alebo otvor všetky</small></span>
            <span class="tile-arrow" aria-hidden="true">→</span>
          </a>
          <nav class="tip-cats tip-cats-home" aria-label="Kategórie Tipov a trikov">
            ${tipCategories().map(c => `<a class="tip-cat" href="#/tipy/${c.k}">${c.emoji} ${esc(c.label)}<span class="tip-cat-n">${c.count}</span></a>`).join('')}
          </nav>
        </div>
      </div>

      <a class="tile tile-wide" href="#/casy">
        <span class="tile-ico">🧭</span>
        <span class="tile-body"><b>Časy – kedy ktorý použiť</b><small>Prehľad časov, rozhodovačka zo situácií a rozprávanie nahlas</small></span>
        <span class="tile-arrow">→</span>
      </a>

      ${wotdHtml}
      ${tipDayHtml}
      </div>
    `;

    const mixBtn = $('#mixBtn');
    if (mixBtn) mixBtn.addEventListener('click', () => startSession('mix'));
  }

  // =========================================================
  //  SLOVÍČKA
  // =========================================================
  function pageHead(title, sub, backHref) {
    return `<div class="page-head">
      ${backHref ? `<a class="back-link" href="${backHref}">← Späť</a>` : ''}
      <h1>${title}</h1>
      ${sub ? `<p class="sub">${sub}</p>` : ''}
    </div>`;
  }

  function levelPill(level) {
    return `<span class="pill lv-${level}">${level}</span>`;
  }

  function renderVocab() {
    document.title = 'Slovíčka – Engli';
    updateChrome();
    const vAll = vocabAll();
    const mastered = masteredCount(vAll);
    const total = vAll.length;
    const pct = total ? Math.round(mastered / total * 100) : 0;
    const topics = D.vocabTopics.map((t, i) => ({ t, i, words: vocabForTopic(t.name) })).filter(x => x.words.length);

    app.innerHTML = `
      ${pageHead('Slovíčka', 'Kartičky, kvíz a písanie – vyber si tému.')}
      <section class="card progress-card">
        <div class="pc-row"><span>Zvládnuté slovíčka</span><b>${mastered} / ${total}</b></div>
        <div class="bar"><span style="width:${pct}%"></span></div>
        <p class="muted small">Kartička je „zvládnutá“, keď ju správne zopakuješ aspoň trikrát s rastúcimi prestávkami.</p>
      </section>
      <div class="rows">
        ${topics.map(x => {
          const due = dueCount(x.words);
          const done = masteredCount(x.words);
          const p = x.words.length ? Math.round(done / x.words.length * 100) : 0;
          return `
          <a class="row-card" href="#/slovicka/${x.i}">
            <span class="row-emoji">${x.t.emoji}</span>
            <span class="row-main">
              <span class="row-title">${esc(x.t.name)} ${due ? `<span class="badge-due">${due} na opakovanie</span>` : ''}</span>
              <span class="row-desc">${esc(x.t.desc)}</span>
              <span class="bar"><span style="width:${p}%"></span></span>
              <span class="row-meta">${x.words.length} slovíčok · zvládnuté: ${done}</span>
            </span>
            <span class="row-arrow">›</span>
          </a>`;
        }).join('')}
      </div>
      ${topics.length ? '' : '<div class="card empty"><p>Pre túto úroveň nemáme slovíčka. Skús v hlavičke zmeniť úroveň na „Všetky úrovne“.</p></div>'}
    `;
  }

  function renderTopic(idx) {
    const topic = D.vocabTopics[idx];
    if (!topic) { app.innerHTML = '<div class="card empty"><h1>Téma sa nenašla</h1><p><a class="btn btn-primary" href="#/slovicka">Späť na slovíčka</a></p></div>'; return; }
    document.title = topic.name + ' – Slovíčka – Engli';
    const words = vocabForTopic(topic.name);
    const due = dueCount(words);
    const done = masteredCount(words);

    app.innerHTML = `
      <div class="page-head">
        <a class="back-link" href="#/slovicka">← Všetky témy</a>
        <h1><span class="h-emoji">${topic.emoji}</span> ${esc(topic.name)}</h1>
        <p class="sub">${esc(topic.desc)}</p>
      </div>
      ${words.length ? `
      <div class="modes">
        <button class="mode-card" data-start="cards">
          <span class="mode-ico">🃏</span>
          <span class="mode-body"><b>Kartičky</b><small>${due ? due + ' na opakovanie' : 'Všetky na opakovanie'}</small></span>
        </button>
        <button class="mode-card" data-start="vquiz">
          <span class="mode-ico">✅</span>
          <span class="mode-body"><b>Kvíz</b><small>výber z možností</small></span>
        </button>
        <button class="mode-card" data-start="vtype">
          <span class="mode-ico">⌨️</span>
          <span class="mode-body"><b>Písanie</b><small>sk → en</small></span>
        </button>
      </div>
      <div class="card progress-card">
        <div class="pc-row"><span>Zvládnuté v téme</span><b>${done} / ${words.length}</b></div>
        <div class="bar"><span style="width:${words.length ? Math.round(done / words.length * 100) : 0}%"></span></div>
      </div>
      <h2 class="section-title">Slovíčka v téme</h2>
      <div class="card word-list">
        ${words.map(w => `
          <div class="word-row">
            <div class="word-main">
              <div class="word-en">${esc(w.en)} <span class="pos">${esc(w.pos)}</span> ${levelPill(w.level)}</div>
              <div class="word-sk">${esc(w.sk)}</div>
            </div>
            <button class="speak-btn" data-speak="${esc(w.en)}" aria-label="Prečítať ${esc(w.en)}">${ICON.speaker}</button>
          </div>`).join('')}
      </div>
      ` : '<div class="card empty"><p>Pre túto úroveň tu nie sú slovíčka. Zmeň úroveň v hlavičke.</p></div>'}
    `;

    $$('[data-start]', app).forEach(btn => {
      btn.addEventListener('click', () => startSession(btn.dataset.start, { topic: topic.name }));
    });
  }

  // =========================================================
  //  ČASY – kedy ktorý čas použiť
  // =========================================================
  function renderTenses() {
    document.title = 'Časy – kedy ktorý použiť – Engli';
    const tenses = D.tenses || [];
    let tq = (D.tenseQuestions || []).filter(q => lvlOk(q.level));
    if (!tq.length) tq = D.tenseQuestions || [];
    let spAll = speakingAll();
    if (!spAll.length) spAll = D.speakingDrills || [];
    const spDueN = spAll.filter(spDue).length;
    const groups = [
      { id: 'present', label: 'Prítomnosť' },
      { id: 'past', label: 'Minulosť' },
      { id: 'future', label: 'Budúcnosť' }
    ];
    const contrast = D.contrast || [];

    const cardHtml = t => {
      const cnt = (D.tenseQuestions || []).filter(q => q.tense === t.id).length;
      return `
      <details class="tense-card">
        <summary>
          <span class="tense-head"><b>${esc(t.name)}</b><small>${esc(t.summary)}</small></span>
          ${levelPill(t.level)}
          <span class="tense-chev" aria-hidden="true">›</span>
        </summary>
        <div class="tense-body">
          <div class="tense-block"><h4>Kedy ho použiť</h4><ul>${t.when.map(x => '<li>' + esc(x) + '</li>').join('')}</ul></div>
          <div class="tense-block"><h4>Signálne slová</h4><div class="tense-signals">${t.signals.map(s => '<span class="sig-chip">' + esc(s) + '</span>').join('')}</div></div>
          <div class="tense-form"><b>Tvar:</b> ${esc(t.form)}</div>
          <div class="tense-ex">
            <span class="en">${esc(t.exEn)} <button class="speak-btn" data-speak="${esc(t.exEn)}" aria-label="Prečítať príklad">${ICON.speaker}</button></span>
            <span class="sk">${esc(t.exSk)}</span>
          </div>
          <div class="tense-trap">⚠️ ${esc(t.trap)}</div>
          ${t.trick ? `<div class="tense-trick">💡 <b>Fígeľ:</b> ${esc(t.trick)}</div>` : ''}
          ${cnt ? `<button class="btn btn-soft btn-sm" data-tense-quiz="${t.id}">Precvičiť tento čas (${cnt})</button>` : ''}
        </div>
      </details>`;
    };

    app.innerHTML = `
      ${pageHead('Časy', 'Kedy ktorý čas použiť – pri rozprávaní aj v práci.')}

      <div class="tenses-top">
      ${contrast.length ? `
      <section class="card four-card">
        <div class="overline">Jeden nápad, štyri časy</div>
        <ul class="four-list">
          ${contrast.map(c => `
          <li>
            <span class="four-tag">${esc(c.tag)}</span>
            <span class="four-en">${esc(c.en)} <button class="speak-btn" data-speak="${esc(c.en)}" aria-label="Prečítať vetu">${ICON.speaker}</button></span>
            <span class="four-sk">${esc(c.sk)}</span>
          </li>`).join('')}
        </ul>
      </section>` : ''}

      <div class="modes modes-2">
        <button class="mode-card" data-tq-start>
          <span class="mode-ico">🧭</span>
          <span class="mode-body"><b>Rozhodovačka</b><small>${tq.length} situácií – vyber správny čas</small></span>
        </button>
        <button class="mode-card" data-sp-start>
          <span class="mode-ico">🗣️</span>
          <span class="mode-body"><b>Rozprávanie</b><small>${spDueN ? spDueN + ' na precvičenie' : 'Povedz vety nahlas'}</small></span>
        </button>
      </div>
      </div>

      <a class="tips-cta" href="#/tipy">
        <span class="tips-cta-ico">🧠</span>
        <span class="tips-cta-body"><b>Tipy a triky – čo kedy použiť a prečo</b><small>Rozhodovacie duely (will vs going to, present perfect vs past simple…), fígle na zapamätanie a chyby, ktoré prezrádzajú Slováka</small></span>
        <span class="tile-arrow">→</span>
      </a>

      ${groups.map(g => {
        const list = tenses.filter(t => t.time === g.id);
        if (!list.length) return '';
        return `<div class="time-group"><div class="tense-time">${g.label}</div>${list.map(cardHtml).join('')}</div>`;
      }).join('')}

      ${tenses.length ? '' : '<div class="card empty"><p>Pre túto úroveň nemáme karty časov. Prepni úroveň na „Všetky úrovne“.</p></div>'}
    `;

    const tqBtn = $('[data-tq-start]', app);
    if (tqBtn) tqBtn.addEventListener('click', () => startSession('tensequiz'));
    const spBtn = $('[data-sp-start]', app);
    if (spBtn) spBtn.addEventListener('click', () => startSession('speak'));
    $$('[data-tense-quiz]', app).forEach(b => b.addEventListener('click', e => {
      e.preventDefault();
      startSession('tensequiz', { tense: b.dataset.tenseQuiz });
    }));
  }

  // =========================================================
  //  TIPY A TRIKY
  // =========================================================
  function renderTips(catArg) {
    document.title = 'Tipy a triky – Engli';
    const tips = D.tips || [];
    const duels = tips.filter(t => t.kind === 'duel');
    const tricks = tips.filter(t => t.kind === 'trick');
    const prons = tips.filter(t => t.kind === 'pron');
    const rhymes = tips.filter(t => t.kind === 'rhyme');
    const ffs = tips.filter(t => t.kind === 'falsefriends');
    const facts = tips.filter(t => t.kind === 'fact');
    const bloops = tips.filter(t => t.kind === 'bloopers');

    const accentTitle = (title, accent) => {
      const t = esc(title);
      if (!accent) return t;
      const a = esc(accent);
      const i = t.indexOf(a);
      if (i === -1) return t;
      return t.slice(0, i) + '<span class="duel-accent">' + a + '</span>' + t.slice(i + a.length);
    };
    const duelEx = ex => `<div class="duel-ex"><span class="duel-ex-en">${esc(ex.en)} <button class="speak-btn" data-speak="${esc(ex.en)}" aria-label="Prečítať vetu">${ICON.speaker}</button></span><span class="duel-ex-sk">${esc(ex.sk)}</span></div>`;
    const duelCol = (c, side) => `
      <div class="duel-col duel-col-${side}">
        <div class="duel-head"><span class="duel-label">${esc(c.label)}</span><span class="duel-word">${esc(c.word)}</span></div>
        <div class="duel-body">
          <ul class="duel-when">${c.when.map(w => '<li>' + esc(w) + '</li>').join('')}</ul>
          <div class="duel-form">${esc(c.form)}</div>
          ${c.examples.map(duelEx).join('')}
        </div>
      </div>`;
    const duelHtml = d => `
      <article class="tip-card duel-card">
        <h2 class="duel-title">${accentTitle(d.title, d.accent)}</h2>
        <p class="duel-q">${esc(d.question)}</p>
        <div class="duel-grid">${duelCol(d.left, 'left')}${duelCol(d.right, 'right')}</div>
        ${d.trap ? `<div class="duel-trap"><b>Pozor na túto chybu</b><span class="duel-trap-ctx">${esc(d.trap.context)}</span><span class="duel-trap-wrong">Menej prirodzené: <s>${esc(d.trap.wrong)}</s></span><span class="duel-trap-right">✓ ${esc(d.trap.right)}</span></div>` : ''}
      </article>`;

    const sample = ex => `<div class="tip-sample"><span class="tip-sample-en">${esc(ex.en)} <button class="speak-btn" data-speak="${esc(ex.en)}" aria-label="Prečítať vetu">${ICON.speaker}</button></span>${ex.sk ? `<span class="tip-sample-sk">${esc(ex.sk)}</span>` : ''}</div>`;
    const trickHtml = t => `
      <article class="tip-card trick-card">
        <div class="tip-head"><span class="tip-emoji">${t.emoji || '💡'}</span><div class="tip-headtext"><h2>${esc(t.title)}</h2></div></div>
        <div class="tip-hook">${esc(t.hook)}</div>
        <ul class="tip-lines">
          ${t.lines.map(l => `<li><b>${esc(l.label)}</b> ${esc(l.text)}${l.ex ? `<span class="tip-ex">${esc(l.ex)}</span>` : ''}</li>`).join('')}
        </ul>
        ${t.example ? sample(t.example) : ''}
        ${(t.examples || []).map(sample).join('')}
        ${t.tip ? `<p class="tip-foot">💡 ${esc(t.tip)}</p>` : ''}
      </article>`;

    const bloopHtml = b => `
      <article class="tip-card bloops-card">
        <div class="tip-head"><span class="tip-emoji">${b.emoji || '🚨'}</span><div class="tip-headtext"><h2>${esc(b.title)}</h2>${b.sub ? `<p class="tip-sub">${esc(b.sub)}</p>` : ''}</div></div>
        <ul class="bloop-list">
          ${b.rows.map(r => `<li>
            <div class="bloop-wrong">❌ ${esc(r.wrong)}</div>
            <div class="bloop-right">✓ ${esc(r.right)} <button class="speak-btn" data-speak="${esc(r.right)}" aria-label="Prečítať správnu vetu">${ICON.speaker}</button></div>
            <div class="bloop-why">${esc(r.why)}</div>
          </li>`).join('')}
        </ul>
      </article>`;

    const rhymeHtml = r => `
      <article class="tip-card rhyme-card">
        <div class="tip-head"><span class="tip-emoji">${r.emoji || '🎵'}</span><div class="tip-headtext"><h2>${esc(r.title)}</h2></div></div>
        <div class="rhyme-verses">${r.verses.map(v => `<p>${esc(v)}</p>`).join('')}</div>
        ${r.example ? sample({ en: r.example, sk: '' }) : ''}
        ${r.note ? `<p class="tip-foot">💡 ${esc(r.note)}</p>` : ''}
      </article>`;

    const ffHtml = f => `
      <article class="tip-card ff-card">
        <div class="tip-head"><span class="tip-emoji">${f.emoji || '🎭'}</span><div class="tip-headtext"><h2>${esc(f.title)}</h2>${f.sub ? `<p class="tip-sub">${esc(f.sub)}</p>` : ''}</div></div>
        <ul class="ff-list">
          ${f.rows.map(r => `<li>
            <div class="ff-en">${esc(r.en)}</div>
            <div class="ff-mean"><span class="ff-looks">ty myslíš: ${esc(r.looks)}</span><span class="ff-real">✓ ${esc(r.real)}</span></div>
            <div class="ff-ex">${esc(r.example)} <button class="speak-btn" data-speak="${esc(r.example)}" aria-label="Prečítať vetu">${ICON.speaker}</button></div>
          </li>`).join('')}
        </ul>
      </article>`;

    const factHtml = f => `
      <article class="tip-card fact-card">
        <div class="tip-head"><span class="tip-emoji">${f.emoji || '💡'}</span><div class="tip-headtext"><h2>${esc(f.title)}</h2></div></div>
        <p class="fact-text">${esc(f.text)}</p>
        ${f.word ? `<span class="fact-word">slovíčko: <b>${esc(f.word)}</b></span>` : ''}
      </article>`;

      const cats = [
      { k: 'duel', emoji: '⚔️', label: 'Duely', items: duels, render: duelHtml, desc: 'Dvojice, ktoré sa pletú najčastejšie – rozhodovacia otázka, dve karty vedľa seba a „Pozor na túto chybu“.' },
      { k: 'trick', emoji: '🧠', label: 'Fígle', items: tricks, render: trickHtml, desc: 'Mnemotechniky a fígle na zapamätanie pravidiel.' },
      { k: 'pron', emoji: '🎤', label: 'Výslovnosť', items: prons, render: trickHtml, desc: 'Ako vysloviť th, v/w, æ, dlhé samohlásky, prízvuk, schwa – s príkladmi a 🔊.' },
      { k: 'rhyme', emoji: '🎵', label: 'Riekanky', items: rhymes, render: rhymeHtml, desc: 'Krátke rýmovačky na odriekanie nahlas – s príkladom a vysvetlením.' },
      { k: 'falsefriends', emoji: '🎭', label: 'Falošní priatelia', items: ffs, render: ffHtml, desc: 'Slová, ktoré vyzerajú ako slovenčina, ale znamenajú niečo iné.' },
      { k: 'fact', emoji: '💡', label: 'Zaujímavosti', items: facts, render: factHtml, desc: 'Prečo sa anglické slová volajú tak, ako sa volajú – pôvod a príbehy.' },
      { k: 'bloopers', emoji: '🚨', label: 'Chyby', items: bloops, render: bloopHtml, desc: 'Typické slovenské chyby – ❌ nesprávne → ✅ správne a prečo.' }
    ].filter(c => c.items.length);
    cats.forEach(c => {
      if (c.k === 'falsefriends') c.count = ffs.reduce((n, f) => n + f.rows.length, 0);
      else if (c.k === 'bloopers') c.count = bloops.reduce((n, b) => n + b.rows.length, 0);
      else c.count = c.items.length;
    });
    let catIdx = cats.findIndex(c => c.k === catArg);
    if (catIdx < 0) catIdx = 0;
    const cat = cats[catIdx];
    const nextCat = cats[(catIdx + 1) % cats.length];

    app.innerHTML = `
      ${pageHead('Tipy a triky', 'Fígle a mnemotechniky na zapamätanie gramatiky – vyber si kategóriu.')}
      <nav class="tip-cats" aria-label="Kategórie tipov">
        ${cats.map(c => `<a class="tip-cat${c.k === cat.k ? ' is-active' : ''}" href="#/tipy/${c.k}"${c.k === cat.k ? ' aria-current="page"' : ''}>${c.emoji} ${esc(c.label)}<span class="tip-cat-n">${c.count}</span></a>`).join('')}
      </nav>
      <p class="tip-catdesc">${esc(cat.desc)}</p>
      ${cat.k === 'duel' ? `<div class="card tips-intro"><p>Najlepšie fungujú <b>rozhodovacie otázky</b>: namiesto memorovania pravidla si v hlave polož jednu otázku (napr. „Kedy padlo rozhodnutie?“) a čas sa rozhodne sám. Hore si prepni kategóriu – <b>fígle</b>, <b>riekanky</b>, <b>falošných priateľov</b>, <b>zaujímavosti</b> a <b>chyby</b>. Ku každej karte patria príklady – ťukni na 🔊 a prečítaj si vetu nahlas.</p></div>` : ''}
      <div class="tip-cat-list">${cat.items.map(cat.render).join('')}</div>
      <a class="tip-next" href="#/tipy/${nextCat.k}"><span>Ďalej: ${nextCat.emoji} ${esc(nextCat.label)}</span><span aria-hidden="true">→</span></a>
    `;
    window.scrollTo(0, 0);
  }

  // =========================================================
  //  GRAMATIKA
  // =========================================================
  function renderGrammar() {
    document.title = 'Gramatika – Engli';
    const sets = grammarForLevel();
    const done = sets.filter(s => P.gdone[s.id]).length;

    app.innerHTML = `
      ${pageHead('Gramatika', 'Krátke cvičenia s vysvetlením po každej odpovedi.')}
      <a class="tense-cta" href="#/casy">
        <span class="tense-cta-ico">🧭</span>
        <span class="tense-cta-body"><b>Kedy ktorý čas?</b><small>Prehľad časov, rozhodovačka zo situácií a rozprávanie nahlas</small></span>
        <span class="tile-arrow">→</span>
      </a>
      <a class="tips-cta" href="#/tipy">
        <span class="tips-cta-ico">🧠</span>
        <span class="tips-cta-body"><b>Tipy a triky na zapamätanie</b><small>Rozhodovacie otázky, mnemotechniky a chyby, ktoré prezrádzajú Slováka</small></span>
        <span class="tile-arrow">→</span>
      </a>
      ${sets.length ? `
      <section class="card progress-card">
        <div class="pc-row"><span>Hotové témy</span><b>${done} / ${sets.length}</b></div>
        <div class="bar"><span style="width:${Math.round(done / sets.length * 100)}%"></span></div>
      </section>` : ''}
      <div class="rows">
        ${sets.map(s => {
          const i = D.grammar.indexOf(s);
          const best = P.gdone[s.id];
          const total = s.questions.length;
          const bp = best ? Math.round(best.best / total * 100) : 0;
          return `
          <a class="row-card" href="#/gramatika/${i}">
            <span class="level-tile lv-${s.level}">${s.level}</span>
            <span class="row-main">
              <span class="row-title">${esc(s.title)}</span>
              <span class="row-desc">${total} otázok · ${best ? 'najlepšie ' + best.best + '/' + total : 'ešte nespravené'}</span>
              <span class="bar"><span style="width:${bp}%"></span></span>
            </span>
            <span class="row-arrow">›</span>
          </a>`;
        }).join('')}
      </div>
      ${sets.length ? '' : '<div class="card empty"><p>Pre túto úroveň nemáme cvičenia. Skús „Všetky úrovne“.</p></div>'}
    `;
  }

  function renderGrammarSet(idx) {
    const set = D.grammar[idx];
    if (!set) { app.innerHTML = '<div class="card empty"><h1>Téma sa nenašla</h1><p><a class="btn btn-primary" href="#/gramatika">Späť na gramatiku</a></p></div>'; return; }
    document.title = set.title + ' – Gramatika – Engli';
    const best = P.gdone[set.id];
    let wrong = 0;
    set.questions.forEach((q, qi) => { const gs = P.gstat[gk(set.id, qi)]; if (gs && gs.w > 0) wrong++; });

    app.innerHTML = `
      <div class="page-head">
        <a class="back-link" href="#/gramatika">← Všetky témy</a>
        <div class="ph-pills">${levelPill(set.level)}<span class="muted small">${set.questions.length} otázok</span></div>
        <h1>${esc(set.title)}</h1>
      </div>
      <div class="set-layout">
        <div class="set-main">
          <section class="card rule-card">
            <div class="overline">Pravidlo</div>
            <p>${esc(set.rule)}</p>
          </section>
          ${best ? `<p class="best-line">✓ Najlepší výsledok: <b>${best.best} / ${best.total}</b></p>` : ''}
        </div>
        <div class="cta-stack">
          <button class="btn btn-primary btn-lg btn-block" id="startGrammar">Spustiť cvičenie</button>
          ${wrong ? `<button class="btn btn-soft btn-block" id="startWrong">Precvičiť chyby z tejto témy (${wrong})</button>` : ''}
        </div>
      </div>
    `;
    const sg = $('#startGrammar');
    if (sg) sg.addEventListener('click', () => startSession('grammar', { setId: set.id }));
    const sw = $('#startWrong');
    if (sw) sw.addEventListener('click', () => startSession('wrong', { setId: set.id }));
  }

  // =========================================================
  //  FRÁZY
  // =========================================================
  function renderPhrases() {
    document.title = 'Frázy – Engli';
    const all = phrasesAll();
    const heardCount = all.filter(p => P.heard[pk(p)]).length;
    const sits = D.phraseSituations.map((s, i) => ({ s, i, phrases: phrasesForSit(s.name) })).filter(x => x.phrases.length);
    const lvlOrder = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const lvlSpan = ph => {
      const set = new Set(ph.map(p => p.level));
      const ls = lvlOrder.filter(l => set.has(l));
      return ls.length ? (ls.length === 1 ? ls[0] : ls[0] + '–' + ls[ls.length - 1]) : '';
    };

    app.innerHTML = `
      ${pageHead('Frázy', 'Užitočné vety do situácií – prečítaj si ich a vypočuj.')}
      <a class="listen-cta" href="#/pocuvanie">
        <span class="listen-cta-ico">🎧</span>
        <span class="listen-cta-body"><b>Počúvanie</b><small>Vypočuj si vetu a vyber preklad alebo napíš diktát</small></span>
        <span class="tile-arrow">→</span>
      </a>
      <section class="card progress-card">
        <div class="pc-row"><span>Vypočuté frázy</span><b>${heardCount} / ${all.length}</b></div>
        <div class="bar"><span style="width:${all.length ? Math.round(heardCount / all.length * 100) : 0}%"></span></div>
      </section>
      <div class="rows">
        ${sits.map(x => {
          const h = x.phrases.filter(p => P.heard[pk(p)]).length;
          return `
          <a class="row-card" href="#/frazy/${x.i}">
            <span class="row-emoji">${x.s.emoji}</span>
            <span class="row-main">
              <span class="row-title">${esc(x.s.name)}</span>
              <span class="row-desc">${esc(x.s.desc)}</span>
              <span class="row-meta">${x.phrases.length} fráz · ${lvlSpan(x.phrases)} · ${h} vypočuté</span>
            </span>
            <span class="row-arrow">›</span>
          </a>`;
        }).join('')}
      </div>
      ${sits.length ? '' : '<div class="card empty"><p>Pre túto úroveň zatiaľ nemáme frázy – frázy sú od úrovne A2 po C1 (a zopár C2). Prepni úroveň na „Všetky úrovne“.</p></div>'}
    `;
  }

  function renderPhraseSit(idx) {
    const sit = D.phraseSituations[idx];
    if (!sit) { app.innerHTML = '<div class="card empty"><h1>Situácia sa nenašla</h1><p><a class="btn btn-primary" href="#/frazy">Späť na frázy</a></p></div>'; return; }
    document.title = sit.name + ' – Frázy – Engli';
    const phrases = phrasesForSit(sit.name);

    app.innerHTML = `
      <div class="page-head">
        <a class="back-link" href="#/frazy">← Všetky situácie</a>
        <h1><span class="h-emoji">${sit.emoji}</span> ${esc(sit.name)}</h1>
        <p class="sub">${esc(sit.desc)}</p>
      </div>
      ${phrases.length ? `
      <div class="sit-tools">
        <button class="btn btn-soft" id="playAllBtn">${ICON.speaker} Prehrať celú sadu</button>
      </div>
      <div class="phrase-list">
        ${phrases.map(p => `
          <article class="card phrase-card">
            <div class="phrase-top"><span class="phrase-en">${esc(p.en)}</span>${levelPill(p.level)}</div>
            <div class="phrase-sk">${esc(p.sk)}</div>
            ${p.tip ? `<div class="phrase-tip">💡 ${esc(p.tip)}</div>` : ''}
            <div class="phrase-actions">
              <button class="btn btn-soft btn-sm" data-speak="${esc(p.en)}" data-heard="${esc(pk(p))}">${ICON.speaker} Prehrať</button>
              <button class="btn btn-soft btn-sm" data-speak="${esc(p.en)}" data-slow="1" data-heard="${esc(pk(p))}">🐢 Pomaly</button>
            </div>
          </article>`).join('')}
      </div>
      ` : '<div class="card empty"><p>Pre túto úroveň tu nie sú frázy.</p></div>'}
    `;

    const playAll = $('#playAllBtn');
    if (playAll) playAll.addEventListener('click', () => speakAll(phrases.map(p => p.en), playAll));
  }

  // =========================================================
  //  POČÚVANIE
  // =========================================================
  let listenMode = 'listen';
  function renderListen() {
    document.title = 'Počúvanie – Engli';
    const n = phrasesAll().length;
    app.innerHTML = `
      ${pageHead('Počúvanie', 'Vypočuj si anglickú vetu a over si, že jej rozumieš.')}
      <div class="listen-layout">
      <div class="seg" role="tablist" aria-label="Režim počúvania">
        <button class="seg-btn ${listenMode === 'listen' ? 'active' : ''}" data-mode="listen" role="tab">Výber významu</button>
        <button class="seg-btn ${listenMode === 'dict' ? 'active' : ''}" data-mode="dict" role="tab">Diktát</button>
      </div>
      <section class="card listen-card">
        <div class="listen-card-ico">${listenMode === 'listen' ? '🎧' : '⌨️'}</div>
        <h2>${listenMode === 'listen' ? 'Čo znamená veta?' : 'Napíš, čo počuješ'}</h2>
        <p class="muted">${listenMode === 'listen'
          ? 'Prehráme ti anglickú vetu. Vyber správny slovenský preklad zo štyroch možností.'
          : 'Prehráme ti anglickú vetu. Napíš ju čo najpresnejšie – bez ohľadu na veľké písmená a interpunkciu.'}</p>
        <p class="muted small">${n ? 'K dispozícii je ' + n + ' fráz pre zvolenú úroveň.' : 'Pre zvolenú úroveň nie sú frázy – prepni úroveň v hlavičke.'}</p>
        <button class="btn btn-primary btn-lg btn-block" id="listenStart" ${n ? '' : 'disabled'}>Spustiť · 10 fráz</button>
      </section>
      <p class="fineprint">Hlas číta tvoj prehliadač (funkcia „read aloud“). Ak nič nepočuješ, skontroluj hlasitosť alebo skús iný prehliadač.</p>
      </div>
    `;
    $$('.seg-btn', app).forEach(b => b.addEventListener('click', () => {
      listenMode = b.dataset.mode;
      renderListen();
    }));
    const st = $('#listenStart');
    if (st) st.addEventListener('click', () => startSession(listenMode === 'listen' ? 'listen' : 'dict'));
  }

  // =========================================================
  //  PREHĽAD
  // =========================================================
  function renderStats() {
    document.title = 'Prehľad – Engli';
    const vAll = vocabAll();
    const mastered = masteredCount(vAll);
    const gSets = grammarForLevel();
    const gDone = gSets.filter(s => P.gdone[s.id]).length;
    const phr = phrasesAll();
    const heard = phr.filter(p => P.heard[pk(p)]).length;
    const spAll = speakingAll();
    const spDone = spMastered(spAll);
    let c = 0, w = 0;
    Object.keys(P.gstat).forEach(k => { const g = P.gstat[k]; c += g.c || 0; w += g.w || 0; });
    const acc = (c + w) ? Math.round(c / (c + w) * 100) + ' %' : '—';
    let wrongTotal = 0;
    D.grammar.forEach(s => { if (!lvlOk(s.level)) return; s.questions.forEach((q, qi) => { const gs = P.gstat[gk(s.id, qi)]; if (gs && gs.w > 0) wrongTotal++; }); });
    (D.tenseQuestions || []).forEach(q => { if (!lvlOk(q.level)) return; const gs = P.gstat[tenseQKey(q)]; if (gs && gs.w > 0) wrongTotal++; });

    let days = [];
    for (let k = 13; k >= 0; k--) days.push(addDaysKey(TODAY(), -k));
    const vals = days.map(d => P.days[d] || 0);
    const maxV = Math.max(P.goal, ...vals, 10);
    const barsHtml = days.map((d, i) => {
      const v = vals[i];
      const h = v ? Math.max(8, Math.round(v / maxV * 100)) : 0;
      const dayNum = parseInt(d.slice(8), 10);
      const isToday = d === TODAY();
      return `<div class="chart-bar ${isToday ? 'today' : ''} ${v ? '' : 'zero'}" title="${d}: ${v} XP">
        <div class="chart-col"><span class="chart-fill" style="height:${h}%"></span></div>
        <span class="chart-lab">${dayNum}</span></div>`;
    }).join('');

    const st = streakCount();
    app.innerHTML = `
      ${pageHead('Prehľad', 'Tvoj pokrok a nastavenia – všetko sa ukladá len v tomto zariadení.')}

      <div class="stat-grid">
        <div class="card stat"><span class="stat-ico">🔥</span><b>${st}</b><span>${dayWord(st)} v sérii</span></div>
        <div class="card stat"><span class="stat-ico">💎</span><b>${P.xp || 0}</b><span>celkovo XP</span></div>
        <div class="card stat"><span class="stat-ico">🃏</span><b>${mastered}<small>/${vAll.length}</small></b><span>zvládnuté slovíčka</span></div>
        <div class="card stat"><span class="stat-ico">✓</span><b>${acc}</b><span>presnosť vo cvičeniach</span></div>
      </div>

      <section class="card chart-card">
        <div class="chart-head"><h2>Aktivita za 14 dní</h2><span class="muted small">cieľ ${P.goal} XP / deň</span></div>
        <div class="chart">${barsHtml}</div>
      </section>

      ${wrongTotal ? `<button class="btn btn-soft btn-block btn-lg" id="wrongBtn">Precvičiť chyby z cvičení (${wrongTotal})</button>` : ''}

      <div class="stats-cols">
      <section class="card">
        <h2 class="card-h">Pokrok podľa sekcií</h2>
        <div class="prog-line"><div class="pc-row"><span>Slovíčka</span><b>${mastered} / ${vAll.length}</b></div><div class="bar"><span style="width:${vAll.length ? Math.round(mastered / vAll.length * 100) : 0}%"></span></div></div>
        <div class="prog-line"><div class="pc-row"><span>Gramatika</span><b>${gDone} / ${gSets.length} tém</b></div><div class="bar"><span style="width:${gSets.length ? Math.round(gDone / gSets.length * 100) : 0}%"></span></div></div>
        <div class="prog-line"><div class="pc-row"><span>Frázy</span><b>${heard} / ${phr.length}</b></div><div class="bar"><span style="width:${phr.length ? Math.round(heard / phr.length * 100) : 0}%"></span></div></div>
        <div class="prog-line"><div class="pc-row"><span>Rozprávanie (časy)</span><b>${spDone} / ${spAll.length}</b></div><div class="bar"><span style="width:${spAll.length ? Math.round(spDone / spAll.length * 100) : 0}%"></span></div></div>
      </section>

      <section class="card settings">
        <h2 class="card-h">Nastavenia</h2>
        <div class="set-row">
          <span class="set-label">Denný cieľ</span>
          <div class="seg seg-sm" id="goalSeg">
            ${GOALS.map(g => `<button class="seg-btn ${P.goal === g ? 'active' : ''}" data-goal="${g}">${g} XP</button>`).join('')}
          </div>
        </div>
        <div class="set-row">
          <span class="set-label">Rýchlosť hlasu <small>${Number(P.rate).toFixed(2)}×</small></span>
          <div class="rate-row">
            <input type="range" id="rateRange" min="0.6" max="1.2" step="0.05" value="${P.rate}" aria-label="Rýchlosť hlasu">
            <button class="btn btn-soft btn-sm" id="rateTest">Vyskúšať</button>
          </div>
        </div>
        <button class="btn btn-danger-ghost btn-block" id="resetBtn">Vymazať všetok pokrok</button>
      </section>
      </div>

      <p class="fineprint">Engli · offline PWA · obsah: ${D.vocab.length} slovíčok, ${D.grammar.length} tém gramatiky, ${(D.tenses || []).length} časov, ${(D.tenseQuestions || []).length} otázok na časy, ${D.phrases.length} fráz</p>
    `;

    const wb = $('#wrongBtn');
    if (wb) wb.addEventListener('click', () => startSession('wrong'));

    $$('#goalSeg .seg-btn').forEach(b => b.addEventListener('click', () => {
      P.goal = parseInt(b.dataset.goal, 10);
      save();
      renderStats();
    }));

    const rr = $('#rateRange');
    if (rr) {
      rr.addEventListener('input', () => { P.rate = parseFloat(rr.value); save(); });
      rr.addEventListener('change', () => { save(); renderStats(); });
    }
    const rt = $('#rateTest');
    if (rt) rt.addEventListener('click', () => speak('Hello! This is how I sound. Ready for some English?', false));

    const rb = $('#resetBtn');
    if (rb) rb.addEventListener('click', () => {
      if (confirm('Naozaj vymazať všetok pokrok? Túto akciu sa nedá vrátiť.')) {
        P = defaults();
        save();
        toast('Pokrok bol vymazaný.');
        render();
      }
    });
  }

  // =========================================================
  //  SESSION ENGINE
  // =========================================================
  const KIND_LABEL = {
    cards: 'Kartičky', vquiz: 'Kvíz zo slovíčok', vtype: 'Písanie slovíčok',
    grammar: 'Gramatika', wrong: 'Precvičovanie chýb', listen: 'Počúvanie',
    dict: 'Diktát', mix: 'Denný mix', tensquiz: 'Rozhodovačka časov', speak: 'Rozprávanie'
  };

  function quizOptions(correctSk) {
    const others = D.vocab.filter(x => x.sk !== correctSk);
    const opts = shuffle([correctSk].concat(shuffle(others).slice(0, 3).map(x => x.sk)));
    return { opts: opts, ans: opts.indexOf(correctSk) };
  }

  function buildVocabQuizItems(words) {
    return shuffle(words).map(w => {
      const q = quizOptions(w.sk);
      return { t: 'vquiz', w: w, opts: q.opts, ans: q.ans };
    });
  }

  function buildItems(kind, arg) {
    arg = arg || {};
    if (kind === 'cards') {
      const all = vocabForTopic(arg.topic);
      const due = all.filter(dueWord);
      const words = due.length ? shuffle(due) : shuffle(all);
      return words.map(w => ({ t: 'card', w: w }));
    }
    if (kind === 'vquiz') {
      return buildVocabQuizItems(shuffle(vocabForTopic(arg.topic)).slice(0, 10));
    }
    if (kind === 'vtype') {
      return shuffle(vocabForTopic(arg.topic)).slice(0, 10).map(w => ({ t: 'vtype', w: w }));
    }
    if (kind === 'grammar') {
      const set = SET_BY_ID[arg.setId];
      if (!set) return [];
      return set.questions.map((q, qi) => ({ t: 'g', setId: set.id, qi: qi, q: q }));
    }
    if (kind === 'tensequiz') {
      let list = (D.tenseQuestions || []).filter(q => lvlOk(q.level));
      if (!list.length) list = D.tenseQuestions || [];
      if (arg.tense) list = list.filter(q => q.tense === arg.tense);
      return shuffle(list).map(q => ({ t: 'tq', q: q }));
    }
    if (kind === 'speak') {
      let all = speakingAll();
      if (!all.length) all = D.speakingDrills || [];
      const due = all.filter(spDue);
      const list = due.length ? shuffle(due) : shuffle(all);
      return list.slice(0, 10).map(d => ({ t: 'speak', d: d }));
    }
    if (kind === 'wrong') {
      const items = [];
      D.grammar.forEach(s => {
        if (!lvlOk(s.level)) return;
        if (arg.setId && s.id !== arg.setId) return;
        s.questions.forEach((q, qi) => {
          const gs = P.gstat[gk(s.id, qi)];
          if (gs && gs.w > 0) items.push({ t: 'g', setId: s.id, qi: qi, q: q });
        });
      });
      if (!arg.setId) {
        (D.tenseQuestions || []).forEach(q => {
          if (!lvlOk(q.level)) return;
          const gs = P.gstat[tenseQKey(q)];
          if (gs && gs.w > 0) items.push({ t: 'tq', q: q });
        });
      }
      return shuffle(items).slice(0, 12);
    }
    if (kind === 'listen') {
      return shuffle(phrasesAll()).slice(0, 10).map(p => {
        const others = D.phrases.filter(x => x.sk !== p.sk);
        const opts = shuffle([p.sk].concat(shuffle(others).slice(0, 3).map(x => x.sk)));
        return { t: 'lquiz', p: p, opts: opts, ans: opts.indexOf(p.sk) };
      });
    }
    if (kind === 'dict') {
      return shuffle(phrasesAll()).slice(0, 10).map(p => ({ t: 'ldict', p: p }));
    }
    if (kind === 'mix') {
      const items = [];
      const vAll = vocabAll();
      const pool = vAll.filter(dueWord);
      const chosen = shuffle(pool).slice(0, 4);
      shuffle(vAll).forEach(w => { if (chosen.length < 4 && chosen.indexOf(w) === -1) chosen.push(w); });
      items.push.apply(items, buildVocabQuizItems(chosen));
      const gWrong = [], gAll = [];
      D.grammar.forEach(s => {
        if (!lvlOk(s.level)) return;
        s.questions.forEach((q, qi) => {
          const it = { t: 'g', setId: s.id, qi: qi, q: q };
          gAll.push(it);
          const gs = P.gstat[gk(s.id, qi)];
          if (gs && gs.w > 0) gWrong.push(it);
        });
      });
      (D.tenseQuestions || []).forEach(q => {
        if (!lvlOk(q.level)) return;
        const it = { t: 'tq', q: q };
        gAll.push(it);
        const gs = P.gstat[tenseQKey(q)];
        if (gs && gs.w > 0) gWrong.push(it);
      });
      const gSel = shuffle(gWrong).slice(0, 3);
      shuffle(gAll).forEach(it => { if (gSel.length < 3 && gSel.indexOf(it) === -1) gSel.push(it); });
      items.push.apply(items, gSel);
      shuffle(phrasesAll()).slice(0, 3).forEach(p => {
        const others = D.phrases.filter(x => x.sk !== p.sk);
        const opts = shuffle([p.sk].concat(shuffle(others).slice(0, 3).map(x => x.sk)));
        items.push({ t: 'lquiz', p: p, opts: opts, ans: opts.indexOf(p.sk) });
      });
      return shuffle(items);
    }
    return [];
  }

  function startSession(kind, arg) {
    const items = buildItems(kind, arg || {});
    if (!items.length) { toast('Pre túto voľbu nie sú dostupné žiadne položky.'); return; }
    const origin = parseHash().name === 'session' ? lastOrigin : (location.hash || '#/');
    lastOrigin = origin;
    session = { kind: kind, arg: arg || {}, items: items, i: 0, correct: 0, total: 0, xp: 0, answered: false, done: false, origin: origin };
    stopSpeak();
    if (location.hash === '#/session') { render(); window.scrollTo(0, 0); }
    else location.hash = '#/session';
  }

  function leaveSession() {
    const back = session && session.origin ? session.origin : '#/';
    stopSpeak();
    session = null;
    if (location.hash === back) render(); else location.hash = back;
  }

  function renderSession() {
    updateChrome();
    if (!session) {
      app.innerHTML = '<div class="card empty"><h1>Cvičenie sa prerušilo</h1><p>Stav cvičenia sa neukladá – spusti ho prosím znova.</p><p><a class="btn btn-primary" href="#/">Domov</a></p></div>';
      return;
    }
    if (session.done) { renderSummary(); return; }
    const it = session.items[session.i];
    const n = session.items.length;
    const pct = Math.round(session.i / n * 100);
    app.innerHTML = `
      <div class="runner">
        <div class="runner-top">
          <button class="icon-btn" id="exitBtn" aria-label="Ukončiť cvičenie" title="Ukončiť">✕</button>
          <div class="runner-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${session.i}"><span style="width:${pct}%"></span></div>
          <div class="runner-count">${session.i + 1} / ${n}</div>
        </div>
        <div class="qarea" id="qarea"></div>
        <div class="fb-wrap" id="fb"></div>
      </div>`;
    $('#exitBtn').addEventListener('click', leaveSession);
    session.answered = false;
    renderItem(it);
  }

  function itemTypeLabel(it) {
    if (it.t === 'vquiz') return 'Slovíčka · kvíz';
    if (it.t === 'vtype') return 'Slovíčka · písanie';
    if (it.t === 'card') return 'Kartička';
    if (it.t === 'g') { const s = SET_BY_ID[it.setId]; return (s ? s.title : 'Gramatika') + ' · gramatika'; }
    if (it.t === 'tq') return 'Časy · rozhodovačka';
    if (it.t === 'speak') return 'Rozprávanie';
    if (it.t === 'lquiz') return 'Počúvanie';
    if (it.t === 'ldict') return 'Počúvanie · diktát';
    return '';
  }

  function renderItem(it) {
    const qarea = $('#qarea');
    const fb = $('#fb');
    fb.innerHTML = '';
    let head = '';
    if (it.t === 'vquiz' || it.t === 'vtype' || it.t === 'card') {
      head = `<div class="qhead"><span class="qtype">${esc(itemTypeLabel(it))}</span>${levelPill(it.w.level)}</div>`;
    } else if (it.t === 'g') {
      const s = SET_BY_ID[it.setId];
      head = `<div class="qhead"><span class="qtype">${esc(itemTypeLabel(it))}</span>${levelPill(s ? s.level : 'B1')}</div>`;
    } else if (it.t === 'tq') {
      head = `<div class="qhead"><span class="qtype">${esc(itemTypeLabel(it))}</span>${levelPill(it.q.level)}</div>`;
    } else if (it.t === 'speak') {
      head = `<div class="qhead"><span class="qtype">${esc(itemTypeLabel(it))}</span>${levelPill(it.d.level)}</div>`;
    } else {
      head = `<div class="qhead"><span class="qtype">${esc(itemTypeLabel(it))}</span>${levelPill(it.p.level)}</div>`;
    }

    if (it.t === 'card') { renderCardItem(it, qarea, head); return; }
    if (it.t === 'vquiz') { renderVQuizItem(it, qarea, head); return; }
    if (it.t === 'vtype') { renderVTypeItem(it, qarea, head); return; }
    if (it.t === 'g') {
      if (it.q.type === 'choice') renderGChoiceItem(it, qarea, head);
      else if (it.q.type === 'fill') renderGFillItem(it, qarea, head);
      else renderGOrderItem(it, qarea, head);
      return;
    }
    if (it.t === 'tq') { renderTQItem(it, qarea, head); return; }
    if (it.t === 'speak') { renderSpeakItem(it, qarea, head); return; }
    if (it.t === 'lquiz') { renderLQuizItem(it, qarea, head); return; }
    if (it.t === 'ldict') { renderLDictItem(it, qarea, head); return; }
  }

  // ---- spoločné vyhodnotenie ----
  function bump(correct, xp) {
    session.total++;
    if (correct) session.correct++;
    if (xp) { addXp(xp); session.xp += xp; }
  }

  function gRecord(key, correct) {
    const g = P.gstat[key] || { c: 0, w: 0 };
    if (correct) { g.c++; if (g.w > 0) g.w--; } else { g.w++; }
    P.gstat[key] = g;
    save();
  }

  function finishItem(correct, xp, fbHtml) {
    if (session.answered) return;
    session.answered = true;
    const cur = session.items[session.i];
    if (cur && cur.t === 'g') gRecord(gk(cur.setId, cur.qi), correct);
    else if (cur && cur.t === 'tq') gRecord(tenseQKey(cur.q), correct);
    bump(correct, correct ? xp : 0);
    updateChrome();
    const fb = $('#fb');
    const last = session.i + 1 >= session.items.length;
    fb.innerHTML = `
      <div class="fb ${correct ? 'good' : 'bad'}">
        <div class="fb-head">${correct ? '✓ Správne!' : '✗ Ešte nie'}</div>
        <div class="fb-body">${fbHtml}</div>
        <button class="btn btn-primary btn-block" id="nextBtn">${last ? 'Dokončiť' : 'Ďalej'}</button>
      </div>`;
    const nb = $('#nextBtn');
    nb.addEventListener('click', nextItem);
    try { nb.focus({ preventScroll: true }); } catch (e) { /* nič */ }
  }

  function nextItem() {
    if (!session || session.done) return;
    stopSpeak();
    session.i++;
    if (session.i >= session.items.length) { finishSession(); return; }
    renderSession();
    window.scrollTo(0, 0);
  }

  function finishSession() {
    session.done = true;
    if (session.kind === 'grammar' && session.arg && session.arg.setId) {
      const id = session.arg.setId;
      const prev = P.gdone[id] || { best: 0, total: session.items.length };
      P.gdone[id] = { best: Math.max(prev.best || 0, session.correct), total: session.total };
      save();
    }
    if (session.kind === 'wrong' && session.arg && session.arg.setId) { /* nič */ }
    renderSession();
    window.scrollTo(0, 0);
  }

  function markOptions(qarea, it, picked) {
    $$('.opt', qarea).forEach((o, j) => {
      o.disabled = true;
      if (j === it.ans) o.classList.add('correct');
      if (j === picked && picked !== it.ans) o.classList.add('wrong');
    });
  }

  function wireChoiceOptions(it, qarea, xp, fbFor) {
    $$('.opt', qarea).forEach(btn => {
      btn.addEventListener('click', () => {
        if (!session || session.answered) return;
        const i = parseInt(btn.dataset.i, 10);
        const correct = i === it.ans;
        markOptions(qarea, it, i);
        finishItem(correct, xp, fbFor(correct));
      });
    });
  }

  // ---- kartička ----
  function renderCardItem(it, qarea, head) {
    const w = it.w;
    qarea.innerHTML = `
      ${head}
      <div class="flashcard" id="fc" tabindex="0" role="button" aria-label="Otočiť kartičku: ${esc(w.en)}">
        <div class="fc-inner">
          <div class="fc-face fc-front">
            <span class="fc-pos">${esc(w.pos)}</span>
            <span class="fc-word">${esc(w.en)}</span>
            <button class="speak-btn fc-speak" data-speak="${esc(w.en)}" aria-label="Prečítať slovo">${ICON.speaker}</button>
            <span class="fc-hint">Ťukni pre význam</span>
          </div>
          <div class="fc-face fc-back">
            <span class="fc-word fc-sk">${esc(w.sk)}</span>
            <span class="fc-ex">${esc(w.ex)}</span>
          </div>
        </div>
      </div>
      <div class="card-actions">
        <button class="btn btn-ghost btn-lg" id="dontKnow">Neviem</button>
        <button class="btn btn-primary btn-lg" id="know">Viem</button>
      </div>
      <p class="hint-line">Kartičku otočíš ťuknutím alebo medzerníkom.</p>
    `;
    const fc = $('#fc', qarea);
    const flip = () => { fc.classList.toggle('flipped'); };
    fc.addEventListener('click', flip);
    fc.addEventListener('keydown', e => {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); flip(); }
    });
    const sb = $('.fc-speak', qarea);
    if (sb) sb.addEventListener('click', e => { e.stopPropagation(); speak(w.en, false); });

    function finishCard(ok) {
      if (!session || session.answered) return;
      session.answered = true;
      bump(ok, ok ? 5 : 1);
      srsHit(w, ok);
      if (!ok && session.items.length < 40) session.items.push({ t: 'card', w: w });
      nextItem();
    }
    $('#know', qarea).addEventListener('click', () => finishCard(true));
    $('#dontKnow', qarea).addEventListener('click', () => finishCard(false));
  }

  // ---- slovíčka: kvíz ----
  function renderVQuizItem(it, qarea, head) {
    const w = it.w;
    qarea.innerHTML = `
      ${head}
      <div class="qprompt">
        <p class="qlead">Čo znamená slovo</p>
        <div class="qword">${esc(w.en)} <button class="speak-btn" data-speak="${esc(w.en)}" aria-label="Prečítať slovo">${ICON.speaker}</button></div>
      </div>
      <div class="opts" role="group" aria-label="Možnosti">
        ${it.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="opt-key">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}
      </div>`;
    wireChoiceOptions(it, qarea, 10, correct => {
      const ex = `<p class="fb-ex">„${esc(w.ex)}“</p>`;
      if (correct) return `<p><b>${esc(w.en)}</b> – ${esc(w.sk)}</p>${ex}`;
      return `<p>Správne: <b>${esc(w.sk)}</b> (${esc(w.en)})</p>${ex}`;
    });
  }

  // ---- slovíčka: písanie ----
  function renderVTypeItem(it, qarea, head) {
    const w = it.w;
    qarea.innerHTML = `
      ${head}
      <div class="qprompt">
        <p class="qlead">Napíš po anglicky</p>
        <div class="qword qword-sk">${esc(w.sk)}</div>
      </div>
      <form class="fill-form" id="fForm" autocomplete="off" novalidate>
        <input class="text-input" id="aIn" type="text" placeholder="napíš anglicky…" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Anglický preklad">
        <button class="btn btn-primary btn-block" type="submit">Skontrolovať</button>
      </form>`;
    const form = $('#fForm', qarea);
    const input = $('#aIn', qarea);
    try { input.focus({ preventScroll: true }); } catch (e) { /* nič */ }
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!session || session.answered) return;
      const val = input.value.trim();
      if (!val) { input.classList.add('shake'); setTimeout(() => input.classList.remove('shake'), 400); return; }
      const correct = normAns(val) === normAns(w.en);
      srsHit(w, correct);
      input.disabled = true;
      const ex = `<p class="fb-ex">„${esc(w.ex)}“</p>`;
      const body = correct
        ? `<p><b>${esc(w.en)}</b> – ${esc(w.sk)}</p>${ex}`
        : `<p>Správne: <b>${esc(w.en)}</b> (${esc(w.sk)})</p>${ex}`;
      finishItem(correct, 10, body);
    });
  }

  // ---- gramatika: výber ----
  function renderGChoiceItem(it, qarea, head) {
    const q = it.q;
    qarea.innerHTML = `
      ${head}
      <div class="qprompt">
        <div class="qsentence">${esc(q.q).replace('___', '<span class="blank">___</span>')}</div>
      </div>
      <div class="opts" role="group" aria-label="Možnosti">
        ${q.options.map((o, i) => `<button class="opt" data-i="${i}"><span class="opt-key">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}
      </div>`;
    const item = { ans: q.answer };
    wireChoiceOptions(item, qarea, 10, correct => fbGrammarBody(q, correct, q.options[q.answer].replace('___', '')));
  }

  function fbGrammarBody(q, correct, answerText) {
    const ans = correct ? '' : `<p class="fb-answer">Správne: <b>${esc(answerText)}</b></p>`;
    return `${ans}<p class="fb-why">${esc(q.why)}</p>`;
  }

  // ---- gramatika: doplňovanie ----
  function renderGFillItem(it, qarea, head) {
    const q = it.q;
    const parts = esc(q.q).split('___');
    qarea.innerHTML = `
      ${head}
      <div class="qprompt">
        <div class="qsentence">${parts[0]}<span class="blank">___</span>${parts[1] || ''}</div>
      </div>
      <form class="fill-form" id="fForm" autocomplete="off" novalidate>
        <label class="fill-hint" for="aIn">Doplň: <b>${esc(q.hint)}</b></label>
        <input class="text-input" id="aIn" type="text" placeholder="napíš chýbajúce slovo…" autocapitalize="off" autocorrect="off" spellcheck="false">
        <button class="btn btn-primary btn-block" type="submit">Skontrolovať</button>
      </form>`;
    const form = $('#fForm', qarea);
    const input = $('#aIn', qarea);
    try { input.focus({ preventScroll: true }); } catch (e) { /* nič */ }
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!session || session.answered) return;
      const val = input.value.trim();
      if (!val) { input.classList.add('shake'); setTimeout(() => input.classList.remove('shake'), 400); return; }
      const nv = normAns(val);
      const correct = q.accept.some(a => normAns(a) === nv);
      input.disabled = true;
      input.classList.add(correct ? 'ok' : 'bad');
      finishItem(correct, 10, fbGrammarBody(q, correct, q.accept[0]));
    });
  }

  // ---- gramatika: skladanie vety ----
  function renderGOrderItem(it, qarea, head) {
    const q = it.q;
    const words = q.answer.split(' ');
    let pool = shuffle(words);
    for (let t = 0; t < 6 && pool.join(' ') === q.answer; t++) pool = shuffle(words);
    let chosen = [];

    qarea.innerHTML = `
      ${head}
      <div class="qprompt">
        <p class="qlead">Poskladaj vetu po anglicky</p>
        <div class="qword qword-sk">${esc(q.sk)}</div>
      </div>
      <div class="order-answer" id="oAns" aria-label="Tvoja veta"></div>
      <div class="order-pool" id="oPool" aria-label="Slová na skladanie"></div>
      <button class="btn btn-primary btn-block" id="checkOrder" disabled>Skontrolovať</button>`;

    const ansEl = $('#oAns', qarea);
    const poolEl = $('#oPool', qarea);
    const checkBtn = $('#checkOrder', qarea);

    function paint() {
      ansEl.innerHTML = chosen.length
        ? chosen.map((idx, pos) => `<button class="tok tok-chosen" data-pos="${pos}">${esc(pool[idx])}</button>`).join('')
        : '<span class="order-ph">Ťukni na slová nižšie v správnom poradí…</span>';
      poolEl.innerHTML = pool.map((w, i) => `<button class="tok" data-pool="${i}" ${chosen.indexOf(i) !== -1 ? 'disabled' : ''}>${esc(w)}</button>`).join('');
      checkBtn.disabled = chosen.length !== pool.length;
    }
    poolEl.addEventListener('click', e => {
      const b = e.target.closest('[data-pool]');
      if (!b || b.disabled || (session && session.answered)) return;
      chosen.push(parseInt(b.dataset.pool, 10));
      paint();
    });
    ansEl.addEventListener('click', e => {
      const b = e.target.closest('[data-pos]');
      if (!b || (session && session.answered)) return;
      chosen.splice(parseInt(b.dataset.pos, 10), 1);
      paint();
    });
    checkBtn.addEventListener('click', () => {
      if (!session || session.answered || chosen.length !== pool.length) return;
      const sentence = chosen.map(i => pool[i]).join(' ');
      const correct = normAns(sentence) === normAns(q.answer);
      chosen = [];
      paint();
      finishItem(correct, 10, fbGrammarBody(q, correct, q.answer));
    });
    paint();
  }

  // ---- počúvanie: výber významu ----
  function renderLQuizItem(it, qarea, head) {
    const p = it.p;
    qarea.innerHTML = `
      ${head}
      <div class="qprompt listen-prompt">
        <button class="listen-big" id="playBtn" aria-label="Prehrať vetu">${ICON.speaker}</button>
        <p class="qlead">Vypočuj si vetu a vyber, čo znamená</p>
        <div class="listen-actions">
          <button class="btn btn-soft btn-sm" id="slowBtn">🐢 Pomaly</button>
          <button class="btn btn-soft btn-sm" id="againBtn">↻ Prehrať</button>
        </div>
      </div>
      <div class="opts" role="group" aria-label="Možnosti">
        ${it.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="opt-key">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}
      </div>`;
    $('#playBtn', qarea).addEventListener('click', () => speak(p.en, false));
    $('#againBtn', qarea).addEventListener('click', () => speak(p.en, false));
    $('#slowBtn', qarea).addEventListener('click', () => speak(p.en, true));
    wireChoiceOptions(it, qarea, 10, correct => {
      P.heard[pk(p)] = (P.heard[pk(p)] || 0) + 1;
      save();
      const tip = p.tip ? `<p class="fb-tip">💡 ${esc(p.tip)}</p>` : '';
      if (correct) return `<p><b>${esc(p.en)}</b> – ${esc(p.sk)}</p>${tip}`;
      return `<p><b>${esc(p.en)}</b></p><p>Správne: <b>${esc(p.sk)}</b></p>${tip}`;
    });
    setTimeout(() => {
      if (session && !session.done && !session.answered && session.items[session.i] === it) speak(p.en, false);
    }, 350);
  }

  // ---- počúvanie: diktát ----
  function renderLDictItem(it, qarea, head) {
    const p = it.p;
    qarea.innerHTML = `
      ${head}
      <div class="qprompt listen-prompt">
        <button class="listen-big" id="playBtn" aria-label="Prehrať vetu">${ICON.speaker}</button>
        <p class="qlead">Vypočuj si vetu a napíš, čo počuješ</p>
        <div class="listen-actions">
          <button class="btn btn-soft btn-sm" id="slowBtn">🐢 Pomaly</button>
          <button class="btn btn-soft btn-sm" id="againBtn">↻ Prehrať</button>
        </div>
      </div>
      <form class="fill-form" id="fForm" autocomplete="off" novalidate>
        <input class="text-input" id="aIn" type="text" placeholder="napíš, čo počuješ…" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Diktát">
        <button class="btn btn-primary btn-block" type="submit">Skontrolovať</button>
      </form>`;
    $('#playBtn', qarea).addEventListener('click', () => speak(p.en, false));
    $('#againBtn', qarea).addEventListener('click', () => speak(p.en, false));
    $('#slowBtn', qarea).addEventListener('click', () => speak(p.en, true));
    const form = $('#fForm', qarea);
    const input = $('#aIn', qarea);
    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!session || session.answered) return;
      const val = input.value.trim();
      if (!val) { input.classList.add('shake'); setTimeout(() => input.classList.remove('shake'), 400); return; }
      const correct = normAns(val) === normAns(p.en);
      P.heard[pk(p)] = (P.heard[pk(p)] || 0) + 1;
      save();
      input.disabled = true;
      input.classList.add(correct ? 'ok' : 'bad');
      const tip = p.tip ? `<p class="fb-tip">💡 ${esc(p.tip)}</p>` : '';
      const body = `<p><b>${esc(p.en)}</b></p><p class="fb-ex">${esc(p.sk)}</p>${tip}`;
      finishItem(correct, 15, body);
    });
    setTimeout(() => {
      if (session && !session.done && !session.answered && session.items[session.i] === it) {
        speak(p.en, false);
        try { input.focus({ preventScroll: true }); } catch (e) { /* nič */ }
      }
    }, 350);
  }

  // ---- časy: rozhodovačka (form / situation) ----
  function renderTQItem(it, qarea, head) {
    const q = it.q;
    if (q.type === 'situation') {
      qarea.innerHTML = `
        ${head}
        <div class="qprompt">
          <p class="qlead">Ktorá veta najlepšie sedí k situácii?</p>
          <div class="qword qword-long qword-sk">${esc(q.sk)}</div>
        </div>
        <div class="opts" role="group" aria-label="Možnosti">
          ${q.options.map((o, i) => `<button class="opt" data-i="${i}"><span class="opt-key">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}
        </div>`;
    } else {
      qarea.innerHTML = `
        ${head}
        <div class="qprompt">
          <p class="qlead">Ktorý čas patrí do vety?</p>
          <div class="qsentence">${esc(q.q).replace('___', '<span class="blank">___</span>')}</div>
        </div>
        <div class="opts" role="group" aria-label="Možnosti">
          ${q.options.map((o, i) => `<button class="opt" data-i="${i}"><span class="opt-key">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}
        </div>`;
    }
    const item = { ans: q.answer };
    wireChoiceOptions(item, qarea, 10, correct => fbGrammarBody(q, correct, q.options[q.answer]));
  }

  // ---- časy: rozprávanie nahlas ----
  function renderSpeakItem(it, qarea, head) {
    const d = it.d;
    const tLabel = tenseLabel(d.tense);
    qarea.innerHTML = `
      ${head}
      <div class="qprompt">
        <p class="qlead">Povedz nahlas po anglicky${tLabel ? ' · ' + esc(tLabel) : ''}</p>
        <div class="qword qword-long qword-sk">${esc(d.sk)}</div>
      </div>
      <div id="spAnswer" class="speak-answer hidden"></div>
      <button class="btn btn-primary btn-block btn-lg" id="revealBtn">Zobraziť vzorovú odpoveď</button>
      <p class="hint-line">Najprv to povedz nahlas, až potom si over odpoveď.</p>`;
    const ans = $('#spAnswer', qarea);
    const reveal = $('#revealBtn', qarea);
    reveal.addEventListener('click', () => {
      if (!session || session.answered) return;
      ans.classList.remove('hidden');
      ans.innerHTML = `
        <div class="speak-model">
          <div class="speak-en">${esc(d.model)} <button class="speak-btn" data-speak="${esc(d.model)}" aria-label="Prečítať vzorovú odpoveď">${ICON.speaker}</button></div>
          ${d.tip ? `<p class="fb-tip">💡 ${esc(d.tip)}</p>` : ''}
        </div>
        <div class="card-actions">
          <button class="btn btn-ghost btn-lg" id="spNo">Ešte nie</button>
          <button class="btn btn-primary btn-lg" id="spYes">✓ Vedel/a som</button>
        </div>`;
      reveal.style.display = 'none';
      speak(d.model, false);
      const finish = ok => {
        if (!session || session.answered) return;
        session.answered = true;
        bump(ok, ok ? 10 : 2);
        spHit(d, ok);
        updateChrome();
        if (!ok && session.items.length < 40) session.items.push({ t: 'speak', d: d });
        nextItem();
      };
      $('#spYes', ans).addEventListener('click', () => finish(true));
      $('#spNo', ans).addEventListener('click', () => finish(false));
    });
  }

  // =========================================================
  //  SÚHRN SESSION
  // =========================================================
  function renderSummary() {
    const pct = session.total ? Math.round(session.correct / session.total * 100) : 0;
    const emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '👍' : '💪';
    const label = KIND_LABEL[session.kind] || 'Cvičenie';
    const unit = session.kind === 'speak'
      ? (session.total === 1 ? 'veta' : session.total <= 4 ? 'vety' : 'viet')
      : (session.total === 1 ? 'otázka' : session.total <= 4 ? 'otázky' : 'otázok');
    const goalDone = todayXp() >= P.goal;
    const headline = pct >= 90 ? 'Perfektné!' : pct >= 70 ? 'Výborne!' : pct >= 50 ? 'Dobrá práca!' : 'Nevadí, ideš ďalej!';

    app.innerHTML = `
      <div class="summary card">
        <div class="sum-emoji">${emoji}</div>
        <h1>${headline}</h1>
        <p class="muted">${esc(label)} · ${session.total} ${unit}</p>
        <div class="sum-stats">
          <div><b>${session.correct}/${session.total}</b><span>správne</span></div>
          <div><b>${pct} %</b><span>úspešnosť</span></div>
          <div><b>+${session.xp}</b><span>XP</span></div>
        </div>
        ${goalDone ? '<p class="goal-note">🎯 Dnešný cieľ je splnený!</p>' : '<p class="goal-note muted">Do dnešného cieľa chýba ' + Math.max(0, P.goal - todayXp()) + ' XP</p>'}
        <div class="sum-actions">
          <button class="btn btn-primary btn-block btn-lg" id="againBtn">Skúsiť znova</button>
          <button class="btn btn-ghost btn-block" id="homeBtn">Domov</button>
        </div>
      </div>`;

    $('#againBtn').addEventListener('click', () => {
      const kind = session.kind, arg = session.arg;
      startSession(kind, arg);
    });
    $('#homeBtn').addEventListener('click', () => { session = null; location.hash = '#/'; });
  }

  // =========================================================
  //  GLOBÁLNE UDALOSTI
  // =========================================================
  if (levelSel) {
    levelSel.addEventListener('change', () => {
      P.level = levelSel.value;
      save();
      if (parseHash().name === 'session') { toast('Úroveň zmenená – prejaví sa v ďalšom cvičení.'); updateChrome(); }
      else render();
    });
  }

  // hlasné čítanie kdekoľvek v appke
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-speak]');
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    speak(b.dataset.speak, b.dataset.slow === '1');
    if (b.dataset.heard) {
      const key = b.dataset.heard;
      P.heard[key] = (P.heard[key] || 0) + 1;
      save();
    }
  });

  // klávesnica v cvičení
  document.addEventListener('keydown', e => {
    if (!session || session.done || parseHash().name !== 'session') return;
    const tag = (e.target && e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea';
    if (e.key === 'Enter') {
      const next = document.getElementById('nextBtn');
      if (next) { e.preventDefault(); next.click(); return; }
      if (typing) {
        const form = e.target.closest('form');
        if (form) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true })); }
        return;
      }
      const check = document.getElementById('checkOrder');
      if (check && !check.disabled) { e.preventDefault(); check.click(); }
      return;
    }
    if (typing) return;
    if (e.key === ' ') {
      const fc = document.getElementById('fc');
      if (fc) { e.preventDefault(); fc.classList.toggle('flipped'); }
      return;
    }
    if (/^[1-4]$/.test(e.key)) {
      const opt = document.querySelector('.opt[data-i="' + (parseInt(e.key, 10) - 1) + '"]');
      if (opt && !opt.disabled) opt.click();
      return;
    }
    if (e.key === 'Escape') leaveSession();
  });

  // =========================================================
  //  ŠTART
  // =========================================================
  window.addEventListener('hashchange', render);
  if (!location.hash) location.hash = '#/';
  render();

  // Service worker (PWA offline)
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => { /* offline len po prvom načítaní */ });
    });
  }
})();
