{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const codeHTML = s => String(s).split(/("[^"\n]*")/).map(p => /^"[^"\n]*"$/.test(p) ? '"<bdi dir="auto">' + esc(p.slice(1, -1)) + '</bdi>"' : esc(p)).join('');
const ZOOM = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg>';
const FLAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>';
const T = {
 ar:{list:'قائمة الأسئلة',back:'رجوع',next:'التالي',finish:'إنهاء الاختبار',q:'السؤال',left:'الوقت',not:'غير مُجاب',done:'تمت الإجابة',explain:'عرض شرح الكود',hide:'إخفاء الشرح',
     sure:'إنهاء الاختبار؟',unans:n=>n?`لسه فيه ${n} سؤال من غير إجابة.`:'جاوبت على كل الأسئلة.',flagsLeft:n=>n?` وفيه ${n} سؤال معلّم عليه.`:'',yes:'إنهاء وتسليم',no:'رجوع للأسئلة',
     res:'نتيجتك',time:'خلصت في',correct:'صح',wrong:'غلط',skip:'من غير إجابة',all:'كل الأسئلة',onlyWrong:'الغلط بس',retry:'امتحان من جديد',home:'كل الامتحانات',
     your:'إجابتك',right:'الإجابة الصح',answered:'متجاوب',noans:'مش متجاوب',flagged:'معلّم عليه',extra:'✦ إضافي',
     msg:p=>p>=85?'ممتاز! مستواك عالي جدًا.':p>=65?'كويس جدًا، راجع الأسئلة اللي غلطت فيها.':p>=50?'نجحت، بس محتاج مراجعة أكتر.':'محتاج تذاكر تاني وتجرّب.',
     xTitle:'شرح الإجابة',rightShort:'الصح',yourShort:'اختيارك',wanted:'المطلوب',gives:n=>`اختيار ${n} بيطلّع`,whyWrong:n=>`ليه اختيار ${n} غلط؟`,generic:'الناتج بتاعه مختلف عن المطلوب.',
     okMsg:n=>`إجابتك صح. الإجابة الصح هي اختيار ${n}.`,badMsg:(m,n)=>`اخترت ${m}، والإجابة الصح هي اختيار ${n}.`,skipMsg:n=>`مجاوبتش على السؤال ده. الإجابة الصح هي اختيار ${n}.`,
     others:n=>`ليه باقي الاختيارات غلط؟ (${n})`,resume:'كمّلنا من مكان ما وقفت',later:'كمّل بعدين',close:'إغلاق',loading:'جاري التحميل…',err:'الامتحان مقفول',need:'ادخل من الصفحة الرئيسية واكتب كود الامتحان الأول.',
     flag:'علّم السؤال',unflag:'شيل العلامة',
     modeT:'تحب تحل إزاي؟',examM:'امتحان',examD:'تجاوب على كل الأسئلة، والنتيجة والشرح بيظهروا في الآخر، زي الامتحان الحقيقي.',pracM:'تدريب',pracD:'بعد كل سؤال بيظهرلك على طول صح ولا غلط وشرح الإجابة.',
     practice:'تدريب',retryM:'حل الغلط تاني',check:'تحقق من إجابتك',
     weakT:'مستواك في كل موضوع',weakHint:'المواضيع اللي عليها علامة «راجعه» محتاجة مذاكرة أكتر.',review:'راجعه',good:'كويس',
     redo:n=>`حل الغلط تاني (${n})`,redoNote:'الأسئلة اللي غلطت فيها أو مجاوبتهاش، وترتيب الاختيارات متغيّر.',retryTitle:'حل الغلط تاني',
     share:'ابعت نتيجتك',namePh:'اكتب اسمك',copy:'انسخ النتيجة',copied:'اتنسخت! ابعتها للمدرّس.',wa:'ابعتها واتساب',
     rt:(o)=>`نتيجة العملي · 3C Practice Hub\n${o.name?'الاسم: '+o.name+'\n':''}${o.exam}\nالدرجة: ${o.sc}/${o.n} (${o.pct}%)\nالوقت: ${o.time}${o.weak?'\nمحتاج أراجع: '+o.weak:''}`},
 en:{list:'Question list',back:'Back',next:'Next',finish:'Finish exam',q:'Question',left:'Time',not:'Not answered',done:'Answered',explain:'Show code explanation',hide:'Hide explanation',
     sure:'Finish the exam?',unans:n=>n?`${n} question(s) are still unanswered.`:'You answered every question.',flagsLeft:n=>n?` ${n} question(s) are flagged.`:'',yes:'Finish and submit',no:'Back to questions',
     res:'Your result',time:'Finished in',correct:'Correct',wrong:'Wrong',skip:'Not answered',all:'All questions',onlyWrong:'Wrong only',retry:'New attempt',home:'All exams',
     your:'Your answer',right:'Correct answer',answered:'Answered',noans:'Not answered',flagged:'Flagged',extra:'✦ Extra',
     msg:p=>p>=85?'Excellent! Very strong level.':p>=65?'Very good. Review the questions you missed.':p>=50?'You passed, but more review will help.':'Study a bit more and try again.',
     xTitle:'Explanation',rightShort:'Correct',yourShort:'Yours',wanted:'Required output',gives:n=>`Option ${n} outputs`,whyWrong:n=>`Why is option ${n} wrong?`,generic:'Its output is different from the required one.',
     okMsg:n=>`Your answer is correct. The correct answer is option ${n}.`,badMsg:(m,n)=>`You chose ${m}. The correct answer is option ${n}.`,skipMsg:n=>`You did not answer this question. The correct answer is option ${n}.`,
     others:n=>`Why are the other options wrong? (${n})`,resume:'Continuing where you stopped',later:'Continue later',close:'Close',loading:'Loading…',err:'This exam is locked',need:'Go to the home page and enter your exam code first.',
     flag:'Flag question',unflag:'Remove flag',
     modeT:'How do you want to solve it?',examM:'Exam',examD:'Answer every question; score and explanations appear at the end, like the real exam.',pracM:'Practice',pracD:'After each question you see right away if you were right, with the explanation.',
     practice:'Practice',retryM:'Redo mistakes',check:'Check answer',
     weakT:'Your level in each topic',weakHint:'Topics marked “Review” need more study.',review:'Review',good:'Good',
     redo:n=>`Redo my mistakes (${n})`,redoNote:'The questions you got wrong or skipped, with the options in a new order.',retryTitle:'Redo mistakes',
     share:'Send your result',namePh:'Your name',copy:'Copy result',copied:'Copied! Send it to your teacher.',wa:'Send on WhatsApp',
     rt:(o)=>`Practical result · 3C Practice Hub\n${o.name?'Name: '+o.name+'\n':''}${o.exam}\nScore: ${o.sc}/${o.n} (${o.pct}%)\nTime: ${o.time}${o.weak?'\nNeed to review: '+o.weak:''}`}
};
const id = new URLSearchParams(location.search).get('id') || '';
let D, L, S, timer = null;
const KEY = 'tofas3c-' + id, KC = {};
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {} };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const fmtT = s => { const h = Math.floor(s/3600), m = Math.floor(s%3600/60), x = s%60; return (h ? h + ':' + String(m).padStart(2,'0') : m) + ':' + String(x).padStart(2,'0'); };
function dec(z){
  const raw = atob(z), key = new TextEncoder().encode('3C-' + id + '-tofas'), b = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) b[i] = raw.charCodeAt(i) ^ key[i % key.length];
  return JSON.parse(new TextDecoder().decode(b));
}
// a "view" item = original question index + option order (null = original order)
function Q(n){ const v = S.V[n], q = D.q[v.i]; return v.p ? Object.assign({}, q, {o: v.p.map(j => q.o[j])}) : q; }
function K(n){
  const v = S.V[n]; if (!(v.i in KC)) KC[v.i] = dec(D.q[v.i].z);
  const k = KC[v.i]; if (!v.p) return k;
  return Object.assign({}, k, {a: v.p.indexOf(k.a), w: v.p.map(j => k.w[j]), r: v.p.map(j => k.r[j])});
}
function fresh(mode, idx, shuf){ const V = idx.map(i => ({i, p: shuf ? shuffle(D.q[i].o.map((_, j) => j)) : null})); return {mode, V, ans: V.map(() => null), locked: V.map(() => false), flags: V.map(() => false), cur: 0, el: 0, done: false}; }

