{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const codeHTML = s => String(s).split(/("[^"\n]*")/).map(p => /^"[^"\n]*"$/.test(p) ? '"<bdi dir="auto">' + esc(p.slice(1, -1)) + '</bdi>"' : esc(p)).join('');
const ZOOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg>';
const T = {
 ar:{list:'قائمة الأسئلة',back:'رجوع',next:'التالي',finish:'إنهاء الاختبار',q:'السؤال',left:'الوقت',min:'',not:'غير مُجاب',done:'تمت الإجابة',explain:'عرض شرح الكود',hide:'إخفاء الشرح',
     sure:'إنهاء الاختبار؟',unans:n=>n?`لسه فيه ${n} سؤال من غير إجابة.`:'جاوبت على كل الأسئلة.',yes:'إنهاء وتسليم',no:'رجوع للأسئلة',timeup:'الوقت خلص، والاختبار اتسلّم.',
     res:'نتيجتك',time:'خلصت في',correct:'صح',wrong:'غلط',skip:'من غير إجابة',all:'كل الأسئلة',onlyWrong:'الغلط بس',retry:'اختبار من جديد',home:'كل الامتحانات',
     your:'إجابتك',right:'الإجابة الصح',answered:'متجاوب',cur:'السؤال الحالي',noans:'مش متجاوب',extra:'✦ إضافي',
     msg:p=>p>=85?'ممتاز! مستواك عالي جدًا.':p>=65?'كويس جدًا، راجع الأسئلة اللي غلطت فيها.':p>=50?'نجحت، بس محتاج مراجعة أكتر.':'محتاج تذاكر تاني وتجرّب.',
     outLbl:'',xTitle:'شرح الإجابة',rightShort:'الصح',yourShort:'اختيارك',wanted:'المطلوب',gives:n=>`اختيار ${n} بيطلّع`,
     whyMine:n=>`ليه اختيار ${n} غلط؟`,whyOther:n=>`ليه اختيار ${n} غلط؟`,generic:'الناتج بتاعه مختلف عن المطلوب.',
     okMsg:n=>`إجابتك صح. الإجابة الصح هي اختيار ${n}.`,badMsg:(m,n)=>`اخترت ${m}، والإجابة الصح هي اختيار ${n}.`,skipMsg:n=>`مجاوبتش على السؤال ده. الإجابة الصح هي اختيار ${n}.`,
     others:n=>`ليه باقي الاختيارات غلط؟ (${n})`,resume:'كمّلنا من مكان ما وقفت',later:'كمّل بعدين',close:'إغلاق',loading:'جاري التحميل…',err:'الامتحان مقفول',need:'ادخل من الصفحة الرئيسية واكتب كود الامتحان الأول.'},
 en:{list:'Question list',back:'Back',next:'Next',finish:'Finish exam',q:'Question',left:'Time',min:'',not:'Not answered',done:'Answered',explain:'Show code explanation',hide:'Hide explanation',
     sure:'Finish the exam?',unans:n=>n?`${n} question(s) are still unanswered.`:'You answered every question.',yes:'Finish and submit',no:'Back to questions',timeup:'Time is up. The exam was submitted.',
     res:'Your result',time:'Finished in',correct:'Correct',wrong:'Wrong',skip:'Not answered',all:'All questions',onlyWrong:'Wrong only',retry:'Try again',home:'All exams',
     your:'Your answer',right:'Correct answer',answered:'Answered',cur:'Current',noans:'Not answered',extra:'✦ Extra',
     msg:p=>p>=85?'Excellent! Very strong level.':p>=65?'Very good. Review the questions you missed.':p>=50?'You passed, but more review will help.':'Study a bit more and try again.',
     outLbl:'',xTitle:'Explanation',rightShort:'Correct',yourShort:'Yours',wanted:'Required output',gives:n=>`Option ${n} outputs`,
     whyMine:n=>`Why is option ${n} wrong?`,whyOther:n=>`Why is option ${n} wrong?`,generic:'Its output is different from the required one.',
     okMsg:n=>`Your answer is correct. The correct answer is option ${n}.`,badMsg:(m,n)=>`You chose ${m}. The correct answer is option ${n}.`,skipMsg:n=>`You did not answer this question. The correct answer is option ${n}.`,
     others:n=>`Why are the other options wrong? (${n})`,resume:'Continuing where you stopped',later:'Continue later',close:'Close',loading:'Loading…',err:'This exam is locked',need:'Go to the home page and enter your exam code first.'}
};
const id = new URLSearchParams(location.search).get('id') || '';
let D, L, S, timer = null, review = false;
const KEY = 'tofas3c-' + id;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} };
function dec(z){
  const raw = atob(z), key = new TextEncoder().encode('3C-' + id + '-tofas'), b = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) b[i] = raw.charCodeAt(i) ^ key[i % key.length];
  return JSON.parse(new TextDecoder().decode(b));
}
function setDir(lang){ const r = document.documentElement; r.lang = lang; r.dir = lang === 'ar' ? 'rtl' : 'ltr'; }

