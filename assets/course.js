/* HUSTLE ACADEMY — course engine */
let COURSE = null;
let COURSE_KEY = 'seo';
let CURRENT = 0;
let PROGRESS = {}; // { moduleId: {done:bool, checks:{}} }

function storageKey(){ return 'hustle-academy-'+COURSE_KEY; }
function posKey(){ return 'hustle-academy-pos-'+COURSE_KEY; }

function loadProgress(){
  try { PROGRESS = JSON.parse(localStorage.getItem(storageKey())||'{}'); } catch(e){ PROGRESS = {}; }
  const pos = parseInt(localStorage.getItem(posKey())||'0',10);
  CURRENT = isNaN(pos)?0:Math.max(0,Math.min(pos,COURSE.length-1));
}
function saveProgress(){
  localStorage.setItem(storageKey(), JSON.stringify(PROGRESS));
  localStorage.setItem(posKey(), String(CURRENT));
}

function renderSidebar(){
  const nav = document.getElementById('moduleNav');
  nav.innerHTML = '';
  COURSE.forEach((m, i) => {
    const done = PROGRESS[m.id]?.done;
    const btn = document.createElement('button');
    btn.className = 'mod-item' + (i===CURRENT?' active':'') + (done?' done':'');
    btn.innerHTML = `
      <span class="mod-dot">${done?'✓':String(i+1).padStart(2,'0')}</span>
      <span class="mod-label">${m.title}</span>
    `;
    btn.addEventListener('click', () => goTo(i));
    nav.appendChild(btn);
  });
  updateProgressBar();
}
function updateProgressBar(){
  const doneCount = COURSE.filter(m => PROGRESS[m.id]?.done).length;
  const pct = Math.round((doneCount/COURSE.length)*100);
  document.getElementById('progPct').textContent = pct+'%';
  document.getElementById('progDone').textContent = doneCount;
  document.getElementById('progFill').style.width = pct+'%';
}

function renderModule(){
  const m = COURSE[CURRENT];
  document.getElementById('crumb').textContent = m.title;
  document.getElementById('footN').textContent = `Módulo ${CURRENT+1} de ${COURSE.length}`;
  document.getElementById('prevBtn').disabled = CURRENT===0;
  document.getElementById('nextBtn').disabled = CURRENT===COURSE.length-1;
  const content = document.getElementById('content');
  content.innerHTML = m.html;
  content.scrollTop = 0;
  window.scrollTo(0,0);
  // init interactive widgets present in the module
  initChecklists();
  initCalcs();
  // update check button
  const cb = document.getElementById('checkBtn');
  if (PROGRESS[m.id]?.done) cb.classList.add('done'); else cb.classList.remove('done');
  renderSidebar();
  saveProgress();
}
function goTo(i){
  if (i<0||i>=COURSE.length) return;
  CURRENT = i;
  renderModule();
  if (window.innerWidth<=900) document.getElementById('sidebar').classList.remove('open');
}

/* Checklists with persistent state */
function initChecklists(){
  const lists = document.querySelectorAll('.checklist');
  lists.forEach(list => {
    const listId = list.dataset.id;
    const mId = COURSE[CURRENT].id;
    if (!PROGRESS[mId]) PROGRESS[mId] = {};
    if (!PROGRESS[mId].checks) PROGRESS[mId].checks = {};
    const state = PROGRESS[mId].checks[listId] || {};
    const items = list.querySelectorAll('.cl-item');
    items.forEach((it, idx) => {
      const key = it.dataset.key || String(idx);
      if (state[key]) it.classList.add('checked');
      it.addEventListener('click', () => {
        it.classList.toggle('checked');
        state[key] = it.classList.contains('checked');
        PROGRESS[mId].checks[listId] = state;
        saveProgress();
        updateChecklistCount(list);
      });
    });
    updateChecklistCount(list);
  });
}
function updateChecklistCount(list){
  const total = list.querySelectorAll('.cl-item').length;
  const done = list.querySelectorAll('.cl-item.checked').length;
  const el = list.querySelector('.cl-count b');
  if (el){ el.textContent = done; }
  const tot = list.querySelector('.cl-count .tot');
  if (tot){ tot.textContent = total; }
}