async function init(){
  try { D = JSON.parse(sessionStorage.getItem('tofas3c-x-' + id)); } catch(e) { D = null; }
  const lang = (D && D.lang) ? D.lang : (/-en(-|$)/.test(id) ? 'en' : 'ar'); const r = document.documentElement; r.lang = lang; r.dir = lang === 'ar' ? 'rtl' : 'ltr'; L = T[lang];
  if (!D || !D.q) { $('main').innerHTML = `<div class="qpanel" style="position:static;max-width:560px"><h2 style="margin-top:0">${L.err}</h2><p>${L.need}</p><a class="finish" style="display:inline-block;text-decoration:none" href="../index.html#practical">${L.home}</a></div>`; bar(false); $('timeBox').hidden = true; $('sep').hidden = true; return; }
  document.title = `3C Practice Hub · ${D.subj} · ${D.name}`;
  $('ttl').textContent = D.subj; $('sub').textContent = D.practice ? `${lang==='ar'?'تدريب':'Practice'} ${D.form} · ${D.extra ? (lang==='ar'?'✦ إضافي':'✦ Extra') : (lang==='ar'?'الفصول':'Ch.') + ' \u2066' + D.ch + '\u2069'}` : `${D.name} · ${lang==='ar'?'نموذج':'Form'} ${D.form}`;
  if (D.practice) { L.finish = lang === 'ar' ? 'إنهاء التدريب' : 'Finish practice'; L.retry = lang === 'ar' ? 'تدريب من جديد' : 'Practice again'; L.home = lang === 'ar' ? 'كل التدريبات' : 'All practice sets'; L.sure = lang === 'ar' ? 'إنهاء التدريب؟' : 'Finish this practice?'; }
  $('menuTxt').textContent = L.list; $('backBtn').textContent = L.back; $('nextBtn').textContent = L.next; $('finishBtn').textContent = L.finish; $('laterBtn').textContent = L.later;
  let s = null; try { s = JSON.parse(localStorage.getItem(KEY)); } catch(e) {}
  if (s && !s.done && s.V && s.V.every(v => v.i < D.q.length)) { S = s; start(true); }
  else { S = fresh(D.practice ? 'practice' : 'exam', D.q.map((_, i) => i), false); start(false); }
}
function bar(on){ ['backBtn','nextBtn','finishBtn','laterBtn'].forEach(b => $(b).hidden = !on); }
function chooseMode(){
  bar(false); $('timeBox').hidden = true; $('sep').hidden = true; document.querySelector('.count').hidden = true;
  $('main').innerHTML = `<div class="modes"><h2>${L.modeT}</h2><div class="mgrid">
    <button class="mode" data-mode="exam"><b>${L.examM}</b><span>${L.examD}</span></button>
    <button class="mode" data-mode="practice"><b>${L.pracM}</b><span>${L.pracD}</span></button></div></div>`;
}
function start(resumed){
  bar(true); document.querySelector('.count').hidden = false; $('timeBox').hidden = false; $('sep').hidden = false;
  $('modeTag').textContent = S.mode === 'practice' ? L.practice : S.mode === 'retry' ? L.retryM : ''; $('modeTag').hidden = S.mode === 'exam' || (D.practice && S.mode === 'practice');
  clearInterval(timer); timer = setInterval(() => { if (document.hidden) return; S.el++; tick(); if (S.el % 5 === 0) save(); }, 1000); tick();
  render(); save();
  const n = S.ans.filter(a => a !== null).length;
  if (resumed && n) toast(`${L.resume} (${n}/${S.V.length})`);
}
function toast(m){ const t = document.createElement('div'); t.className = 'toast'; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 3500); }
function tick(){ $('timeVal').textContent = fmtT(S.el); $('timeLbl').textContent = L.left; }

