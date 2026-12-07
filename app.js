{
const U = window.UNITS;
const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const norm = t => String(t).toLowerCase().replace(/[’']/g, '').replace(/[.,!?¿¡"“”;:()]/g, ' ').replace(/\s+/g, ' ').trim();
const today = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const yesterday = () => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const GOAL = 30;
const LESSONS = [
  {k:'vocab', ic:'📖', t:'Vocabulario', d:'Palabras nuevas'},
  {k:'phrases', ic:'💬', t:'Frases útiles', d:'Para hablar de verdad'},
  {k:'grammar', ic:'🧩', t:'Gramática', d:'Cómo se arma el inglés'},
  {k:'story', ic:'📚', t:'Historia', d:'Lee y escucha'},
  {k:'exam', ic:'🏁', t:'Examen', d:'Aprueba con 10 de 12 para seguir'}
];

/* ---------- estado guardado ---------- */
const KEY = 'english-quest-v1';
const fresh = () => ({name:'', xp:0, streak:0, last:'', days:{}, done:{}, mist:{}, rate:.85, unlockAll:false, perfect:0, reviews:0, installX:false});
let S = fresh();
try { S = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const doneOf = id => S.done[id] || [];
const unitOpen = i => S.unlockAll || i === 0 || doneOf(U[i - 1].id).includes('exam');
const allDone = () => U.every(u => doneOf(u.id).includes('exam'));
const LV = {1:{name:'Nivel 1 · Básico (A1–A2)', cert:'12 unidades de inglés básico (A1–A2): vocabulario, gramática, lectura, comprensión auditiva y pronunciación.'},
            2:{name:'Nivel 2 · Intermedio (B1)', cert:'8 unidades de inglés intermedio (B1): presente perfecto, pasado continuo, modales, condicionales, used to, oraciones con who / which y phrasal verbs.'}};
const lvlOf = u => u.lvl || 1;
const levelUnits = n => U.filter(u => lvlOf(u) === n);
const levelDone = n => levelUnits(n).every(u => doneOf(u.id).includes('exam'));
const isLastOfLevel = u => { const l = levelUnits(lvlOf(u)); return l[l.length - 1] === u; };
const addXp = n => {
  const t = today();
  if (S.last !== t) { S.streak = S.last === yesterday() ? S.streak + 1 : 1; S.last = t; }
  S.xp += n; S.days[t] = (S.days[t] || 0) + n; save();
};
const markMist = (key, wrong) => { if (!key) return; S.mist[key] = Math.max(0, (S.mist[key] || 0) + (wrong ? 2 : -1)); };

/* ---------- voz y sonido ---------- */
const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let voice = null;
const pickVoice = () => { try { const v = speechSynthesis.getVoices(); voice = v.find(x => /en[-_]US/i.test(x.lang) && /samantha|google|female|aria|jenny/i.test(x.name)) || v.find(x => /en[-_]US/i.test(x.lang)) || v.find(x => /^en/i.test(x.lang)) || null; } catch (e) {} };
try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {}
let voiceOk = false, voiceWarned = false, lastU = null;
const voiceProblem = why => {
  if (voiceOk) return;
  const msg = why === 'none' ? 'Este navegador no tiene voz.' : isIOS ? 'No se oye la voz: quita el modo silencio del iPhone y sube el volumen.' : 'No se oye la voz: instala la voz en inglés del teléfono (ver Ajustes ⚙️).';
  const vi = document.getElementById('voiceInfo'); if (vi) vi.textContent = '⚠️ ' + msg;
  if (!voiceWarned) { voiceWarned = true; toast(msg); }
};
const speak = (t, slow) => {
  const ss = window.speechSynthesis;
  if (!ss || !window.SpeechSynthesisUtterance) { voiceProblem('none'); return; }
  if (!voice) pickVoice();
  const go = () => {
    try {
      const u = new SpeechSynthesisUtterance(t);
      u.lang = 'en-US'; u.rate = slow ? .55 : S.rate; u.volume = 1; u.pitch = 1;
      if (voice) u.voice = voice;
      let started = false;
      u.onstart = () => { started = true; voiceOk = true; };
      u.onend = () => { voiceOk = true; };
      u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') voiceProblem(e.error); };
      lastU = u; /* evita que Chrome la borre antes de hablar */
      try { ss.resume(); } catch (e) {}
      ss.speak(u);
      setTimeout(() => { if (!started && !voiceOk && ss.pending !== true && !ss.speaking) voiceProblem('silent'); }, 3000);
    } catch (e) { voiceProblem('none'); }
  };
  if (ss.speaking || ss.pending) { try { ss.cancel(); } catch (e) {} setTimeout(go, 120); } else go();
};
let ac = null;
const tone = notes => { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); let t = ac.currentTime; notes.forEach(([f, d]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.15, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d); t += d * .8; }); } catch (e) {} };
const sndOk = () => tone([[523, .1], [659, .1], [784, .18]]);
const sndNo = () => tone([[240, .16], [190, .2]]);
const sndWin = () => tone([[523, .12], [659, .12], [784, .12], [1046, .3]]);
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let micBroken = false;

const toast = m => { const t = $('#toast'); t.textContent = m; t.style.opacity = 1; clearTimeout(t._h); t._h = setTimeout(() => t.style.opacity = 0, 1800); };

/* ---------- navegación ---------- */
const VIEWS = ['vHome', 'vUnit', 'vRun', 'vDone', 'vSet'];
const show = v => { VIEWS.forEach(id => $('#' + id).hidden = id !== v); $('#foot').hidden = v !== 'vRun'; window.scrollTo(0, 0); };
let curUnit = 0;

/* ---------- inicio ---------- */
const BADGES = [
  ['🌱', 'Primera lección', () => Object.values(S.done).some(a => a.length)],
  ['🔥', '3 días seguidos', () => S.streak >= 3],
  ['☄️', '7 días seguidos', () => S.streak >= 7],
  ['🥉', '3 unidades', () => U.filter(u => doneOf(u.id).includes('exam')).length >= 3],
  ['🥈', '6 unidades', () => U.filter(u => doneOf(u.id).includes('exam')).length >= 6],
  ['🥇', 'Nivel 1 completo', () => levelDone(1)],
  ['🏆', 'Nivel 2 completo', () => levelDone(2)],
  ['💯', 'Examen perfecto', () => S.perfect > 0],
  ['⚡', '500 puntos', () => S.xp >= 500],
  ['🔁', '10 repasos', () => S.reviews >= 10]
];
const home = () => {
  const t = today(), todayXp = S.days[t] || 0;
  const live = S.last === t || S.last === yesterday() ? S.streak : 0;
  $('#hStreak').textContent = live; $('#hXp').textContent = S.xp;
  $('#greet').textContent = S.name ? `¡Hola, ${S.name}!` : '¡Hola!';
  $('#subGreet').textContent = live > 1 ? `Llevas ${live} días seguidos. ¡No rompas la racha!` : 'Haz una lección al día y verás cómo avanzas.';
  $('#goal').style.setProperty('--p', Math.min(100, todayXp / GOAL * 100) + '%');
  $('#goalTxt').textContent = `${Math.min(todayXp, GOAL)}/${GOAL}`;
  const curIdx = U.findIndex((u, i) => unitOpen(i) && !doneOf(u.id).includes('exam'));
  $('#path').innerHTML = U.map((u, i) => {
    const head = i === 0 || lvlOf(U[i - 1]) !== lvlOf(u) ? `<div style="position:relative;z-index:1;margin:${i ? '26px' : '0'} 0 14px;padding:10px 16px;border-radius:14px;background:${lvlOf(u) === 1 ? 'var(--vio)' : 'var(--coral)'};color:#fff;font-weight:900;font-size:17px">${esc(LV[lvlOf(u)].name)}</div>` : '';
    const d = doneOf(u.id).length, open = unitOpen(i), ok = doneOf(u.id).includes('exam');
    const cls = ok ? 'ok' : !open ? 'lock' : i === curIdx ? 'cur' : '';
    return head + `<button class="unit ${cls}" data-u="${i}" ${open ? '' : 'aria-disabled="true"'}>
      <span class="bub">${u.ic}${ok ? '<span class="stamp">✅</span>' : ''}</span>
      <span><span class="nm">${i + 1}. ${esc(u.t)}</span><span class="es">${esc(u.es)}</span><span class="pb"><i style="width:${d / 5 * 100}%"></i></span></span>
      <span class="tag">${ok ? 'Aprobada' : open ? `${d}/5` : '🔒'}</span></button>`;
  }).join('');
  $('#badges').innerHTML = BADGES.map(([b, n, f]) => `<div class="card badge ${f() ? '' : 'off'}"><span class="b">${b}</span>${esc(n)}</div>`).join('');
  const topLvl = levelDone(2) ? 2 : levelDone(1) ? 1 : 0;
  $('#doneBox').hidden = !topLvl;
  if (topLvl) $('#doneBox div').innerHTML = topLvl === 2 ? '<b>¡Nivel 2 completado!</b>Mira tu certificado y sigue con el Modo desafío.' : `<b>¡Nivel 1 completado!</b>${levelDone(2) ? '' : 'Ya se abrió el Nivel 2. Mira tu certificado.'}`;
  $('#certBtn').dataset.lv = topLvl || 1;
  $('#contBtn').textContent = allDone() ? '🔥 Modo desafío' : '▶ Continuar';
  installUI();
  show('vHome');
};
const openUnit = i => {
  if (!unitOpen(i)) { toast('Aprueba el examen anterior para abrirla 🔒'); return; }
  curUnit = i; const u = U[i], d = doneOf(u.id);
  $('#uIc').textContent = u.ic; $('#uName').textContent = `${i + 1}. ${u.t}`; $('#uEs').textContent = u.es;
  const four = LESSONS.slice(0, 4).every(l => d.includes(l.k));
  $('#lessons').innerHTML = LESSONS.map(l => {
    const skip = l.k === 'exam' && !four && !d.includes('exam');
    return `<button class="card les" data-l="${l.k}"><span class="i">${skip ? '⚡' : l.ic}</span><span><b>${skip ? 'Saltar con el examen' : l.t}</b><span>${skip ? '¿Ya lo sabes? Saca 10 de 12 y pasa a la siguiente unidad' : l.d}</span></span><span class="st">${d.includes(l.k) ? '✅' : '›'}</span></button>`;
  }).join('');
  show('vUnit');
};

/* ---------- generadores de ejercicios ---------- */
const wordPool = u => u.words.map((w, i) => ({en:w[0], es:w[1], e:w[2], key:`w:${u.id}:${i}`, u}));
const phrasePool = u => u.phrases.map((p, i) => ({en:p[0], es:p[1], key:`p:${u.id}:${i}`, u}));
const distract = (w, pool, field, n = 3) => pick(pool.filter(x => x[field] !== w[field] && x.es !== w.es && x.en !== w.en), n).map(x => x[field]);
const wordQ = (w, kind) => {
  const pool = wordPool(w.u);
  if (kind === 'listen') return {type:'choice', say:w.en, prompt:'Escucha y elige la palabra', opts:shuffle([w.en, ...distract(w, pool, 'en')]), ans:w.en, key:w.key, out:w.en};
  if (kind === 'es2en') return {type:'choice', big:w.e, prompt:`¿Cómo se dice <b>“${esc(w.es)}”</b> en inglés?`, opts:shuffle([w.en, ...distract(w, pool, 'en')]), ans:w.en, key:w.key, after:w.en, out:w.en};
  if (kind === 'en2es') return {type:'choice', say:w.en, prompt:`¿Qué significa <b>“${esc(w.en)}”</b>?`, opts:shuffle([w.es, ...distract(w, pool, 'es')]), ans:w.es, key:w.key, out:w.en};
  return {type:'write', big:w.e, say:w.en, prompt:`Escribe en inglés: <b>“${esc(w.es)}”</b>`, ans:w.en, key:w.key, out:w.en};
};
const phraseQ = (p, kind) => {
  const pool = phrasePool(p.u);
  if (kind === 'en2es') return {type:'choice', say:p.en, prompt:`¿Qué significa?<br><span style="color:var(--vio)">${esc(p.en)}</span>`, opts:shuffle([p.es, ...distract(p, pool, 'es', 2)]), ans:p.es, key:p.key, out:p.en};
  if (kind === 'listen') return {type:'choice', say:p.en, prompt:'Escucha. ¿Qué frase dijo?', opts:shuffle([p.en, ...distract(p, pool, 'en', 2)]), ans:p.en, key:p.key, out:p.en};
  if (kind === 'dict') return {type:'write', say:p.en, prompt:'Escucha y escribe la frase en inglés', ans:p.en, key:p.key, out:p.en, dict:true};
  if (kind === 'speak' && SR && !micBroken) return {type:'speak', en:p.en, es:p.es, key:p.key};
  return {type:'build', en:p.en, es:p.es, key:p.key, out:p.en};
};
const drillQ = d => ({type:'choice', prompt:'Completa la oración', sentence:d[0], opts:shuffle(d[2]), ans:d[1], get out(){return this.after}, after:d[0].replace('___', d[1]).replace(/\s*\(.*?\)\s*$/, '')});
const storyQ = q => ({type:'choice', say:q[0], prompt:esc(q[0]), opts:shuffle(q[2]), ans:q[1], out:q[1]});
const KINDS = ['listen', 'es2en', 'en2es'];

const build = (u, k) => {
  const W = wordPool(u), P = phrasePool(u), G = u.grammar;
  if (k === 'vocab') {
    const cards = W.map(w => ({type:'card', w}));
    const qs = shuffle(W).map((w, i) => wordQ(w, KINDS[i % 3]));
    const wr = pick(W.filter(w => w.en.length < 14), lvlOf(u) > 1 ? 6 : 4).map(w => wordQ(w, 'write'));
    return [...cards.slice(0, 5), ...qs.slice(0, 5), ...cards.slice(5), ...qs.slice(5), ...wr];
  }
  if (k === 'phrases') {
    const cards = P.map(p => ({type:'card', p}));
    const extra = lvlOf(u) > 1 ? pick(P, 3).map(p => phraseQ(p, 'dict')) : pick(P, 2).map(p => phraseQ(p, 'en2es'));
    return [...cards, ...shuffle(P).map(p => phraseQ(p, 'build')), ...extra, ...pick(P, 2).map(p => phraseQ(p, 'speak'))];
  }
  if (k === 'grammar') return [{type:'notes', g:G}, ...shuffle(G.drills).map(drillQ), ...G.ex.slice(0, lvlOf(u) > 1 ? 3 : 2).map(e => ({type:'build', en:e[0], es:e[1], out:e[0]}))];
  if (k === 'story') return [{type:'read', s:u.story}, ...u.story.qs.map(storyQ), phraseQ({...pick(u.story.text.map(t => ({en:t[0], es:t[1], u})), 1)[0]}, 'build')];
  /* examen: 12 preguntas */
  const hard = lvlOf(u) > 1;
  return shuffle([
    ...pick(W, hard ? 3 : 4).map((w, i) => wordQ(w, (hard ? ['write', 'es2en', 'listen'] : ['es2en', 'en2es', 'listen', 'write'])[i])),
    ...pick(P, hard ? 4 : 3).map((p, i) => phraseQ(p, (hard ? ['build', 'dict', 'en2es', 'build'] : ['build', 'en2es', 'en2es'])[i])),
    ...pick(G.drills, 3).map(drillQ),
    ...pick(u.story.qs, 2).map(storyQ)
  ]);
};
const buildReview = (n = 10) => {
  const open = U.filter(u => doneOf(u.id).length);
  if (!open.length) return null;
  const items = open.flatMap(u => [...wordPool(u), ...phrasePool(u)]);
  const weighted = items.flatMap(it => Array(1 + Math.min(4, S.mist[it.key] || 0)).fill(it));
  const chosen = []; for (const it of shuffle(weighted)) { if (!chosen.includes(it)) chosen.push(it); if (chosen.length >= n) break; }
  return chosen.map(it => it.key[0] === 'w' ? wordQ(it, pick(['listen', 'es2en', 'en2es', 'write'], 1)[0]) : phraseQ(it, pick(['build', 'en2es', 'listen'], 1)[0]));
};

/* ---------- motor de lecciones ---------- */
let R = null;
const start = (steps, meta) => { R = {steps, i:0, total:steps.filter(s => s.type !== 'card' && s.type !== 'notes' && s.type !== 'read').length, right:0, wrong:0, firstTry:new Set(), meta, answered:false}; show('vRun'); step(); };
const stage = () => $('#stage');
const setFoot = (label, onClick, state, fb) => {
  const f = $('#foot'); f.className = 'foot' + (state ? ' ' + state : '');
  $('#fbBox').innerHTML = fb || ''; const b = $('#footBtn'); b.textContent = label; b.disabled = false; b.onclick = onClick;
};
const step = () => {
  const s = R.steps[R.i];
  $('#rProg').style.width = (R.i / R.steps.length * 100) + '%';
  $('#rCount').textContent = `${R.i + 1}/${R.steps.length}`;
  R.answered = false; R.sel = null; stage().onclick = null;
  ({card:stCard, notes:stNotes, read:stRead, choice:stChoice, write:stWrite, build:stBuild, speak:stSpeak})[s.type](s);
};
const next = () => { R.i++; if (R.i >= R.steps.length) finish(); else step(); };
const sayBtns = t => `<button class="spk" data-say="${esc(t)}">🔊 Escuchar</button><button class="spk s" data-slow="${esc(t)}">🐢 Lento</button>`;
const grade = (ok, s, shown) => {
  if (R.answered) return; R.answered = true;
  const first = !s._retry;
  if (ok) { sndOk(); if (first) R.right++; markMist(s.key, false); }
  else { sndNo(); if (first) R.wrong++; markMist(s.key, true); if (R.meta.k !== 'exam') R.steps.push({...s, _retry:true}); }
  const sol = s.after || s.en || s.ans;
  if (ok && s.out) speak(s.out);
  setFoot('Continuar', next, ok ? 'ok' : 'no', ok
    ? `<div class="fb">${pick(['¡Excelente!', '¡Muy bien!', '¡Perfecto!', 'Great job!', 'Awesome!'], 1)[0]}</div>`
    : `<div class="fb">Casi…</div><div class="fb2">Respuesta correcta: <b>${esc(shown || sol)}</b>${R.meta.k !== 'exam' ? ' · la verás otra vez' : ''}</div>`);
};
function stCard(s) {
  const w = s.w, p = s.p;
  stage().innerHTML = w
    ? `<p class="qs">Palabra nueva</p><div class="card hero"><div class="e">${w.e}</div><div class="en">${esc(w.en)}</div><div class="es2">${esc(w.es)}</div>${sayBtns(w.en)}</div>`
    : `<p class="qs">Frase nueva</p><div class="card hero"><div class="en" style="font-size:clamp(24px,6.5vw,34px)">${esc(p.en)}</div><div class="es2">${esc(p.es)}</div>${sayBtns(p.en)}</div>`;
  speak((w || p).en); setFoot('Entendido →', next);
}
function stNotes(s) {
  const g = s.g;
  stage().innerHTML = `<p class="qs">Gramática</p><h2 class="q">${esc(g.title)}</h2><div class="card notes"><ul style="padding-left:20px;margin:0">${g.notes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>
    <div class="ex"><b>Ejemplos (toca para escuchar):</b>${g.ex.map(e => `<button class="exl" data-say="${esc(e[0])}">🔊 <span><span style="color:var(--vio)">${esc(e[0])}</span><br><span class="muted">${esc(e[1])}</span></span></button>`).join('')}</div></div>`;
  setFoot('¡A practicar! →', next);
}
function stRead(s) {
  const st = s.s;
  stage().innerHTML = `<p class="qs">Lee la historia. Toca cada línea para escucharla.</p><h2 class="q">${esc(st.title)}</h2>
    <div class="card story" style="padding:10px;margin-top:10px">${st.text.map(t => `<button class="sline" data-say="${esc(t[0])}">${esc(t[0])}<small class="tr" hidden>${esc(t[1])}</small></button>`).join('')}</div>
    <div class="row" style="margin-top:14px"><button class="btn ghost" id="allBtn">🔊 Escuchar todo</button><button class="btn ghost" id="trBtn">🇪🇸 Ver traducción</button></div>`;
  $('#allBtn').onclick = () => speak(st.text.map(t => t[0]).join(' '));
  $('#trBtn').onclick = e => { const tr = document.querySelectorAll('.tr'); const on = tr[0].hidden; tr.forEach(x => x.hidden = !on); e.target.textContent = on ? '🙈 Ocultar traducción' : '🇪🇸 Ver traducción'; };
  setFoot('Responder preguntas →', next);
}
function stChoice(s) {
  stage().innerHTML = `<p class="qs">${s._retry ? '🔁 Otra vez' : ''}</p>
    ${s.big ? `<div style="font-size:64px;text-align:center">${s.big}</div>` : ''}
    <h2 class="q">${s.prompt}</h2>
    ${s.sentence ? `<div class="card" style="padding:18px;font-size:22px;font-weight:800;margin:10px 0" id="sent">${esc(s.sentence).replace('___', '<span style="color:var(--vio)">____</span>')}</div>` : ''}
    ${s.say ? `<div style="margin:0 0 12px">${sayBtns(s.say)}</div>` : ''}
    <div class="opts">${s.opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div>`;
  if (s.say) setTimeout(() => speak(s.say), 200);
  setFoot('Comprobar', () => {}, '', ''); $('#footBtn').disabled = true;
  stage().querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (R.answered) return;
    stage().querySelectorAll('.opt').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); R.sel = s.opts[+b.dataset.o];
    if (/[a-z]/i.test(R.sel) && !s.say && !/[áéíóúñ¿¡]/i.test(R.sel)) speak(R.sel);
    $('#footBtn').disabled = false;
    $('#footBtn').onclick = () => {
      const ok = R.sel === s.ans;
      stage().querySelectorAll('.opt').forEach(x => { const v = s.opts[+x.dataset.o]; if (v === s.ans) x.classList.add('ok'); else if (x.classList.contains('sel')) x.classList.add('no'); x.disabled = true; });
      grade(ok, s, s.after || s.ans);
    };
  });
}
function stWrite(s) {
  stage().innerHTML = `<p class="qs">${s._retry ? '🔁 Otra vez' : s.dict ? 'Dictado' : 'Escribe la palabra'}</p>${s.big ? `<div style="font-size:72px;text-align:center">${s.big}</div>` : ''}
    <h2 class="q">${s.prompt}</h2><div style="margin:4px 0 14px">${s.dict ? sayBtns(s.ans) : ''}<button class="spk s" id="hint">💡 Pista</button></div>
    <input class="inp" id="wIn" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Escribe aquí…" aria-label="Respuesta">`;
  const inp = $('#wIn'); setTimeout(() => inp.focus(), 50);
  $('#hint').onclick = () => { if (s.dict) { speak(s.ans, true); toast(`Tiene ${s.ans.split(' ').length} palabras y empieza con “${s.ans.split(' ')[0]}”`); return; } speak(s.ans); toast(`Empieza con “${s.ans.slice(0, 2)}…” y tiene ${s.ans.replace(/ /g, '').length} letras`); };
  const check = () => { if (!inp.value.trim() || R.answered) return; inp.disabled = true; grade(norm(inp.value) === norm(s.ans), s, s.ans); };
  inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); if (R.answered) next(); else check(); } });
  setFoot('Comprobar', check);
}
function stBuild(s) {
  const words = s.en.split(' ');
  const toks = shuffle(words.map((w, i) => ({w, i})));
  const chosen = [];
  stage().innerHTML = `<p class="qs">${s._retry ? '🔁 Otra vez' : 'Ordena las palabras'}</p><h2 class="q">${esc(s.es)}</h2>
    <div style="margin:4px 0 6px"><button class="spk s" data-slow="${esc(s.en)}">🐢 Escuchar pista</button></div>
    <div class="ans" id="ans"></div><div class="bank" id="bank">${toks.map((t, k) => `<button class="tok" data-k="${k}">${esc(t.w)}</button>`).join('')}</div>`;
  const draw = () => {
    $('#ans').innerHTML = chosen.map((k, j) => `<button class="tok" data-j="${j}">${esc(toks[k].w)}</button>`).join('');
    stage().querySelectorAll('#bank .tok').forEach(b => b.disabled = chosen.includes(+b.dataset.k) || R.answered);
    $('#footBtn').disabled = !chosen.length;
  };
  stage().onclick = e => {
    if (R.answered) return;
    const b = e.target.closest('.tok'); if (!b) return;
    if (b.dataset.k != null && b.closest('#bank')) { chosen.push(+b.dataset.k); tone([[600 + chosen.length * 30, .05]]); }
    else if (b.dataset.j != null) chosen.splice(+b.dataset.j, 1);
    draw();
  };
  setFoot('Comprobar', () => { if (!chosen.length || R.answered) return; const said = chosen.map(k => toks[k].w).join(' '); grade(norm(said) === norm(s.en), s, s.en); stage().onclick = null; });
  draw();
}
function stSpeak(s) {
  stage().innerHTML = `<p class="qs">${s._retry ? '🔁 Otra vez' : 'Habla en inglés'}</p><h2 class="q">Di esta frase en voz alta:</h2>
    <div class="card hero" style="padding:16px"><div class="en" style="font-size:clamp(22px,6vw,30px)">${esc(s.en)}</div><div class="es2">${esc(s.es)}</div>${sayBtns(s.en)}</div>
    <button class="mic" id="micB" aria-label="Hablar">🎤</button><p class="muted" style="text-align:center;margin:0" id="micMsg">Toca el micrófono y habla</p>
    <button class="skip" id="skipB">No puedo hablar ahora · saltar</button>`;
  let tries = 0;
  setFoot('Comprobar', () => {}, '', ''); $('#footBtn').disabled = true;
  $('#skipB').onclick = () => { R.answered = true; setFoot('Continuar', next, '', '<div class="fb2">Sin problema, la practicamos otro día.</div>'); };
  $('#micB').onclick = () => {
    if (R.answered) return;
    let rec; try { rec = new SR(); } catch (e) { micFail(); return; }
    rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 4;
    const mb = $('#micB'); mb.classList.add('rec'); $('#micMsg').textContent = 'Escuchando… 👂';
    rec.onresult = ev => {
      const alts = Array.from(ev.results[0]).map(a => a.transcript);
      const target = norm(s.en).split(' ');
      const score = Math.max(...alts.map(a => { const got = norm(a).split(' '); return target.filter(w => got.includes(w)).length / target.length; }));
      tries++;
      if (score >= .7) { $('#micMsg').textContent = `Te entendí: “${alts[0]}”`; R.right++; sndOk(); R.answered = true; setFoot('Continuar', next, 'ok', `<div class="fb">¡Pronunciación genial! 🎉</div>`); }
      else { sndNo(); $('#micMsg').textContent = `Escuché: “${alts[0]}”. Escucha y prueba otra vez.`; if (tries >= 3) { R.answered = true; setFoot('Continuar', next, 'no', '<div class="fb">¡Buen intento!</div><div class="fb2">Sigue practicando esta frase en voz alta.</div>'); } }
    };
    rec.onerror = ev => { if (ev.error === 'not-allowed' || ev.error === 'service-not-allowed' || ev.error === 'audio-capture') micFail(); else $('#micMsg').textContent = 'No te escuché. Toca y habla de nuevo.'; };
    rec.onend = () => mb.classList.remove('rec');
    try { rec.start(); } catch (e) { micFail(); }
  };
  function micFail() { micBroken = true; $('#micB').classList.remove('rec'); $('#micMsg').textContent = 'El micrófono no está disponible aquí. Practica en voz alta y continúa.'; R.answered = true; setFoot('Continuar', next, '', ''); }
}

