// Keep this list the same as CHARACTER_FOLDERS in script.js
const CHARACTER_FOLDERS = [
	"natasha",
	"katie",
];

window._characterRegistry = window._characterRegistry || [];
window.registerCharacter = function (c) {
  if (!c.id || !c.name) return console.warn("Invalid character registration", c);
  if (!window._characterRegistry.some(x => x.id === c.id)) window._characterRegistry.push(c);
};

const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const prettify = k => k.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
const GROUPS = { physical: 'Physical attributes', magical: 'Magical attributes' };

let chars = [], mainId = null, cmpId = null, limitBreak = false;

function mediaPath(c, p) {
  if (!p) return null;
  return /^(https?:|\/)/.test(p) ? p : `./characters/${c.id}/images/${p}`;
}
function avatarHtml(c) {
  const src = mediaPath(c, c.avatar), ini = esc(c.initials || c.name.slice(0, 2).toUpperCase());
  return src ? `<img src="${esc(src)}" alt="" onerror="this.outerHTML='${ini}'">` : ini;
}
const hasLB = c => !!c.combat?.limitBreaker;
const modeData = (c, lb) => (lb && hasLB(c)) ? c.combat.limitBreaker : c.combat.normal || {};

function formatDuration(d) {
  if (d == null || d === '') return '—';
  if (typeof d === 'string') return d;
  const m = Math.floor(d / 60), s = d % 60;
  if (m && s) return `${m}m ${s}s`;
  return m ? `${m}m` : `${s}s`;
}

// One shared scale for every character so bars are comparable. Grows past 100 if a value needs it.
function scaleMax() {
  let max = 100;
  chars.forEach(c => ['normal', 'limitBreaker'].forEach(m => {
    const d = c.combat[m]; if (!d) return;
    Object.keys(GROUPS).forEach(g => Object.values(d[g] || {}).forEach(v => { if (v > max) max = v; }));
  }));
  return Math.ceil(max / 10) * 10;
}

function statKeys(g) {
  const keys = [];
  chars.forEach(c => ['normal', 'limitBreaker'].forEach(m => {
    Object.keys(c.combat[m]?.[g] || {}).forEach(k => { if (!keys.includes(k)) keys.push(k); });
  }));
  return keys;
}

function renderPickers() {
  const btn = (c, kind) => `<button class="pick ${kind}" data-id="${esc(c.id)}"><span class="pick-av">${avatarHtml(c)}</span>${esc(c.name)}</button>`;
  $('primary-list').innerHTML = chars.map(c => btn(c, 'main')).join('');
  $('compare-list').innerHTML = `<button class="pick cmp" data-id=""><span class="pick-av">–</span>None</button>` +
    chars.filter(c => c.id !== mainId).map(c => btn(c, 'cmp')).join('');
  document.querySelectorAll('#primary-list .pick').forEach(b => {
    b.classList.toggle('active', b.dataset.id === mainId);
    b.onclick = () => { mainId = b.dataset.id; if (cmpId === mainId) cmpId = null; render(); };
  });
  document.querySelectorAll('#compare-list .pick').forEach(b => {
    b.classList.toggle('active', (b.dataset.id || null) === cmpId);
    b.onclick = () => { cmpId = b.dataset.id || null; render(); };
  });
}

function statRow(key, g, a, b, max) {
  const av = modeData(a, limitBreak)[g]?.[key];
  const base = a.combat.normal?.[g]?.[key];
  const bv = b ? modeData(b, limitBreak)[g]?.[key] : undefined;
  const pct = v => Math.min(100, (v / max) * 100);
  const showTick = limitBreak && hasLB(a) && base != null && av != null && av !== base;
  const delta = (b && av != null && bv != null) ? av - bv : null;
  return `<div class="stat">
    <div class="stat-top">
      <span class="stat-name">${esc(prettify(key))}</span>
      <span class="stat-nums">
        <span class="a">${av ?? '—'}/${max}</span>
        ${showTick ? `<span class="up">+${av - base} from base</span>` : ''}
        ${b ? `<span class="b">${bv ?? '—'}</span>` : ''}
        ${delta != null ? `<span class="delta ${delta > 0 ? 'pos' : delta < 0 ? 'neg' : ''}">${delta > 0 ? '+' : ''}${delta}</span>` : ''}
      </span>
    </div>
    <div class="bar"><div class="fill" style="width:${av != null ? pct(av) : 0}%"></div>
      ${showTick ? `<div class="base-tick" style="left:${pct(base)}%" title="Normal: ${base}"></div>` : ''}
      ${max > 100 ? `<div class="mark-100" style="left:${pct(100)}%"></div>` : ''}
    </div>
    ${b ? `<div class="bar thin b"><div class="fill" style="width:${bv != null ? pct(bv) : 0}%"></div></div>` : ''}
  </div>`;
}