function topHTML(q){
  if (q.top.t === 'web') return `<div class="target">${q.top.v}</div>`;
  const code = q.top.t === 'code';
  return `<div class="target"><pre class="${code?'code':''}">${code ? codeHTML(q.top.v) : esc(q.top.v)}</pre><button class="zoom" data-zoom="top" aria-label="zoom">${ZOOM}</button></div>`;
}
function qPanel(q, n, extra, after){
  const st = S.ans[n] === null ? `<span class="status">${L.not}</span>` : `<span class="status done">${L.done}</span>`;
  return `<section class="qpanel"><div class="qtitle"><h2>${L.q} ${n+1}</h2>${S.done ? '' : st}${q.x?`<span class="xtag">${L.extra}</span>`:''}${extra||''}</div>
    <p class="prompt">${q.p}</p>${q.n && !q.n.includes('اليمين للشمال')?`<p class="note">${q.n}</p>`:''}${topHTML(q)}${after||''}</section>`;
}
function optHTML(q, j, cls, tag){
  const out = q.k === 'out';
  return `<div class="opt ${cls}" role="radio" tabindex="0" aria-checked="${cls.includes('sel')}" data-k="${j}">
    <div class="side"><b>${j+1}</b><span class="radio"></span>${tag||''}</div>
    <div class="optcol"><div class="body"><pre class="${out?'out':''}">${out ? esc(q.o[j]) : codeHTML(q.o[j])}</pre><button class="zoom" data-zoom="${j}" aria-label="zoom">${ZOOM}</button></div></div></div>`;
}
const outBox = t => `<pre class="resbox">${esc(String(t).split(' ⏎ ').join('\n'))}</pre>`;
function explainHTML(q, k, a){
  const exp = q.k === 'prg' ? q.top.v : null;
  const item = (j, mine) => {
    const out = k.r[j];
    const cmp = out ? (exp !== null
      ? `<div class="cmp"><div><span>${L.wanted}</span>${outBox(exp)}</div><div><span>${L.gives(j+1)}</span>${outBox(out)}</div></div>`
      : `<div class="cmp one"><div><span>${L.gives(j+1)}</span>${outBox(out)}</div></div>`) : '';
    return `<div class="xitem ${mine ? 'mine' : ''}"><div class="xh"><b class="xn">${j+1}</b>${L.whyWrong(j+1)}</div><p class="xr">${k.w[j] || L.generic}</p>${cmp}</div>`;
  };
  const others = q.o.map((_, j) => j).filter(j => j !== k.a && j !== a);
  const head = a === k.a ? `<div class="xok">✓ ${L.okMsg(k.a+1)}</div>` : a === null ? `<div class="xskip">${L.skipMsg(k.a+1)}</div>` : `<div class="xbad">✗ ${L.badMsg(a+1, k.a+1)}</div>` + item(a, true);
  return `<div class="xpl"><h3>${L.xTitle}</h3>${head}${others.length ? `<details class="xmore" ontoggle="this.open&&window.dispatchEvent(new Event('resize'))" ${a === k.a ? 'open' : ''}><summary>${L.others(others.length)}</summary>${others.map(j => item(j, false)).join('')}</details>` : ''}</div>`;
}
function markedOpts(q, k, a){
  return q.o.map((_, j) => optHTML(q, j, j === k.a ? 'right' : (j === a ? 'wrong' : ''), j === k.a ? `<small class="otag ok">${L.rightShort}</small>` : j === a ? `<small class="otag bad">${L.yourShort}</small>` : '')).join('');
}
function layout(q){
  const maxLen = Math.max(...q.o.join('\n').split('\n').map(l => l.length));
  return {g: maxLen <= 30 ? 'L-short' : 'L-wide', o: ''};
}
const cw = p => { const w0 = p.style.width, d0 = p.style.display; p.style.width = 'max-content'; p.style.display = 'block'; const w = p.getBoundingClientRect().width; p.style.width = w0; p.style.display = d0; return Math.ceil(w); };
function sizeGrid(g){
  g.style.gridTemplateColumns = '';
  if (innerWidth < 900) return;
  const qp = g.querySelector('.qpanel'), tp = g.querySelector('.target pre'), ops = [...g.querySelectorAll('.opt .body pre')];
  if (!qp || !ops.length) return;
  ops.forEach(p => { p.style.fontSize = ''; p.classList.remove('wrap'); });
  let needQ = 300;
  if (tp) { tp.style.fontSize = ''; tp.classList.remove('wrap'); const ws = tp.style.whiteSpace; tp.style.whiteSpace = 'pre'; needQ = cw(tp) + (qp.clientWidth - tp.clientWidth) + 4; tp.style.whiteSpace = ws; }
  const wv = g.querySelector('.target .browser'); if (wv) needQ = Math.max(needQ, 380);
  const o0 = ops[0].closest('.opt'), ow = Math.max(...ops.map(cw));
  const needO = ow + (o0.clientWidth - ops[0].clientWidth) + 6;
  const gap = parseFloat(getComputedStyle(g).columnGap) || 18, W = g.clientWidth - gap;
  needQ = Math.max(needQ, 280);
  let q, o;
  if (needQ + needO <= W) { o = Math.min(W - needQ, Math.max(needO * 1.3, needO + 120, 380)); q = W - o; }
  else if (needO <= W * 0.7) { o = needO; q = W - o; }
  else { o = W * 0.7; q = W - o; }
  g.style.gridTemplateColumns = `${Math.floor(q)}px ${Math.floor(o)}px`;
}
function fit(){
  requestAnimationFrame(() => {
    document.querySelectorAll('.qgrid').forEach(sizeGrid);
    document.querySelectorAll('.opt .body pre, .target pre, .resbox').forEach(p => {
      if (p.closest('.target') && !p.classList.contains('code')) {
        p.style.fontSize = ''; let fs = parseFloat(getComputedStyle(p).fontSize);
        while (cw(p) > p.clientWidth + 1 && fs > 13) { fs -= 0.5; p.style.fontSize = fs + 'px'; }
        return;
      }
      p.style.fontSize = ''; p.classList.remove('wrap');
      let fs = parseFloat(getComputedStyle(p).fontSize);
      while (p.scrollWidth > p.clientWidth + 1 && fs > 11.5) { fs -= 0.5; p.style.fontSize = fs + 'px'; }
      if (p.scrollWidth > p.clientWidth + 1) p.classList.add('wrap');
    });
  });
}
function render(){
  const n = S.cur, q = Q(n), locked = S.locked[n];
  $('qNow').textContent = n+1; $('qTot').textContent = S.V.length; $('qLbl').textContent = L.q;
  $('backBtn').disabled = n === 0;
  const fl = `<button class="flag ${S.flags[n]?'on':''}" data-flag aria-pressed="${S.flags[n]}">${FLAG}<span>${S.flags[n] ? L.unflag : L.flag}</span></button>`;
  if (locked) {
    const k = K(n), a = S.ans[n];
    const ly = layout(q);
    $('main').innerHTML = `<div class="qgrid review showwhy ${ly.g}">${qPanel(q, n, fl, explainHTML(q, k, a))}<section class="opts ${ly.o}">${markedOpts(q, k, a)}</section></div>`;
  } else {
    const chk = S.mode !== 'exam' && S.ans[n] !== null ? `<button class="finish chk" data-check>${L.check}</button>` : '';
    const ly = layout(q);
    $('main').innerHTML = `<div class="qgrid ${ly.g}">${qPanel(q, n, fl, chk)}<section class="opts ${ly.o}" role="radiogroup">${q.o.map((_, j) => optHTML(q, j, S.ans[n]===j?'sel':'')).join('')}</section></div>`;
  }
  fit();
}
function go(n){ if (n < 0 || n >= S.V.length) return; S.cur = n; save(); render(); window.scrollTo({top:0}); }
function pick(j){ if (S.locked[S.cur]) return; S.ans[S.cur] = j; save(); render(); }
function check(){ S.locked[S.cur] = true; save(); render(); }
function drawer(){
  const done = S.done;
  $('layer').innerHTML = `<div class="shade" data-close><aside class="drawer"><h3>${L.list}</h3><div class="dgrid">${S.V.map((_, n) => {
    let c = S.ans[n] !== null ? 'done' : '';
    if (done || S.locked[n]) c = S.ans[n] === null ? '' : (S.ans[n] === K(n).a ? 'ok' : 'bad');
    if (!done && n === S.cur) c += ' cur';
    if (S.flags[n]) c += ' fl';
    return `<button data-go="${n}" class="${c}">${n+1}</button>`; }).join('')}</div>
    <div class="legend"><span><i style="background:#1b5fa8"></i>${L.answered}</span><span><i style="border:1.5px solid #c9ced8"></i>${L.noans}</span><span><i style="background:#f5b301"></i>${L.flagged}</span>${S.mode!=='exam'||done?`<span><i style="background:var(--ok)"></i>${L.correct}</span><span><i style="background:var(--bad)"></i>${L.wrong}</span>`:''}</div>
    <div class="row" style="margin-top:16px"><button class="btn light" data-close>${L.close}</button></div></aside></div>`;
  $('layer').hidden = false;
}
function confirmFinish(){
  const n = S.ans.filter(a => a === null).length, f = S.flags.filter(Boolean).length;
  $('layer').innerHTML = `<div class="shade" data-close><div class="modal"><h3>${L.sure}</h3><p>${L.unans(n)}${L.flagsLeft(f)}</p><div class="row"><button class="btn" id="yes">${L.yes}</button><button class="btn light" data-close>${L.no}</button></div></div></div>`;
  $('layer').hidden = false; $('yes').focus();
}
function zoom(n, which){
  const q = Q(n); let txt, rtl = false;
  if (which === 'top') { txt = q.top.v; rtl = q.top.t === 'text' && D.lang === 'ar'; } else { txt = q.o[+which]; rtl = q.k === 'out' && D.lang === 'ar'; }
  $('layer').innerHTML = `<div class="shade" data-close><div class="zoomed"><pre class="${rtl?'rtl':''}">${rtl ? esc(txt) : codeHTML(txt)}</pre><div class="row" style="margin-top:14px"><button class="btn light" data-close>${L.close}</button></div></div></div>`;
  $('layer').hidden = false;
}
function submit(){
  clearInterval(timer); S.done = true; $('layer').hidden = true; save();
  try { localStorage.removeItem(KEY); } catch(e) {}
  bar(false); $('timeBox').hidden = true; $('sep').hidden = true;
  S.K = S.V.map((_, n) => K(n)); S.res = S.K.map((k, n) => S.ans[n] === k.a);
  if (S.mode !== 'retry') { try { const sc = S.res.filter(Boolean).length, b = +(localStorage.getItem('tofas3c-best-' + id) || -1); if (sc > b) localStorage.setItem('tofas3c-best-' + id, sc); } catch(e) {} }
  $('qLbl').textContent = L.res; $('qNow').textContent = S.res.filter(Boolean).length; $('qTot').textContent = S.V.length;
  showResult('all'); window.scrollTo({top:0});
}
const GROUPS = [
  [/html|css|صور|صورة|كلاس|class|font|ألوان|color|عنوان|heading|رابط|link|قائمة نقطية|list item|<|تعليقات في/i, ['HTML و CSS', 'HTML and CSS']],
  [/دال|دوال|return|def|function/i, ['الدوال', 'Functions']],
  [/math|random|عشوائ|round|floor|max|min/i, ['Math والأرقام العشوائية', 'Math and random']],
  [/مصفوف|قوائم|قائمة|array|list|numpy|push|pop|append|insert|remove|includes|indexof|sort|length|len/i, ['المصفوفات والقوائم', 'Arrays and lists']],
  [/for|while|حلق|تكرار|عدّ|العد|مجموع|متوسط|continue|break|loop|count|total|average/i, ['الحلقات (for و while)', 'Loops (for and while)']],
  [/if|else|switch|match|case|شرط|شروط|مقارن|منطقي|not|!|bool|==|&&|\|\||and|or/i, ['الشروط والمقارنات', 'Conditions and comparisons']],
  [/typeof|type|number|string|str|متغير|نوع|أنواع|variable|const|let|%|باقي/i, ['المتغيرات وأنواع البيانات', 'Variables and data types']],
];
function groupOf(tp){
  const d = document.createElement('div'); d.innerHTML = tp || ''; const t = d.textContent;
  for (const [re, nm] of GROUPS) if (re.test(t)) return nm[D.lang === 'ar' ? 0 : 1];
  return D.lang === 'ar' ? 'النصوص والطباعة' : 'Text and output';
}
function topics(){
  const m = new Map();
  S.K.forEach((k, n) => { const t = groupOf(k.tp); const e = m.get(t) || {t, ok: 0, n: 0}; e.n++; if (S.res[n]) e.ok++; m.set(t, e); });
  return [...m.values()].sort((a, b) => a.ok/a.n - b.ok/b.n || b.n - a.n);
}
function showResult(filter){
  const n = S.V.length, sc = S.res.filter(Boolean).length, pct = Math.round(sc*100/n);
  const C = 2*Math.PI*62, col = pct>=65?'#3ddc84':pct>=50?'#f5b301':'#ff6b6b';
  const wrongIdx = S.V.map((v, k) => k).filter(k => !S.res[k]);
  const wrong = S.ans.filter((a, k) => a !== null && !S.res[k]).length, skip = S.ans.filter(a => a === null).length;
  const tps = topics(), weak = tps.filter(t => t.ok/t.n < 0.6);
  const items = S.V.map((_, k) => {
    const q = Q(k), kk = S.K[k], a = S.ans[k], st = a === null ? 'skip' : (a === kk.a ? 'ok' : 'bad');
    if (filter === 'wrong' && st === 'ok') return '';
    const btn = `<button class="explain" data-why="${k}">${st === 'ok' ? L.explain : L.hide}</button>`;
    return `<article class="rq" id="rq${k}"><p class="rhead"><span>${L.q} ${k+1}</span><span class="pill ${st}">${st==='ok'?L.correct:st==='bad'?L.wrong:L.skip}</span><span class="pill lv">${kk.l}${kk.tp?' · '+kk.tp:''}</span>${S.flags[k]?`<span class="pill fl">${L.flagged}</span>`:''}</p>
      <div class="qgrid review ${st!=='ok'?'showwhy':''} ${layout(q).g}" id="g${k}">${qPanel(q, k, btn, explainHTML(q, kk, a))}<section class="opts ${layout(q).o}">${markedOpts(q, kk, a)}</section></div></article>`;
  }).join('');
  let name = ''; try { name = localStorage.getItem('tofas3c-name') || ''; } catch(e) {}
  $('main').innerHTML = `
  <div class="score"><svg viewBox="0 0 150 150"><circle cx="75" cy="75" r="62" fill="none" stroke="#ffffff26" stroke-width="13"/><circle cx="75" cy="75" r="62" fill="none" stroke="${col}" stroke-width="13" stroke-linecap="round" stroke-dasharray="${C*pct/100} ${C}" transform="rotate(-90 75 75)"/><text x="75" y="72" text-anchor="middle" fill="#fff" font-size="32" font-weight="700">${sc}/${n}</text><text x="75" y="100" text-anchor="middle" fill="#cfe3ea" font-size="18">${pct}%</text></svg>
  <div><h2>${S.mode === 'retry' ? L.retryTitle : L.res}</h2><p style="font-size:20px;margin:2px 0">⏱ ${L.time} <b>${fmtT(S.el)}</b></p><p>${L.msg(pct)}</p><div class="stats"><span>${L.correct}: ${sc}</span><span>${L.wrong}: ${wrong}</span><span>${L.skip}: ${skip}</span></div>
  <div class="row" style="display:flex;gap:10px;flex-wrap:wrap">${wrongIdx.length ? `<button class="finish" id="redo">${L.redo(wrongIdx.length)}</button>` : ''}<button class="later" id="retry">${L.retry}</button><a class="arrow back" style="text-decoration:none" href="../index.html#practical">${L.home}</a></div></div></div>
  <div class="rgrid">
    <section class="card2"><h3>${L.weakT}</h3><p class="small">${L.weakHint}</p><div class="tlist">${tps.map(t => { const p = Math.round(t.ok*100/t.n), w = t.ok/t.n < 0.6;
      return `<div class="trow ${w?'weak':''}"><span class="tn">${esc(t.t)}</span><span class="tb"><i style="width:${p}%"></i></span><span class="tv">${t.ok}/${t.n}</span><span class="tt">${w ? L.review : L.good}</span></div>`; }).join('')}</div></section>
    <section class="card2"><h3>${L.share}</h3><input class="nm" id="nm" placeholder="${L.namePh}" value="${esc(name)}" maxlength="40">
      <div class="row" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px"><button class="btn" id="copyRes">${L.copy}</button><a class="btn wa" id="waRes" target="_blank" rel="noopener">${L.wa}</a></div>
      <pre class="rtxt" id="rtxt"></pre>${wrongIdx.length ? `<p class="small" style="margin-top:10px">${L.redoNote}</p>` : ''}</section>
  </div>
  <div class="filters"><button data-f="all" class="${filter==='all'?'on':''}">${L.all}</button><button data-f="wrong" class="${filter==='wrong'?'on':''}">${L.onlyWrong}</button></div>${items}`;
  fit();
  S.weakTxt = weak.map(t => t.t).slice(0, 4).join(D.lang === 'ar' ? '، ' : ', ');
  updShare();
}
function shareText(){
  const n = S.V.length, sc = S.res.filter(Boolean).length;
  return L.rt({name: ($('nm') && $('nm').value.trim()) || '', exam: D.practice ? `${D.subj} · ${D.name} · ${D.lang==='ar'?'تدريب':'Practice'} ${D.form} (${D.extra ? (D.lang==='ar'?'إضافي':'Extra') : (D.lang==='ar'?'الفصول':'Ch.') + ' \u2066' + D.ch + '\u2069'})` : `${D.subj} · ${D.name} · ${D.lang==='ar'?'نموذج':'Form'} ${D.form}${S.mode==='retry'?' · '+L.retryM:S.mode==='practice'?' · '+L.practice:''}`, sc, n, pct: Math.round(sc*100/n), time: fmtT(S.el), weak: S.weakTxt});
}
function updShare(){ const t = shareText(); $('rtxt').textContent = t; $('waRes').href = 'https://wa.me/?text=' + encodeURIComponent(t); }
// events
$('menuBtn').addEventListener('click', () => { if (D && S) drawer(); });
$('backBtn').addEventListener('click', () => go(S.cur - 1));
$('nextBtn').addEventListener('click', () => S.cur < S.V.length - 1 ? go(S.cur + 1) : confirmFinish());
$('finishBtn').addEventListener('click', confirmFinish);
$('laterBtn').addEventListener('click', () => { save(); location.href = '../index.html#practical'; });
document.addEventListener('visibilitychange', () => { if (document.hidden && S && !S.done) save(); });
window.addEventListener('pagehide', () => { if (S && !S.done) save(); });
$('main').addEventListener('input', e => { if (e.target.id === 'nm') { try { localStorage.setItem('tofas3c-name', e.target.value); } catch(err) {} updShare(); } });
$('main').addEventListener('click', async e => {
  const md = e.target.closest('[data-mode]'); if (md) { S = fresh(md.dataset.mode, D.q.map((_, i) => i), false); start(false); return; }
  const z = e.target.closest('[data-zoom]'); if (z) { e.stopPropagation(); const art = z.closest('.rq'); zoom(art ? +art.id.slice(2) : S.cur, z.dataset.zoom); return; }
  if (e.target.closest('[data-flag]')) { S.flags[S.cur] = !S.flags[S.cur]; save(); render(); return; }
  if (e.target.closest('[data-check]')) { check(); return; }
  const w = e.target.closest('[data-why]'); if (w) { const g = $('g' + w.dataset.why); g.classList.toggle('showwhy'); w.textContent = g.classList.contains('showwhy') ? L.hide : L.explain; fit(); return; }
  const f = e.target.closest('[data-f]'); if (f) { showResult(f.dataset.f); return; }
  if (e.target.id === 'redo') { const idx = S.V.map((v, k) => k).filter(k => !S.res[k]).map(k => S.V[k].i); S = fresh('retry', idx, true); start(false); window.scrollTo({top:0}); return; }
  if (e.target.id === 'retry') { S = fresh(D.practice ? 'practice' : 'exam', D.q.map((_, i) => i), true); start(false); window.scrollTo({top:0}); return; }
  if (e.target.id === 'copyRes') { const t = shareText(); try { await navigator.clipboard.writeText(t); } catch(err) { const r = document.createRange(); r.selectNodeContents($('rtxt')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); document.execCommand && document.execCommand('copy'); } toast(L.copied); return; }
  const o = e.target.closest('.opt'); if (o && !S.done) pick(+o.dataset.k);
});
$('main').addEventListener('keydown', e => { const o = e.target.closest('.opt'); if (o && !S.done && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(+o.dataset.k); } });
$('layer').addEventListener('click', e => {
  const g = e.target.closest('[data-go]');
  if (g) { const k = +g.dataset.go; $('layer').hidden = true; if (S.done) { let el = $('rq' + k); if (!el) { showResult('all'); el = $('rq' + k); } el.scrollIntoView(); } else go(k); return; }
  if (e.target.id === 'yes') { submit(); return; }
  if (e.target.hasAttribute('data-close')) $('layer').hidden = true;
});
document.addEventListener('keydown', e => {
  if (!$('layer').hidden) { if (e.key === 'Escape') $('layer').hidden = true; return; }
  if (!D || !S || S.done || e.target.tagName === 'INPUT') return;
  if (/^[1-4]$/.test(e.key) && +e.key <= Q(S.cur).o.length) pick(+e.key - 1);
  const fwd = D.lang === 'ar' ? 'ArrowLeft' : 'ArrowRight', bk = D.lang === 'ar' ? 'ArrowRight' : 'ArrowLeft';
  if (e.key === fwd) go(S.cur + 1); if (e.key === bk) go(S.cur - 1);
});
window.addEventListener('resize', () => { clearTimeout(window.__f); window.__f = setTimeout(fit, 150); });
if (document.fonts) document.fonts.ready.then(fit);
init();
}