/* Calculators */
function initCalcs(){
  document.querySelectorAll('.calc').forEach(calc => {
    const type = calc.dataset.calc;
    const update = () => runCalc(calc, type);
    calc.querySelectorAll('input').forEach(i => i.addEventListener('input', update));
    update();
  });
}
function fmt(n, d=0){
  if (!isFinite(n)||isNaN(n)) return '—';
  return n.toLocaleString('es-ES', {minimumFractionDigits:d, maximumFractionDigits:d});
}
function runCalc(calc, type){
  const val = id => parseFloat(calc.querySelector('input[name="'+id+'"]').value) || 0;
  const set = (id, v) => { const el = calc.querySelector('[data-out="'+id+'"]'); if (el) el.textContent = v; };
  if (type==='seo-roi'){
    const visits = val('visits');
    const conv = val('conv')/100;
    const ticket = val('ticket');
    const cost = val('cost');
    const monthly = visits*conv*ticket;
    const annual = monthly*12;
    const roi = cost>0?((annual-cost*12)/(cost*12))*100:0;
    set('clients', fmt(visits*conv,0));
    set('monthly', fmt(monthly,0)+' €');
    set('annual', fmt(annual,0)+' €');
    set('roi', fmt(roi,0)+'%');
  } else if (type==='keyword-value'){
    const searches = val('searches');
    const ctr = val('ctr')/100;
    const cpc = val('cpc');
    const value = searches*ctr*cpc;
    set('clicks', fmt(searches*ctr,0));
    set('value', fmt(value,0)+' €');
    set('annual', fmt(value*12,0)+' €');
  } else if (type==='cpa'){
    const spend = val('spend');
    const imps = val('imps');
    const ctr = val('ctr')/100;
    const cvr = val('cvr')/100;
    const clicks = imps*ctr;
    const cpc = clicks>0?spend/clicks:0;
    const convs = clicks*cvr;
    const cpa = convs>0?spend/convs:0;
    set('clicks', fmt(clicks,0));
    set('cpc', fmt(cpc,2)+' €');
    set('convs', fmt(convs,0));
    set('cpa', fmt(cpa,2)+' €');
  } else if (type==='meta-roas'){
    const spend = val('spend');
    const cpa = val('cpa');
    const ticket = val('ticket');
    const ltv = val('ltv');
    const convs = cpa>0?spend/cpa:0;
    const revenue = convs*ticket;
    const ltv_rev = convs*ltv;
    const roas = spend>0?revenue/spend:0;
    const roas_ltv = spend>0?ltv_rev/spend:0;
    set('convs', fmt(convs,0));
    set('revenue', fmt(revenue,0)+' €');
    set('roas', fmt(roas,2)+'x');
    set('ltv_rev', fmt(ltv_rev,0)+' €');
    set('roas_ltv', fmt(roas_ltv,2)+'x');
    set('profit', fmt(ltv_rev-spend,0)+' €');
  } else if (type==='budget'){
    const target = val('target');
    const cpa = val('cpa');
    const days = val('days');
    const total = target*cpa;
    const daily = days>0?total/days:0;
    set('total', fmt(total,0)+' €');
    set('daily', fmt(daily,2)+' €');
    set('weekly', fmt(daily*7,0)+' €');
  }
}

function toggleDone(){
  const m = COURSE[CURRENT];
  if (!PROGRESS[m.id]) PROGRESS[m.id] = {};
  PROGRESS[m.id].done = !PROGRESS[m.id].done;
  document.getElementById('checkBtn').classList.toggle('done');
  renderSidebar();
  saveProgress();
}

function initCourse(modules, key){
  COURSE = modules;
  COURSE_KEY = key || 'seo';
  loadProgress();
  renderSidebar();
  renderModule();
  document.getElementById('prevBtn').addEventListener('click', () => goTo(CURRENT-1));
  document.getElementById('nextBtn').addEventListener('click', () => goTo(CURRENT+1));
  document.getElementById('checkBtn').addEventListener('click', toggleDone);
  document.getElementById('menuBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('open');
  });
  document.getElementById('resetBtn').addEventListener('click', () => {
    if (confirm('¿Reiniciar todo tu progreso en este curso?')){
      PROGRESS = {};
      CURRENT = 0;
      saveProgress();
      renderModule();
    }
  });
  document.addEventListener('keydown', e => {
    if (e.target.matches('input,textarea')) return;
    if (e.key==='ArrowRight') goTo(CURRENT+1);
    if (e.key==='ArrowLeft') goTo(CURRENT-1);
  });
}