async function init(){
  const lang = id.split('-')[1] === 'en' ? 'en' : 'ar'; setDir(lang); L = T[lang];
  $('main').innerHTML = `<p>${L.loading}</p>`;
  try { D = JSON.parse(sessionStorage.getItem('tofas3c-x-' + id)); } catch(e) { D = null; }
  if (!D || !D.q) { $('main').innerHTML = `<div class="qpanel" style="position:static;max-width:560px"><h2 style="margin-top:0">${L.err}</h2><p>${L.need}</p><a class="finish" style="display:inline-block;text-decoration:none" href="./">${L.home}</a></div>`; ['backBtn','nextBtn','finishBtn','laterBtn'].forEach(b => $(b).hidden = true); return; }
  document.title = `TOFAS · ${D.subj} · ${D.name}`;
  $('ttl').textContent = D.subj; $('sub').textContent = `${D.name} · ${lang==='ar'?'نموذج':'Form'} ${D.form}`;
  $('menuTxt').textContent = L.list; $('backBtn').textContent = L.back; $('nextBtn').textContent = L.next; $('finishBtn').textContent = L.finish; $('laterBtn').textContent = L.later;
  let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch(e) {}
  S = (s && !s.done && s.ans && s.ans.length === D.q.length && s.el !== undefined) ? s : {ans: Array(D.q.length).fill(null), cur: 0, el: 0, done: false};
  const resumed = S.ans.some(a => a !== null);
  startClock();
  render();
  if (resumed) toast(L.resume + ' (' + S.ans.filter(a => a !== null).length + '/' + D.q.length + ')');
}
function toast(m){ const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 4000); }
const fmtT = s => { const h = Math.floor(s/3600), m = Math.floor(s%3600/60), x = s%60; return (h ? h + ':' + String(m).padStart(2,'0') : m) + ':' + String(x).padStart(2,'0'); };
function startClock(){ clearInterval(timer); timer = setInterval(() => { if (document.hidden) return; S.el++; tick(); if (S.el % 5 === 0) save(); }, 1000); tick(); }
function tick(){ $('timeVal').textContent = fmtT(S.el); $('timeLbl').textContent = L.left; $('timeMin').textContent = ''; }
function topHTML(q){
  if (q.top.t === 'web') return `<div class="target">${q.top.v}</div>`;
  const code = q.top.t === 'code';
  return `<div class="target"><pre class="${code?'code':''}">${code ? codeHTML(q.top.v) : esc(q.top.v)}</pre><button class="zoom" data-zoom="top" aria-label="zoom">${ZOOM}</button></div>`;
}
function qPanel(q, i, extra){
  const st = S.ans[i] === null ? `<span class="status">${L.not}</span>` : `<span class="status done">${L.done}</span>`;
  return `<section class="qpanel"><div class="qtitle"><h2>${L.q} ${i+1}</h2>${review?'':st}${q.x?`<span class="xtag">${L.extra}</span>`:''}${extra||''}</div>
    <p class="prompt">${q.p}</p>${q.n && !q.n.includes('اليمين للشمال')?`<p class="note">${q.n}</p>`:''}${topHTML(q)}</section>`;
}
function optHTML(q, k, cls, why){
  const out = q.k === 'out';
  return `<div class="opt ${cls}" role="radio" tabindex="0" aria-checked="${cls.includes('sel')}" data-k="${k}">
    <div class="side"><b>${k+1}</b><span class="radio"></span></div>
    <div class="optcol"><div class="body"><pre class="${out?'out':''}">${out ? esc(q.o[k]) : codeHTML(q.o[k])}</pre><button class="zoom" data-zoom="${k}" aria-label="zoom">${ZOOM}</button></div>${why!==undefined?`<div class="why">${why}</div>`:''}</div></div>`;
}
function render(){
  const q = D.q[S.cur], i = S.cur;
  $('qNow').textContent = i+1; $('qTot').textContent = D.q.length; $('qLbl').textContent = L.q;
  $('backBtn').disabled = i === 0;
  $('main').innerHTML = `<div class="qgrid">${qPanel(q, i)}<section class="opts" role="radiogroup">${q.o.map((_,k) => optHTML(q, k, S.ans[i]===k?'sel':'')).join('')}</section></div>`;
}
function go(n){ if (n < 0 || n >= D.q.length) return; S.cur = n; save(); render(); window.scrollTo({top:0}); }
function pick(k){ S.ans[S.cur] = k; save(); render(); }
function drawer(){
  const rv = review;
  $('layer').innerHTML = `<div class="shade" data-close><aside class="drawer"><h3>${L.list}</h3><div class="dgrid">${D.q.map((_,k) => {
    let c = S.ans[k] !== null ? 'done' : '';
    if (rv) c = S.ans[k] === null ? '' : (S.res[k] ? 'ok' : 'bad');
    if (!rv && k === S.cur) c += ' cur';
    return `<button data-go="${k}" class="${c}">${k+1}</button>`; }).join('')}</div>
    <div class="legend">${rv?`<span><i style="background:var(--ok)"></i>${L.correct}</span><span><i style="background:var(--bad)"></i>${L.wrong}</span>`:`<span><i style="background:#1b5fa8"></i>${L.answered}</span><span><i style="border:1.5px solid #c9ced8"></i>${L.noans}</span>`}</div>
    <div class="row" style="margin-top:16px"><button class="btn light" data-close>${L.close}</button></div></aside></div>`;
  $('layer').hidden = false;
}
function confirmFinish(){
  const n = S.ans.filter(a => a === null).length;
  $('layer').innerHTML = `<div class="shade" data-close><div class="modal"><h3>${L.sure}</h3><p>${L.unans(n)}</p><div class="row"><button class="btn" id="yes">${L.yes}</button><button class="btn light" data-close>${L.no}</button></div></div></div>`;
  $('layer').hidden = false; $('yes').focus();
}
function zoom(which){
  const q = D.q[S.cur] || D.q[0];
  let txt, rtl = false;
  if (which === 'top') { txt = q.top.v; rtl = q.top.t === 'text' && D.lang === 'ar'; } else { txt = q.o[+which]; rtl = q.k === 'out' && D.lang === 'ar'; }
  $('layer').innerHTML = `<div class="shade" data-close><div class="zoomed"><pre class="${rtl?'rtl':''}">${rtl ? esc(txt) : codeHTML(txt)}</pre><div class="row" style="margin-top:14px"><button class="btn light" data-close>${L.close}</button></div></div></div>`;
  $('layer').hidden = false;
}
function submit(timeUp){
  clearInterval(timer); S.done = true; review = true; $('layer').hidden = true;
  try { localStorage.removeItem(KEY); } catch(e) {}
  const keys = D.q.map(q => dec(q.z));
  S.keys = keys; S.res = keys.map((k, i) => S.ans[i] === k.a);
  ['backBtn','nextBtn','finishBtn','laterBtn'].forEach(b => $(b).hidden = true); $('timeBox').hidden = true; $('sep').hidden = true;
  $('qLbl').textContent = L.res; $('qNow').textContent = S.res.filter(Boolean).length; $('qTot').textContent = D.q.length;
  S.timeUp = timeUp; showResult('all'); window.scrollTo({top:0});
}
function outBox(t){ return `<pre class="resbox">${esc(String(t).split(' ⏎ ').join('\n'))}</pre>`; }
function explainHTML(q, k, a){
  const exp = q.k === 'prg' ? q.top.v : null;
  const item = (j, mine) => {
    const out = k.r[j];
    const cmp = out ? (exp !== null
      ? `<div class="cmp"><div><span>${L.wanted}</span>${outBox(exp)}</div><div><span>${L.gives(j+1)}</span>${outBox(out)}</div></div>`
      : `<div class="cmp one"><div><span>${L.gives(j+1)}</span>${outBox(out)}</div></div>`) : '';
    return `<div class="xitem ${mine ? 'mine' : ''}"><div class="xh"><b class="xn">${j+1}</b>${mine ? L.whyMine(j+1) : L.whyOther(j+1)}</div><p class="xr">${k.w[j] || L.generic}</p>${cmp}</div>`;
  };
  const others = q.o.map((_, j) => j).filter(j => j !== k.a && j !== a);
  let head;
  if (a === k.a) head = `<div class="xok">✓ ${L.okMsg(k.a+1)}</div>`;
  else if (a === null) head = `<div class="xskip">${L.skipMsg(k.a+1)}</div>`;
  else head = `<div class="xbad">✗ ${L.badMsg(a+1, k.a+1)}</div>` + item(a, true);
  return `<div class="xpl"><h3>${L.xTitle}</h3>${head}${others.length ? `<details class="xmore" ${a === k.a ? 'open' : ''}><summary>${L.others(others.length)}</summary>${others.map(j => item(j, false)).join('')}</details>` : ''}</div>`;
}
function showResult(filter){
  const n = D.q.length, sc = S.res.filter(Boolean).length, pct = Math.round(sc*100/n);
  const C = 2*Math.PI*62, col = pct>=65?'#3ddc84':pct>=50?'#f5b301':'#ff6b6b';
  const wrong = S.ans.filter((a,i) => a !== null && !S.res[i]).length, skip = S.ans.filter(a => a === null).length;
  const items = D.q.map((q, i) => {
    const k = S.keys[i], a = S.ans[i], st = a === null ? 'skip' : (a === k.a ? 'ok' : 'bad');
    if (filter === 'wrong' && st === 'ok') return '';
    const opts = q.o.map((_, j) => optHTML(q, j, j === k.a ? 'right' : (j === a ? 'wrong' : ''), undefined).replace('<span class="radio"></span>', '<span class="radio"></span>' + (j === k.a ? `<small class="otag ok">${L.rightShort}</small>` : j === a ? `<small class="otag bad">${L.yourShort}</small>` : ''))).join('');
    const btn = `<button class="explain" data-why="${i}">${st === 'ok' ? L.explain : L.hide}</button>`;
    return `<article class="rq" id="rq${i}"><p class="rhead"><span>${L.q} ${i+1}</span><span class="pill ${st}">${st==='ok'?L.correct:st==='bad'?L.wrong:L.skip}</span><span class="pill lv">${k.l}${k.tp?' · '+k.tp:''}</span></p>
      <div class="qgrid review ${st!=='ok'?'showwhy':''}" id="g${i}">${qPanel(q, i, btn).replace('</section>', explainHTML(q, k, a) + '</section>')}<section class="opts">${opts}</section></div></article>`;
  }).join('');
  $('main').innerHTML = `${S.timeUp?`<p class="note">${L.timeup}</p>`:''}
  <div class="score"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" fill="none" stroke="#ffffff26" stroke-width="13"/><circle cx="75" cy="75" r="62" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${C*pct/100} ${C}" transform="rotate(-90 75 75)"/><text x="75" y="72" text-anchor="middle" fill="#fff" font-size="32" font-weight="700">${sc}/${n}</text><text x="75" y="100" text-anchor="middle" fill="#cfe3ea" font-size="18">${pct}%</text></svg>
  <div><h2>${L.res}</h2><p style="font-size:20px;margin:2px 0">⏱ ${L.time} <b>${fmtT(S.el)}</b></p><p>${L.msg(pct)}</p><div class="stats"><span>${L.correct}: ${sc}</span><span>${L.wrong}: ${wrong}</span><span>${L.skip}: ${skip}</span></div>
  <div class="row" style="display:flex;gap:10px;flex-wrap:wrap"><button class="finish" id="retry">${L.retry}</button><a class="arrow back" style="text-decoration:none" href="./">${L.home}</a></div></div></div>
  <div class="filters"><button data-f="all" class="${filter==='all'?'on':''}">${L.all}</button><button data-f="wrong" class="${filter==='wrong'?'on':''}">${L.onlyWrong}</button></div>${items}`;
}
// events
$('menuBtn').addEventListener('click', () => { if (D) drawer(); });
$('backBtn').addEventListener('click', () => go(S.cur - 1));
$('nextBtn').addEventListener('click', () => S.cur < D.q.length - 1 ? go(S.cur + 1) : confirmFinish());
$('finishBtn').addEventListener('click', confirmFinish);
$('laterBtn').addEventListener('click', () => { save(); location.href = './?saved=1'; });
document.addEventListener('visibilitychange', () => { if (document.hidden && S && !S.done) save(); });
window.addEventListener('pagehide', () => { if (S && !S.done) save(); });
$('main').addEventListener('click', e => {
  const z = e.target.closest('[data-zoom]'); if (z) { e.stopPropagation(); if (review) { const art = z.closest('.rq'); if (art) S.cur = +art.id.slice(2); } zoom(z.dataset.zoom); return; }
  const w = e.target.closest('[data-why]'); if (w) { const g = $('g' + w.dataset.why); g.classList.toggle('showwhy'); w.textContent = g.classList.contains('showwhy') ? L.hide : L.explain; return; }
  const f = e.target.closest('[data-f]'); if (f) { showResult(f.dataset.f); return; }
  if (e.target.id === 'retry') { S = {ans: Array(D.q.length).fill(null), cur: 0, el: 0, done: false}; review = false; ['backBtn','nextBtn','finishBtn','laterBtn'].forEach(b => $(b).hidden = false); $('timeBox').hidden = false; $('sep').hidden = false; startClock(); render(); window.scrollTo({top:0}); return; }
  const o = e.target.closest('.opt'); if (o && !review) pick(+o.dataset.k);
});
$('main').addEventListener('keydown', e => { const o = e.target.closest('.opt'); if (o && !review && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(+o.dataset.k); } });
$('layer').addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) { const k = +g.dataset.go; $('layer').hidden = true; if (review) { const el = $('rq' + k); if (el) el.scrollIntoView(); else { showResult('all'); $('rq' + k).scrollIntoView(); } } else go(k); return; }
  if (e.target.id === 'yes') { submit(false); return; }
  if (e.target.hasAttribute('data-close')) $('layer').hidden = true;
});
document.addEventListener('keydown', e => {
  if (!$('layer').hidden) { if (e.key === 'Escape') $('layer').hidden = true; return; }
  if (review || !D) return;
  if (/^[1-4]$/.test(e.key) && +e.key <= D.q[S.cur].o.length) pick(+e.key - 1);
  const fwd = D.lang === 'ar' ? 'ArrowLeft' : 'ArrowRight', bk = D.lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
  if (e.key === fwd) go(S.cur + 1); if (e.key === bk) go(S.cur - 1);
});
init();
}