/* ---------- final de lección ---------- */
const finish = () => {
  const {meta} = R, total = R.right + R.wrong, pct = total ? R.right / total : 1;
  let xp = 0, title = '¡Lección completada!', big = '🎉', extra = '';
  if (meta.k === 'review') { xp = 15; S.reviews++; title = '¡Repaso listo!'; big = '🧠'; }
  else if (meta.k === 'exam') {
    const pass = R.right >= 10;
    if (pass) {
      xp = 30; big = '🏅'; title = '¡Examen aprobado!';
      const d = doneOf(meta.u.id); LESSONS.forEach(l => { if (!d.includes(l.k)) d.push(l.k); }); S.done[meta.u.id] = d;
      if (R.right === 12) S.perfect++;
      const ni = U.indexOf(meta.u) + 1;
      extra = ni < U.length ? `<p class="muted">Se abrió la unidad ${ni + 1}: <b>${esc(U[ni].t)}</b> ${U[ni].ic}${lvlOf(U[ni]) !== lvlOf(meta.u) ? ` · ¡Empieza el ${esc(LV[lvlOf(U[ni])].name)}!` : ''}</p>` : '';
    } else { xp = 5; big = '💪'; title = '¡Casi lo logras!'; extra = `<p class="muted">Necesitas 10 de 12. Repasa las lecciones y vuelve a intentarlo.</p>`; }
  } else {
    xp = 10 + (R.wrong === 0 ? 5 : 0);
    const d = doneOf(meta.u.id); if (!d.includes(meta.k)) { d.push(meta.k); S.done[meta.u.id] = d; }
  }
  addXp(xp); save(); sndWin();
  const final = meta.k === 'exam' && isLastOfLevel(meta.u) && R.right >= 10;
  const flv = final ? lvlOf(meta.u) : 0;
  $('#vDone').innerHTML = `<div class="done"><div class="big">${final ? '🏆' : big}</div><h1>${final ? `¡Terminaste el Nivel ${flv}!` : title}</h1>${extra}
    <div class="stats"><div class="card"><b>+${xp}</b><span>puntos</span></div><div class="card"><b>${meta.k === 'exam' ? `${R.right}/12` : Math.round(pct * 100) + '%'}</b><span>${meta.k === 'exam' ? 'correctas' : 'a la primera'}</span></div><div class="card"><b>🔥 ${S.streak}</b><span>días seguidos</span></div></div>
    ${final ? '<button class="btn sun full" id="toCert">🎓 Ver mi certificado</button><div style="height:10px"></div>' : ''}
    <button class="btn full" id="doneBtn">${meta.u ? 'Seguir con la unidad' : 'Volver al inicio'}</button></div>`;
  show('vDone');
  $('#doneBtn').onclick = () => meta.u ? openUnit(U.indexOf(meta.u)) : home();
  if (final) $('#toCert').onclick = () => cert(flv);
  speak(final ? `Congratulations! You finished level ${flv}!` : R.wrong === 0 ? 'Perfect!' : 'Great job!');
};
const cert = (lv = 1) => {
  const d = new Date().toLocaleDateString('es', {day:'numeric', month:'long', year:'numeric'});
  $('#vDone').innerHTML = `<button class="back" data-go="home">← Volver</button>
    <div class="cert"><div style="font-size:52px">🎓</div><div class="muted" style="font-weight:800">Certificado de English Quest</div><div class="nm">${esc(S.name || 'Mi nombre')}</div>
    <p style="margin:0">completó el <b>Nivel ${lv}</b>: ${esc(LV[lv].cert)}</p>
    <p class="muted" style="margin:14px 0 0">${esc(d)} · ⚡ ${S.xp} puntos</p></div>
    <p class="muted" style="text-align:center;font-size:14px">Toma una captura de pantalla para guardarlo.</p>
    <div class="card next"><h2 style="font-size:20px">¿Qué sigue?</h2><ul style="padding-left:20px;margin:8px 0 0">
      <li><b>Modo desafío:</b> 20 preguntas de todas las unidades, enfocadas en lo que más te cuesta.</li>
      <li><b>Repaso diario</b> para no olvidar y mantener tu racha 🔥.</li>
      <li>Mira una serie o película que ya conoces <b>en inglés con subtítulos en inglés</b>.</li>
      <li>Escribe 3 oraciones al día sobre tu día usando el pasado y el futuro.</li>
      <li>${lv === 1 ? 'Sigue con el <b>Nivel 2 (B1)</b>: ya está abierto en tu camino.' : 'Muy pronto: <b>Nivel 3</b> con más unidades.'}</li></ul>
      <button class="btn sun full" style="margin-top:12px" id="chal">🔥 Empezar Modo desafío</button></div>`;
  show('vDone'); $('#chal').onclick = challenge;
};
const challenge = () => { const q = buildReview(20); if (q) start(q, {k:'review'}); };