const sumGroup = (c, g) => Object.values(modeData(c, limitBreak)[g] || {}).reduce((s, v) => s + v, 0);

function render() {
  if (!chars.length) { $('stats-empty').hidden = false; $('stats-view').hidden = true; return; }
  $('stats-empty').hidden = true; $('stats-view').hidden = false;

  const a = chars.find(c => c.id === mainId), b = chars.find(c => c.id === cmpId) || null;
  if (limitBreak && !hasLB(a)) limitBreak = false;
  const max = scaleMax();
  document.getElementById('app').classList.toggle('lb', limitBreak);

  const cb = a.combat, ov = a.overview || {};
  $('sheet-avatar').innerHTML = avatarHtml(a);
  $('sheet-name').textContent = a.name;
  $('sheet-class').textContent = cb.classification || ov.occupation || '';
  const facts = [[cb.age ?? ov.age, 'Age'], [cb.height ?? ov.height, 'Height'], [(limitBreak && cb.limitBreaker?.rank) || cb.rank, 'Rank']]
    .filter(f => f[0] != null && f[0] !== '');
  $('sheet-facts').innerHTML = facts.map(f => `<div class="fact"><b>${esc(f[0])}</b><span>${f[1]}</span></div>`).join('');

  const t = $('lb-toggle');
  t.setAttribute('aria-pressed', limitBreak);
  t.disabled = !hasLB(a);
  t.title = hasLB(a) ? '' : `${a.name} has no Limit Breaker data`;
  $('lb-banner').hidden = !limitBreak;
  if (limitBreak) {
    $('lb-duration').textContent = formatDuration(cb.limitBreaker.duration);
    $('lb-note').textContent = cb.limitBreaker.note || '';
  }

  $('legend').innerHTML = `<span><i style="background:linear-gradient(90deg,var(--accent),var(--accent2))"></i>${esc(a.name)}${limitBreak ? ' (Limit Breaker)' : ''}</span>` +
    (b ? `<span><i style="background:var(--cmp)"></i>${esc(b.name)}${limitBreak && hasLB(b) ? ' (Limit Breaker)' : ''}${limitBreak && !hasLB(b) ? ' (normal, no Limit Breaker)' : ''}</span>` : '') +
    (limitBreak ? `<span><i style="background:#fff;width:2px"></i>Normal value</span>` : '');

  $('groups').innerHTML = Object.entries(GROUPS).map(([g, title]) => {
    const keys = statKeys(g).filter(k => modeData(a, limitBreak)[g]?.[k] != null);
    return keys.length ? `<section class="group"><h2>${title}</h2>${keys.map(k => statRow(k, g, a, b, max)).join('')}</section>` : '';
  }).join('');

  const tot = (c, cls) => Object.keys(GROUPS).map(g => `<div class="total ${cls}"><b>${sumGroup(c, g)}</b>${esc(c.name)} · ${GROUPS[g].split(' ')[0]} total</div>`).join('');
  $('total-box').innerHTML = tot(a, '') + (b ? tot(b, 'b') : '');
  renderPickers();
}

$('lb-toggle').addEventListener('click', () => { limitBreak = !limitBreak; render(); });

function boot() {
  chars = window._characterRegistry.filter(c => c.combat);
  mainId = chars[0]?.id || null;
  render();
}
let pending = CHARACTER_FOLDERS.length;
if (!pending) boot();
CHARACTER_FOLDERS.forEach(f => {
  const s = document.createElement('script');
  s.src = `./characters/${f}/data.js`;
  s.onload = s.onerror = () => { if (--pending === 0) boot(); };
  document.head.appendChild(s);
});