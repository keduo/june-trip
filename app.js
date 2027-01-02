{
const $ = id => document.getElementById(id);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cash = n => '$' + Math.round(n).toLocaleString('en-CA');
const num = (v, d = 0) => { const n = parseFloat(v); return Number.isFinite(n) ? n : d; };
const KEY = 'june-trip-v1';
const wide = matchMedia('(min-width:1000px)');
const calm = matchMedia('(prefers-reduced-motion:reduce)');

/* ---------- state: only what the family changed ----------
   settings: {budget, levels:{id:n}, must:{id:bool}, crits:[{id,name}]}
   trips: {id: {f, s, cost:{}, rate:{}, hidden, own:{name}, h, st, tz, made}}   made = a trip Claude created, see ask.js */
const blank = () => ({ settings: {}, trips: {} });
let state = blank();
try { state = { ...blank(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch {}
let all = false, compare = [], open = null, tab = 'costs', past = [];

const budget = () => state.settings.budget || BUDGET;
const crits = () => [...CRITERIA, ...(state.settings.crits || []).map(c => ({ ...c, level: 2, own: true }))]
  .map(c => ({ ...c, level: state.settings.levels?.[c.id] ?? c.level, must: state.settings.must?.[c.id] ?? !!c.must }));
const ownTrip = (id, o) => ({
  id, name: o.own.name || 'New trip', country: '', style: 'Your own trip', art: 'custom', own: true, tz: 0,
  best: '', catch: '', flights: [{ id: 'own', n: 'Your flight', p: 700, h: 8, s: 1 }], stays: [{ id: 'own', n: 'Your stay', p: 3000 }],
  cost: { food: [1200, 'Your estimate'], act: [350, 'Your estimate'], local: [500, 'Your estimate'], extra: [300, 'Your estimate'] },
  rate: {}, why: {}, visits: [],
});
/* ---------- photos: 0 is the place, 1 to 3 are the things to see ---------- */
const photos = t => { const p = PHOTOS[t.art] || PHOTOS.custom; return !t.made ? p : t.like ? p.slice(0, 1) : [{ ...p[0], name: 'No photo yet' }]; };
const img = (p, small, alt = '', now) => `<img src="photos/${p.f}${small ? '-s' : ''}.webp" alt="${esc(alt)}" width="${small ? 480 : 1200}" height="${small ? 320 : 800}"${now ? '' : ' loading="lazy"'}>`;
const credit = p => `<a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}, ${esc(p.lic)}</a>`;
// redraw, but keep the photos already on screen so they never blink
function fill(el, html) {
  const old = new Map([...el.querySelectorAll('img')].map(i => [i.getAttribute('src'), i]));
  el.innerHTML = html;
  el.querySelectorAll('img').forEach(i => { const o = old.get(i.getAttribute('src')); if (o) { old.delete(i.getAttribute('src')); i.replaceWith(o); } });
}
function gallery(t) {
  const ps = photos(t);
  return `<div class="gal"><div class="reel" id="reel" data-t="${esc(t.id)}" tabindex="0" role="group" aria-label="Photos of ${esc(t.name)}">${ps.map((p, i) => `<figure>${img(p, 0, p.alt, !i)}<figcaption><b>${esc(p.name)}</b><span>Photo: ${credit(p)}</span></figcaption></figure>`).join('')}</div>
    ${ps.length > 1 ? '<button class="nav" data-slide="-1" aria-label="Previous photo">‹</button><button class="nav" data-slide="1" aria-label="Next photo">›</button>' : ''}</div>`;
}
const reelAt = () => Math.round($('reel').scrollLeft / $('reel').clientWidth);
const slide = n => { const r = $('reel'), c = r.children.length; r.scrollTo({ left: (n + c) % c * r.clientWidth, behavior: calm.matches ? 'auto' : 'smooth' }); };
const allTrips = () => [...TRIPS, ...Object.entries(state.trips).filter(([, o]) => o.own || o.made).map(([id, o]) => o.made ? madeTrip(id, o.made) : ownTrip(id, o))];
const trip = id => allTrips().find(t => t.id === id);
const ev = t => evaluate(t, state.trips[t.id], crits(), budget());
const ranked = () => allTrips().filter(t => !state.trips[t.id]?.hidden).map(t => ({ t, e: ev(t) }))
  .sort((a, b) => (a.e.fails.length > 0) - (b.e.fails.length > 0) || b.e.score - a.e.score || a.e.total - b.e.total);

/* ---------- saving: this browser at once, then the shared copy ---------- */
let db = null, ready = false, busy = false, timer;
const dirty = new Set();
const say = t => $('saved').textContent = t;
function save(...keys) {
  keys.forEach(k => dirty.add(k));
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
  if (!db) say('Changes are saved in this browser.');
  clearTimeout(timer); timer = setTimeout(push, 500);
}
async function push() {
  if (!db || !ready || busy || !dirty.size) return;
  busy = true; say('Saving…');
  const keys = [...dirty]; dirty.clear();
  try {
    for (const k of keys) {
      const ref = k === 'settings' ? db.doc('plan/settings') : db.doc('trips/' + k);
      const body = k === 'settings' ? state.settings : state.trips[k];
      if (body && Object.keys(body).length) await ref.set(JSON.parse(JSON.stringify(body))); else await ref.delete();
    }
    say('All changes saved.');
  } catch (e) {
    if (e?.code === 'invalid_argument') say('You can try things here, but only people who can edit this page can save.');
    else { keys.forEach(k => dirty.add(k)); say('Not saved online yet. Your changes are kept in this browser.'); if (e?.code === 'unavailable') setTimeout(push, 5000 + Math.random() * 3000); }
  }
  busy = false;
  if (dirty.size && ![...dirty].every(k => keys.includes(k))) push();
}
const mix = (far, near) => ({ ...far, ...near, ...Object.fromEntries(['levels', 'must', 'cost', 'rate'].filter(k => far?.[k] || near?.[k]).map(k => [k, { ...far?.[k], ...near?.[k] }])) });
async function connect() {
  db = await window.claude?.use?.('db').catch(() => null) || null;
  if (!db) return;
  let a = false, b = false;
  const late = setTimeout(() => say('Can’t reach the saved copy yet. Your changes are kept in this browser.'), 10000);
  const got = () => {
    if (a && b && !ready) { ready = true; clearTimeout(late); say(dirty.size ? 'Saving…' : 'Changes save automatically.'); push(); }
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {}
    refresh();
  };
  const fail = () => { clearTimeout(late); db = null; say('Changes are saved in this browser only.'); };
  db.doc('plan/settings').onSnapshot(s => {
    if (s.metadata.fromCache || s.metadata.hasPendingWrites) return;
    const far = structuredClone(s.data() || {});
    state.settings = !dirty.has('settings') ? far : ready ? state.settings : mix(far, state.settings);
    a = true; got();
  }, fail);
  db.collection('trips').onSnapshot(q => {
    if (q.metadata.fromCache || q.metadata.hasPendingWrites) return;
    const far = Object.fromEntries(q.docs.map(d => [d.id, structuredClone(d.data())]));
    for (const k of dirty) if (k !== 'settings') { if (state.trips[k]) far[k] = ready ? state.trips[k] : mix(far[k], state.trips[k]); else delete far[k]; }
    state.trips = far;
    b = true; got();
  }, fail);
}

/* ---------- changing things, with undo ---------- */
let lastKey = '';
function change(key, fn, group = '') {
  if (!group || group !== lastKey) { past.push(JSON.stringify(state)); if (past.length > 60) past.shift(); }
  lastKey = group;
  if (key !== 'settings') state.trips[key] ??= {};
  fn(key === 'settings' ? state.settings : state.trips[key]);
  $('undo').disabled = false;
  save(key);
}
function undo() {
  if (!past.length) return;
  const was = JSON.parse(past.pop()), keys = new Set(['settings', ...Object.keys(was.trips), ...Object.keys(state.trips)]);
  const hit = [...keys].filter(k => k === 'settings' ? JSON.stringify(was.settings) !== JSON.stringify(state.settings) : JSON.stringify(was.trips[k]) !== JSON.stringify(state.trips[k]));
  state = was; lastKey = ''; $('undo').disabled = !past.length;
  save(...hit); refresh();
}

/* ---------- ranking ---------- */
const gapText = (total) => { const d = budget() - total; return d >= 0 ? `<span>${cash(d)} under budget</span>` : `<span class="over">${cash(-d)} over budget</span>`; };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const when = f => { const [[m, a], [n, b]] = (f.d || DATES).map(x => [+x.slice(5, 7), +x.slice(8)]); return m === n ? `${a}–${b} ${MONTHS[n - 1]}` : `${a} ${MONTHS[m - 1]}–${b} ${MONTHS[n - 1]}`; };
// June 2027 school calendar: last class on Tuesday 22, no class on Friday 11
const missed = f => { const [a, b] = f.d || DATES; let n = 0; for (let d = 1; d <= 22; d++) { const x = `2027-06-${String(d).padStart(2, '0')}`; if (d !== 11 && x >= a && x <= b && new Date(2027, 5, d).getDay() % 6) n++; } return n; };
const place = (t, s) => { const x = s.style || t.style; return t.country ? `${t.country}, ${x.charAt(0).toLowerCase() + x.slice(1)}` : x; };
function card({ t, e }, i, near = []) {
  const H = i ? 'h3' : 'h1', s = Math.round(e.score);
  const name = `<${H}><button data-open="${esc(t.id)}">${i ? `${i + 1}. ${esc(t.name)}` : `${esc(t.name)} is your best match`}</button></${H}><p class="sub">${esc(place(t, e.s))}${t.own ? '' : `<span class="when">${when(e.f)}, misses ${missed(e.f)} school days</span>`}</p>`;
  const score = `<div class="score" aria-label="Score ${s} percent">${s}<small>%</small></div>`;
  return `<article class="card" data-id="${esc(t.id)}"><div class="pic">${img(photos(t)[0], i, '', !i)}</div><div class="body">
    ${i ? `<div class="head"><div>${name}</div>${score}</div>` : `${score}<div>${name}</div>`}
    <div class="meter"><i style="width:${s}%"></i></div>
    ${e.fails.length ? `<p class="fail">Fails a must-have: ${esc(e.fails.join(', '))}</p>` : ''}
    <p class="cost"><b>${cash(e.total)}</b> ${gapText(e.total)}</p>
    ${near.length ? `<p class="near">Almost tied with ${esc(near.length > 1 ? near.slice(0, -1).join(', ') + ' and ' + near.at(-1) : near[0])}</p>` : ''}
    ${t.best ? `<p class="pt">${esc(e.s.best || t.best)}</p><p class="pt no">${esc(e.s.catch || t.catch)}</p>` : ''}
    <div class="acts">${i ? '<span class="more" aria-hidden="true">See costs</span>' : `<button class="btn" data-open="${esc(t.id)}">See costs and details</button>`}
    <label class="pick"><input type="checkbox" data-cmp="${esc(t.id)}" aria-label="Compare ${esc(t.name)}" ${compare.includes(t.id) ? 'checked' : ''}>Compare</label></div>
  </div></article>`;
}
function drawRanking() {
  const before = new Map([...document.querySelectorAll('.card')].map(c => [c.dataset.id, c.getBoundingClientRect()]));
  const r = ranked(), rest = r.slice(1), more = rest.length - 4;
  fill($('lead'), r.length ? card(r[0], 0, rest.filter(x => !x.e.fails.length && r[0].e.score - x.e.score < 1.5).slice(0, 3).map(x => x.t.name)) : '<p style="padding-block:40px">All trips are hidden. Bring one back below.</p>');
  fill($('list'), (all ? rest : rest.slice(0, 4)).map((x, i) => card(x, i + 1)).join(''));
  $('more').hidden = more < 1; $('more').textContent = all ? 'Show fewer' : `Show ${more} more ${more === 1 ? 'trip' : 'trips'}`; $('more').setAttribute('aria-expanded', all);
  $('live').textContent = r.slice(0, 3).map(x => `${x.t.name} ${Math.round(x.e.score)}%`).join('  ·  ');
  const hid = allTrips().filter(t => state.trips[t.id]?.hidden);
  $('hidden').innerHTML = hid.length ? `Hidden: ${hid.map(t => `<button class="link" data-show="${esc(t.id)}">${esc(t.name)}</button>`).join(' ')}` : '';
  if (!calm.matches) document.querySelectorAll('#list .card').forEach(c => {
    const a = before.get(c.dataset.id), b = c.getBoundingClientRect();
    if (a && (Math.abs(a.top - b.top) > 4 || Math.abs(a.left - b.left) > 4)) c.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.3,1)' });
  });
  drawCompareBar();
}

/* ---------- weights ---------- */
function drawWeights() {
  const cs = crits();
  $('ws').innerHTML = cs.map(c => `<div class="w"><label for="w-${c.id}">${esc(c.name)}</label><output id="o-${c.id}"></output>
    <input type="range" id="w-${c.id}" data-w="${c.id}" min="0" max="5" step="1" value="${c.level}">
    ${c.own ? `<div class="own"><button class="link" data-ratec="${c.id}">Rate the trips</button><button class="link" data-delc="${c.id}">Remove</button></div>` : ''}</div>`).join('');
  const on = cs.filter(c => c.must), off = cs.filter(c => !c.must);
  $('must').innerHTML = `<b>Must-haves, at least 5 out of 10</b>${on.map(c => `<button class="chip" data-must="${c.id}" aria-label="Remove must-have ${esc(c.name)}">${esc(c.name)} ✕</button>`).join('')}
    ${off.length ? `<select id="mustadd" aria-label="Add a must-have"><option value="">Add one</option>${off.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select>` : ''}`;
  patchWeights();
}
function patchWeights() {
  const cs = crits(), p = shares(cs);
  for (const c of cs) { $('o-' + c.id).textContent = c.level ? `${LEVELS[c.level]}, ${p[c.id]}%` : 'Off'; $('w-' + c.id).setAttribute('aria-valuetext', LEVELS[c.level]); }
  const top = [...cs].filter(c => c.level).sort((a, b) => b.level - a.level).slice(0, 3);
  $('wsum').textContent = wide.matches ? 'Move a slider and the ranking follows.' : top.length ? `First ${top.map(c => c.name.toLowerCase()).join(', then ')}` : 'Nothing counts yet. Turn something on.';
}

/* ---------- trip sheet ---------- */
const short = x => x.n.split(',')[0] + (x.d ? `, ${when(x)}` : '');
const plus = (d, n) => new Date(Date.parse(d) + n * 864e5).toISOString().slice(0, 10);
const booking = (t, { f, s }) => { const [a, b] = f.d || DATES, i = plus(a, s.late ?? t.late); return 'https://www.booking.com/searchresults.html?' + new URLSearchParams({ ss: (s.q || s.n.split(/[,+(]/)[0].trim()) + ' ' + (s.town || t.town || t.name) + ' ' + t.country, checkin: i, checkout: s.nights || t.nights ? plus(i, s.nights || t.nights) : b, group_adults: 2, no_rooms: 1, selected_currency: 'CAD' }); };
const airbnb = (t, { f, s }) => { const [a, b] = f.d || DATES, i = plus(a, s.late ?? t.late), n = s.nights || t.nights; return `https://www.airbnb.ca/rooms/${s.air}?` + new URLSearchParams({ check_in: n ? plus(i, n) : i, check_out: b, adults: 2, children: 2 }); };
const packUrl = (f, s) => s?.url || 'https://www.transat.com/en-CA/Results?search=package&origin=YUL&dest=Region-RSUD&duration=13-15&childrenages=5,5&date=' + f.d[0]; // flight and resort sold together
const site = s => s.pack ? 'Transat' : s.air ? 'Airbnb' : 'Booking.com';
const parts = (t, s) => s.air && (s.nights || t.nights); // resort on Booking.com, then a home on Airbnb
const kept = {}; // the last stay looked at on each site, so switching back returns to it
const out = (u, text) => `<a href="${esc(u)}" target="_blank" rel="noopener">${text}</a>`;
const flightsUrl = (t, f) => f.ts ? 'https://www.airtransat.com/en-CA/flight-search-result/departure?' + new URLSearchParams({ flightType: 'RT', search: 'flight', gateway: `AIRPORT_YUL-AIRPORT_${t.code}`, date: f.d.join('_'), pax: '2-0-2-0-0', 'children-ages': '5-5' }) : 'https://www.google.com/travel/flights?' + new URLSearchParams({ hl: 'en', gl: 'CA', curr: 'CAD', q: `Flights to ${f.to || t.code || t.name} from YUL on ${(f.d || DATES).join(' through ')}` });
const mapUrl = (t, n) => 'https://www.google.com/maps/search/?' + new URLSearchParams({ api: 1, query: `${n}, ${n.includes(',') ? '' : t.name + ', '}${t.country === 'Caribbean' ? t.name : t.country}` });
function costsTab(t, e, o) {
  const max = Math.max(...Object.values(e.cost), 1), sites = ['Booking.com', 'Airbnb', 'Transat'].map(n => [n, t.stays.filter(x => site(x) === n).length]).filter(x => x[1]);
  return COSTS.map(c => {
    const from = t.made ? `Claude’s estimate${t.web ? ' from the web' : ''}, ${esc(t.on)}. Check the live price.` : `Found ${t.found || '28–29 December'}.`, mine = o.cost?.[c.id] != null, list = c.id === 'flights' ? flightsFor(t, e.s) : c.id === 'stay' ? t.stays.filter(x => site(x) === site(e.s)) : null, cur = c.id === 'flights' ? e.f : e.s;
    const pick = list?.length === 1 && !t.own ? `<p class="wide">${esc(list[0].n)}, ${c.id === 'flights' ? `${when(list[0])}, ${list[0].pack ? 'included in the stay' : cash(list[0].p) + ' each'}` : cash(list[0].p)}</p>` : list && !t.own ? `<select class="wide" id="s-${c.id}" data-opt="${c.id === 'flights' ? 'f' : 's'}" aria-label="${c.name} option">${list.map(x => `<option value="${x.id}" ${x === cur ? 'selected' : ''}>${esc(x.n)}, ${c.id === 'flights' ? when(x) + ', ' + cash(x.p) + ' each' : `${x.score ? `guests ${x.score}/${x.air || x.pack ? 5 : 10}, ` : ''}${cash(x.p)}`}</option>`).join('')}</select>` : '';
    const note = mine ? `Your price. <button class="link" data-clear="${c.id}">Go back to ours</button>` : t.own ? 'Type your price' : c.id === 'flights' ? `${from} ${esc(t.when)}` : list ? `${e.s.score && !t.made ? `Guests ${e.s.score}/${e.s.air || e.s.pack ? 5 : 10}, found ${t.found || '28–29 December'}.` : from} ${esc(e.s.note)}${t.made ? '' : ' ' + out(e.s.pack ? packUrl(e.f, e.s) : e.s.air ? airbnb(t, e) : booking(t, e), `See it on ${site(e.s)}`)}` : c.id === 'extra' && e.f.bag ? `Includes ${cash(e.f.bag)} for Flair bags (estimate)` : `${esc((e.s.c?.[c.id] || t.cost[c.id])[1])} (estimate)`;
    return `<div class="row"><label for="c-${c.id}">${c.name}</label><i class="money" style="font-style:normal">$<input type="number" inputmode="numeric" min="0" step="10" id="c-${c.id}" data-cost="${c.id}" value="${Math.round(e.cost[c.id])}"></i>
      ${c.id === 'stay' && sites.length > 1 ? `<div class="wide sites" role="group" aria-label="Where to stay">${sites.map(([n, k]) => `<button data-site="${n}" aria-pressed="${n === site(e.s)}">${n} <small>${k}</small></button>`).join('')}</div>` : ''}${pick}<div class="wide meter"><i id="m-${c.id}" style="width:${e.cost[c.id] / max * 100}%"></i></div><p class="wide" id="n-${c.id}">${note}</p></div>`;
  }).join('') + `<div class="total"><span>Total for 4 <span id="sh-gap" class="cost"></span></span><b id="sh-total"></b></div><div id="tip"></div>`;
}
function scoreTab(t, e, o) {
  const p = shares(crits());
  return crits().map(c => {
    const v = e.rate[c.id], head = `<div class="val"><span id="v-${c.id}"></span><small> / 10</small></div>`;
    const w = `<small style="font-weight:500;color:var(--soft)"> ${c.level ? `counts ${p[c.id]}%` : 'off'}</small>`;
    if (c.auto) {
      const f = e.f, h = o.h ?? f.h, st = o.st ?? f.s, tz = o.tz ?? t.tz;
      const inp = (k, l, val, step) => `<label style="font-size:15px">${l}<input class="text" id="t-${k}" data-tr="${k}" type="number" inputmode="decimal" min="0" step="${step}" value="${val}"></label>`;
      return `<div class="row"><b>${esc(c.name)}${w}</b>${head}<div class="wide meter"><i id="b-${c.id}"></i></div>
        ${c.id === 'travel' && t.own ? `<div class="wide" style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;align-items:end">${inp('h', 'Hours each way', h, .5)}${inp('st', 'Stops', st, 1)}${inp('tz', 'Hours of jet lag', tz, 1)}</div>`
        : `<p class="wide" id="y-${c.id}">${c.id === 'travel' ? `${h} h each way, ${st === 0 ? 'no stop' : st === 1 ? '1 stop' : st + ' stops'}, ${tz === 0 ? 'no time difference' : tz + ' h time difference'}` : ''}</p>`}</div>`;
    }
    const why = o.rate?.[c.id] != null ? `Your rating. <button class="link" data-unrate="${c.id}">Go back to ours</button>` : esc(e.s.why?.[c.id] || t.why[c.id] || 'Not rated yet, so it counts as 5');
    return `<div class="row"><label for="r-${c.id}">${esc(c.name)}${w}</label>${head}<input class="wide" type="range" min="0" max="10" step="1" id="r-${c.id}" data-rate="${c.id}" value="${v}"><p class="wide">${why}</p></div>`;
  }).join('');
}
let daysOpen = false;
const spots = (t, h, xs, pics) => `<h3>${h}</h3>${xs.map((v, i) => `<div class="see">${pics?.[i + 1] ? `<button class="th" data-pic="${i + 1}" aria-label="Bigger photo of ${esc(v[0])}">${img(pics[i + 1], 1)}</button>` : ''}<div><b>${esc(v[0])}</b><p>${esc(v[1])}</p></div><a href="${esc(mapUrl(t, v[0]))}" target="_blank" rel="noopener" aria-label="Map of ${esc(v[0])}">Map</a></div>`).join('')}`;
function doTab(t, e) {
  if (t.own) return '<p style="padding-top:16px">This is your own trip. Fill in its costs and ratings, and it joins the ranking.</p>';
  return `${t.june.temp ? `<div class="three"${t.june.sea ? '' : ' style="grid-template-columns:1fr 1fr"'}><div><b>${t.june.temp}°</b><span>daytime high</span></div><div><b>${t.june.rain} of 15</b><span>days with rain</span></div>${t.june.sea ? `<div><b>${t.june.sea}°</b><span>sea</span></div>` : ''}</div>` : ''}
    ${t.visits.length ? spots(t, 'See', t.visits, photos(t)) : ''}${e.s.eat || t.eat ? spots(t, 'Eat', e.s.eat || t.eat) : ''}
    ${t.guide ? `<div class="go">${out(t.guide, 'Full visual plan')}</div>` : ''}
    ${t.days ? `<details class="days"${daysOpen ? ' open' : ''}><summary>Day by day</summary><ol>${(e.s.days || t.days).map(d => `<li>${esc(d)}</li>`).join('')}</ol></details>` : ''}
    <div class="go">${e.s.pack ? out(packUrl(e.f, e.s), 'Check this package') : `<a href="${esc(flightsUrl(t, e.f))}" target="_blank" rel="noopener">Check flights</a>`}${e.s.pack ? '' : !e.s.air ? out(booking(t, e), 'Check this stay') : (parts(t, e.s) ? out(booking(t, e), 'Check the resort') : '') + out(airbnb(t, e), 'Check the Airbnb')}</div>
    ${t.src?.length ? `<p class="src"><b>Claude looked at</b> ${t.src.map(x => `<a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.n)}</a>`).join(', ')}</p>` : ''}`;
}
function drawSheet() {
  const t = trip(open); if (!t) { $('sheet').close(); return; }
  const o = state.trips[t.id] || {}, e = ev(t), top = $('sheet').scrollTop, left = $('reel')?.dataset.t === t.id ? $('reel').scrollLeft : 0;
  const tabs = [['costs', 'Costs'], ['score', 'Score'], ['do', 'Plan']];
  fill($('sheet'), `<button class="x" data-close aria-label="Close">✕</button>${gallery(t)}<div class="in">
    <div class="head"><div>${t.own ? `<h2 id="sh-name" hidden>${esc(t.name)}</h2><input class="text" id="own-name" maxlength="40" value="${esc(o.own.name)}" placeholder="Name this trip" aria-label="Trip name" style="font-size:20px;font-weight:700">` : `<h2 id="sh-name">${esc(t.name)}</h2>`}<p class="sub">${esc(place(t, e.s))}</p></div>
    <div class="score"><span id="sh-score"></span><small>%</small></div></div>
    <div class="tabs" role="tablist">${tabs.map(([k, n]) => `<button role="tab" id="tab-${k}" aria-controls="pane" aria-selected="${k === tab}" tabindex="${k === tab ? 0 : -1}" data-tab="${k}">${n}</button>`).join('')}</div>
    <div id="pane" role="tabpanel" aria-labelledby="tab-${tab}">${tab === 'costs' ? costsTab(t, e, o) : tab === 'score' ? scoreTab(t, e, o) : doTab(t, e)}</div>
    <div class="end"><button class="link" data-hide="${esc(t.id)}">${t.own || t.made ? 'Delete this trip' : 'Hide this trip'}</button><button class="btn" data-close>Done</button></div></div>`);
  patchSheet(); $('sheet').scrollTop = top; $('reel').scrollLeft = left;
}
function patchSheet() {
  const t = trip(open); if (!t) return;
  const e = ev(t), o = state.trips[t.id] || {}, set = (id, v) => { const n = $(id); if (n) n.textContent = v; };
  set('sh-score', Math.round(e.score)); set('sh-total', cash(e.total));
  if ($('sh-gap')) $('sh-gap').innerHTML = gapText(e.total);
  const max = Math.max(...Object.values(e.cost), 1);
  for (const c of COSTS) if ($('m-' + c.id)) $('m-' + c.id).style.width = e.cost[c.id] / max * 100 + '%';
  for (const c of crits()) { set('v-' + c.id, +e.rate[c.id].toFixed(c.auto ? 1 : 0)); if ($('b-' + c.id)) $('b-' + c.id).style.width = e.rate[c.id] * 10 + '%'; }
  set('y-money', `${cash(e.total)} for a ${cash(budget())} budget`);
  if ($('tip')) {
    const b = t.own ? null : bestSwap(t, o, crits(), budget());
    $('tip').innerHTML = b ? `<div class="tip"><span><b>${esc([b.f !== e.f && !b.s.d && short(b.f), b.s !== e.s && short(b.s)].filter(Boolean).join(' and '))}</b> ${b.saves > 0 ? `saves ${cash(b.saves)}` : `costs ${cash(-b.saves)} more`}. Score goes to ${Math.round(b.score)}%.</span><button class="btn" data-swap="${b.f.id}|${b.s.id}">Switch</button></div>` : '';
  }
}
function show(id, t = 'costs') { open = id; tab = t; drawSheet(); if (!$('sheet').open) $('sheet').showModal(); $('sheet').scrollTop = 0; $('reel').scrollLeft = 0; }

/* ---------- compare ---------- */
function drawCompareBar() {
  const live = ranked().map(x => x.t.id); compare = compare.filter(id => live.includes(id));
  $('cmpbar').hidden = !compare.length;
  $('cmpn').textContent = compare.length === 1 ? 'Pick one or two more' : `${compare.length} trips picked`;
  $('cmpgo').disabled = compare.length < 2;
  document.querySelectorAll('[data-cmp]').forEach(i => { i.checked = compare.includes(i.dataset.cmp); i.disabled = !i.checked && compare.length >= 3; });
}
function drawCompare() {
  const xs = compare.map(id => ({ t: trip(id), e: ev(trip(id)) })), cs = crits().filter(c => c.level);
  const line = (n, vals, low, fmt, bar) => { const best = low ? Math.min(...vals) : Math.max(...vals), tie = vals.every(v => v === best);
    return `<tr><th scope="row">${esc(n)}</th>${vals.map(v => `<td class="${v === best && !tie ? 'win' : ''}">${fmt(v)}${bar ? `<div class="meter"><i style="width:${v * 10}%"></i></div>` : ''}</td>`).join('')}</tr>`; };
  $('cmp').innerHTML = `<button class="x" data-close aria-label="Close">✕</button><div class="in"><h2>Side by side</h2><table><thead><tr><th><span class="sub" style="font-family:Figtree;font-weight:500;font-size:15px">Best in bold</span></th>${xs.map(x => `<th scope="col"><div class="pic">${img(photos(x.t)[0], 1, '', 1)}</div>${esc(x.t.name)}</th>`).join('')}</tr></thead><tbody>
    ${line('Score', xs.map(x => Math.round(x.e.score)), 0, v => v + '%').replace('<tr>', '<tr class="big">')}
    ${line('Total', xs.map(x => Math.round(x.e.total)), 1, cash).replace('<tr>', '<tr class="big">')}
    ${COSTS.map(c => line(c.name, xs.map(x => Math.round(x.e.cost[c.id])), 1, cash)).join('')}
    <tr class="gap"><th colspan="${xs.length + 1}">Ratings out of 10</th></tr>
    ${cs.map(c => line(c.name, xs.map(x => +x.e.rate[c.id].toFixed(1)), 0, v => v, true)).join('')}</tbody></table></div>`;
}

/* ---------- rate every trip for one criterion ---------- */
let rating = null;
function drawRate(id) {
  rating = id; const c = crits().find(c => c.id === id);
  $('rate').innerHTML = `<button class="x" data-close aria-label="Close">✕</button><div class="in"><h2>Rate each trip: ${esc(c.name)}</h2>
    ${ranked().map(({ t, e }, i) => `<div class="row"><label for="q${i}">${esc(t.name)}</label><div class="val"><span id="qv${i}">${e.rate[id]}</span><small> / 10</small></div><input class="wide" id="q${i}" type="range" min="0" max="10" step="1" value="${e.rate[id]}" data-q="${esc(t.id)}" data-out="qv${i}"></div>`).join('')}
    <div class="end" style="justify-content:flex-end"><button class="btn" data-close>Done</button></div></div>`;
  if (!$('rate').open) $('rate').showModal();
}

/* ---------- events ---------- */
function refresh() {
  const a = document.activeElement, inW = $('w').contains(a) && a.matches('input,select'), inS = $('sheet').contains(a) && a.matches('input,select');
  if (a !== $('budget')) $('budget').value = budget();
  inW ? patchWeights() : drawWeights();
  drawRanking();
  if ($('sheet').open) inS ? patchSheet() : drawSheet();
}
document.addEventListener('click', ev0 => {
  const b = ev0.target.closest('button,[data-close]'); if (ev0.target.matches('dialog')) { ev0.target.close(); return; }
  if (!b) return; const d = b.dataset;
  if (d.open) show(d.open);
  else if ('close' in d) b.closest('dialog').close();
  else if (d.tab) { tab = d.tab; drawSheet(); $('tab-' + tab).focus(); }
  else if (d.clear) { change(open, o => { delete o.cost[d.clear]; }); drawSheet(); drawRanking(); $('c-' + d.clear).focus(); }
  else if (d.unrate) { change(open, o => { delete o.rate[d.unrate]; }); drawSheet(); drawRanking(); $('r-' + d.unrate).focus(); }
  else if (d.swap) { const [f, s] = d.swap.split('|'); change(open, o => { o.f = f; o.s = s; }); drawSheet(); drawRanking(); ($('s-flights') || $('s-stay')).focus(); }
  else if (d.site) { const t = trip(open), was = ev(t).s, now = t.stays.find(x => x.id === kept[t.id + d.site]) || t.stays.find(x => site(x) === d.site);
    if (site(was) !== d.site) { kept[t.id + site(was)] = was.id; change(open, o => { o.s = now.id; if (o.cost) { delete o.cost.stay; if (!was.pack !== !now.pack) delete o.cost.flights; } }); drawSheet(); drawRanking(); } $('sheet').querySelector(`[data-site="${d.site}"]`).focus(); }
  else if (d.hide) { const id = d.hide; if (trip(id).own || trip(id).made) { change(id, () => {}); delete state.trips[id]; save(id); } else change(id, o => { o.hidden = true; }); $('sheet').close(); drawRanking(); }
  else if (d.pic) { $('sheet').scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' }); slide(+d.pic); }
  else if (d.slide) slide(reelAt() + +d.slide);
  else if (b.id === 'more') { all = !all; drawRanking(); }
  else if (d.show) { change(d.show, o => { delete o.hidden; }); drawRanking(); }
  else if (d.must) { change('settings', s => { s.must = { ...s.must, [d.must]: false }; }); drawWeights(); drawRanking(); $('mustadd')?.focus(); }
  else if (d.ratec) drawRate(d.ratec);
  else if (d.delc) { change('settings', s => { s.crits = s.crits.filter(c => c.id !== d.delc); delete s.levels?.[d.delc]; delete s.must?.[d.delc]; }); drawWeights(); drawRanking(); $('newc').focus(); }
});
document.addEventListener('input', ({ target: i }) => {
  const d = i.dataset;
  if (d.w) { change('settings', s => { s.levels = { ...s.levels, [d.w]: +i.value }; }, 'w' + d.w); patchWeights(); drawRanking(); }
  else if (i.id === 'budget') { if (num(i.value) >= 500) { change('settings', s => { s.budget = num(i.value); }, 'budget'); drawRanking(); } }
  else if (d.cost) { change(open, o => { o.cost = { ...o.cost, [d.cost]: Math.max(0, num(i.value)) }; }, open + d.cost); $('n-' + d.cost).textContent = 'Your price'; patchSheet(); drawRanking(); }
  else if (d.rate) { change(open, o => { o.rate = { ...o.rate, [d.rate]: +i.value }; }, open + 'r' + d.rate); patchSheet(); drawRanking(); }
  else if (d.tr) { change(open, o => { o[d.tr] = Math.max(0, num(i.value)); }, open + d.tr); patchSheet(); drawRanking(); }
  else if (d.q) { change(d.q, o => { o.rate = { ...o.rate, [rating]: +i.value }; }, d.q + 'r' + rating); $(d.out).textContent = i.value; drawRanking(); }
  else if (i.id === 'own-name') { change(open, o => { o.own = { name: i.value }; }, open + 'name'); drawRanking(); }
});
document.addEventListener('change', ({ target: i }) => {
  const d = i.dataset; lastKey = '';
  if (d.opt) { change(open, o => { o[d.opt] = i.value; if (o.cost) delete o.cost[d.opt === 'f' ? 'flights' : 'stay']; }); const id = i.id; drawSheet(); drawRanking(); $(id).focus(); }
  else if (d.cmp) { compare = i.checked ? [...compare, d.cmp].slice(0, 3) : compare.filter(x => x !== d.cmp); drawCompareBar(); }
  else if (i.id === 'mustadd' && i.value) { change('settings', s => { s.must = { ...s.must, [i.value]: true }; }); drawWeights(); drawRanking(); $('mustadd')?.focus(); }
  else if (i.id === 'budget') i.value = budget();
});
document.addEventListener('keydown', e => {
  if (e.target.id === 'reel' && /^Arrow(Left|Right)$/.test(e.key)) { e.preventDefault(); slide(reelAt() + (e.key === 'ArrowRight' ? 1 : -1)); return; }
  const t = e.target.closest?.('[role=tab]'); if (!t || !/^Arrow(Left|Right)$/.test(e.key)) return;
  const all = ['costs', 'score', 'do']; tab = all[(all.indexOf(tab) + (e.key === 'ArrowRight' ? 1 : 2)) % 3]; drawSheet(); $('tab-' + tab).focus();
});
$('addc').addEventListener('submit', e => {
  e.preventDefault(); const name = $('newc').value.trim(); if (!name) { $('newc').focus(); return; }
  const id = 'x' + Date.now().toString(36);
  change('settings', s => { s.crits = [...(s.crits || []), { id, name }]; });
  $('newc').value = ''; drawWeights(); drawRanking(); drawRate(id);
});
$('sheet').addEventListener('toggle', e => { if (e.target.matches('.days')) daysOpen = e.target.open; }, true);

/* ---------- add a trip: ask Claude, or fill it in by hand ---------- */
let claude = null, asking = null, talk = [];
const DRAFT = KEY + '-ask', asked = window.claude?.use?.('sample').catch(() => null).then(s => claude = s || false) ?? Promise.resolve(claude = false);
const OOPS = {
  not_granted: 'Claude isn’t allowed on this page yet. Reload it and choose Allow, or fill the trip in yourself.',
  rate_limited: 'You’ve reached your Claude limit for now. Try again later.', session_expired: 'Sign in to Claude again, then try once more.',
  refused: 'Claude can’t help with that one. Try other words.', cancelled: 'Stopped. Nothing was added.', off: 'Claude isn’t available here. You can fill the trip in yourself.',
};
const byHand = () => { $('new').close(); all = true; const id = 'own-' + Date.now().toString(36); change(id, o => { o.own = { name: '' }; }); drawRanking(); show(id); $('own-name').focus(); };
const tell = (t, bad) => { $('newq').textContent = t; $('newq').className = bad ? 'bad' : ''; };
function drawAsk() {
  const on = !!asking;
  $('newf').classList.toggle('busy', on); $('ask').readOnly = on; $('ideas').hidden = on || talk.length > 0; $('byhand').hidden = on; $('newgo').hidden = on; $('newstop').hidden = !on;
  $('addt').textContent = on ? 'Creating your trip…' : 'Add a trip';
}
async function create() {
  const text = $('ask').value.trim();
  if (!text) { tell('Tell Claude a place or a kind of trip first.', true); $('ask').focus(); return; }
  if (asking) return;
  const ctl = asking = new AbortController(), cs = crits();
  $('newmsg').textContent = ''; tell('Looking up flights, stays and things to do. This can take a few minutes, and you can close this box.'); drawAsk(); $('newstop').focus();
  let done = null;
  try {
    await asked; if (!claude) throw { code: 'off' };
    const web = !!(await claude.limits().catch(() => null))?.webSearch;
    const on = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long' });
    const turns = talk.length ? [...talk, { role: 'user', content: text }] : [{ role: 'user', content: askPrompt(text, { crits: cs, budget: budget(), trips: allTrips().filter(t => !t.own), today: new Date().toDateString() }) }];
    const raw = await claude.json(turns, { signal: ctl.signal, cache: false, ...(web ? { webSearch: true } : {}), onText: () => { if (asking === ctl) tell('Putting your trip together…'); } });
    const q = typeof raw?.question === 'string' && raw.question.trim();
    if (q) { talk = [...turns, { role: 'assistant', content: JSON.stringify({ question: q }) }]; $('ask').value = ''; tell(q.slice(0, 300)); }
    else {
      const made = tidyTrip(raw, { crits: cs, trips: TRIPS, web, on }); if (!made) throw { code: 'invalid_json' };
      done = 'ask-' + Date.now().toString(36); change(done, o => { o.made = made; });
      talk = []; $('ask').value = ''; tell('');
    }
    try { localStorage.removeItem(DRAFT); } catch {}
  } catch (e) { tell(OOPS[e?.code] || 'That didn’t work. Try again.', e?.code !== 'cancelled'); }
  asking = null; drawAsk();
  const seen = $('new').open;
  if (done) {
    all = true; drawRanking();
    if (seen) { $('new').close(); show(done); }
    else $('newmsg').innerHTML = `${esc(trip(done).name)} is ready. <button class="link" data-open="${esc(done)}">See it</button>`;
  } else if (seen) $('ask').focus();
  else $('newmsg').textContent = $('newq').textContent;
}
$('addt').addEventListener('click', () => {
  if (claude === false) { byHand(); return; }
  $('newmsg').textContent = ''; if (!asking && !talk.length) tell(''); drawAsk(); $('new').showModal(); if (!asking) $('ask').focus();
});
$('newf').addEventListener('submit', e => { e.preventDefault(); create(); });
$('newstop').addEventListener('click', () => asking?.abort());
$('byhand').addEventListener('click', byHand);
$('ideas').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { $('ask').value = b.dataset.idea; $('ask').focus(); } });
$('ask').addEventListener('input', () => { try { localStorage.setItem(DRAFT, $('ask').value); } catch {} });
$('ask').addEventListener('keydown', e => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); create(); } });
try { $('ask').value = localStorage.getItem(DRAFT) || ''; } catch {}

$('undo').addEventListener('click', undo);
$('reset').addEventListener('click', () => { change('settings', s => { delete s.levels; delete s.must; }); drawWeights(); drawRanking(); });
$('cmpgo').addEventListener('click', () => { drawCompare(); $('cmp').showModal(); });
$('cmpx').addEventListener('click', () => { compare = []; drawCompareBar(); });
const fit = () => { $('w').open = wide.matches || $('w').dataset.user === '1'; patchWeights(); };
$('w').querySelector('summary').addEventListener('click', e => { if (wide.matches) e.preventDefault(); else $('w').dataset.user = $('w').open ? '0' : '1'; });
wide.addEventListener('change', fit);

$('cred').innerHTML = [...TRIPS.map(t => [t.name, photos(t)]), ['Your own trips', PHOTOS.custom]].map(([n, ps]) => `<li><b>${esc(n)}</b> ${ps.map(p => `${esc(p.name)}: ${credit(p)}`).join('; ')}</li>`).join('');
refresh(); fit(); say('Changes are saved in this browser.'); connect();
}