/* ---------- instalación (PWA) ---------- */
let deferred = null;
const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferred = e; installUI(); });
function installUI() {
  const box = $('#installBox');
  if (standalone() || S.installX || location.protocol !== 'https:' || !(deferred || isIOS)) { box.hidden = true; return; }
  box.hidden = false; $('#installBtn').hidden = !deferred;
  $('#installTxt').textContent = deferred ? 'Ábrela como app, sin internet y sin buscarla.' : 'En Safari toca Compartir ⬆️ y luego “Agregar a inicio”.';
}
$('#installBtn').onclick = async () => { if (!deferred) return; deferred.prompt(); try { await deferred.userChoice; } catch (e) {} deferred = null; installUI(); };
$('#installX').onclick = () => { S.installX = true; save(); installUI(); };
if ('serviceWorker' in navigator && location.protocol === 'https:') { try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {} }

/* ---------- ajustes ---------- */
const settings = () => {
  $('#nameIn').value = S.name;
  document.querySelectorAll('#speedSeg button').forEach(b => b.classList.toggle('on', +b.dataset.r === S.rate));
  try { $('#expTxt').value = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); } catch (e) { $('#expTxt').value = ''; }
  $('#impMsg').textContent = ''; $('#setMsg').textContent = '';
  let n = 0; try { pickVoice(); n = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang)).length; } catch (e) {}
  $('#voiceInfo').textContent = voice ? `Voz: ${voice.name}` : n ? '' : 'No encontré voces en inglés en este teléfono todavía.';
  $('#unlockBtn').textContent = S.unlockAll ? '🔒 Volver a bloquear unidades' : '🔓 Abrir todas las unidades';
  show('vSet');
};
$('#setBtn').onclick = settings;
$('#nameSave').onclick = () => { S.name = $('#nameIn').value.trim().slice(0, 20); save(); toast(S.name ? `¡Hola, ${S.name}! 👋` : 'Nombre borrado'); if (S.name) speak('Hello ' + S.name + '!'); };
$('#speedSeg').onclick = e => { const b = e.target.closest('button'); if (!b) return; S.rate = +b.dataset.r; save(); settings(); speak('This is my voice.'); };
$('#testVoice').onclick = () => { $('#voiceInfo').textContent = 'Probando…'; voiceOk = false; voiceWarned = true; speak('Hello! Let\'s learn English together.'); setTimeout(() => { if (voiceOk) $('#voiceInfo').textContent = '✅ La voz funciona' + (voice ? ` (${voice.name})` : ''); }, 1500); };
$('#copyBtn').onclick = async () => { try { await navigator.clipboard.writeText($('#expTxt').value); toast('Código copiado 📋'); } catch (e) { $('#expTxt').select(); toast('Selecciona el texto y cópialo'); } };
$('#impBtn').onclick = () => {
  try { const o = JSON.parse(decodeURIComponent(escape(atob($('#impTxt').value.trim())))); if (typeof o.xp !== 'number' || !o.done) throw 0; S = Object.assign(fresh(), o); save(); $('#impMsg').textContent = '✅ Progreso cargado.'; }
  catch (e) { $('#impMsg').textContent = '❌ Ese código no es válido. Revisa que esté completo.'; }
};
$('#unlockBtn').onclick = () => { S.unlockAll = !S.unlockAll; save(); settings(); $('#setMsg').textContent = S.unlockAll ? 'Todas las unidades están abiertas.' : 'Las unidades vuelven a abrirse en orden.'; };
let resetArm = false;
$('#resetBtn').onclick = () => {
  if (!resetArm) { resetArm = true; $('#setMsg').textContent = '⚠️ Toca otra vez para borrar todo. No se puede deshacer.'; setTimeout(() => resetArm = false, 5000); return; }
  const keepName = S.name; S = fresh(); S.name = keepName; save(); resetArm = false; $('#setMsg').textContent = 'Progreso borrado.';
};

/* ---------- eventos globales ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.say) speak(b.dataset.say);
  else if (b.dataset.slow) speak(b.dataset.slow, true);
  else if (b.dataset.u != null) openUnit(+b.dataset.u);
  else if (b.dataset.l) { const u = U[curUnit]; start(build(u, b.dataset.l), {k:b.dataset.l, u}); }
  else if (b.dataset.go === 'home') home();
});
$('#quitBtn').onclick = () => { try { window.speechSynthesis.cancel(); } catch (e) {} R && R.meta.u ? openUnit(U.indexOf(R.meta.u)) : home(); };
$('#reviewBtn').onclick = () => { const q = buildReview(10); if (!q) { toast('Primero termina una lección 😉'); return; } start(q, {k:'review'}); };
$('#contBtn').onclick = () => {
  if (allDone()) return challenge();
  const i = U.findIndex((u, k) => unitOpen(k) && !doneOf(u.id).includes('exam'));
  openUnit(i < 0 ? 0 : i);
};
$('#certBtn').onclick = () => cert(+$('#certBtn').dataset.lv || 1);
window.__eq = {get R() { return R; }};
home();
}
