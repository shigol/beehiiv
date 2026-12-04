/* Podcast move prototype. DOM and timing only; the rules live in model.js.
   Fictional data. Nothing is imported, sent, charged or redirected. */
{
'use strict';
const M = window.PodModel;

/* ---------- Icons: one stroke set, 24px grid, 1.75 stroke ---------- */
const P = {
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  alert: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
  alertCircle: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4M12 16h.01"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>', down: '<path d="m6 9 6 6 6-6"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5"/>',
  refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 5-6"/>',
  video: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10 6-4v12l-6-4"/>',
  fileX: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M10 13l4 4M14 13l-4 4"/>',
  wave: '<path d="M2 12h2M6 8v8M10 4v16M14 7v10M18 10v4M22 12h0"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1Z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  news: '<path d="M4 4h13a2 2 0 0 1 2 2v13a1 1 0 0 0 2 0V8"/><path d="M4 4v15a2 2 0 0 0 2 2h14"/><path d="M8 8h7M8 12h7M8 16h4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  users: '<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0M16 4a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  eyeOff: '<path d="M10.7 5.1A10 10 0 0 1 12 5c7 0 10 7 10 7a13 13 0 0 1-1.7 2.7M6.6 6.6A13 13 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M2 2l20 20M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  plug: '<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0Z"/><path d="M12 18v4"/>',
  sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M6.3 17.7l2.5-2.5M15.2 8.8l2.5-2.5"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7Z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12Z"/>',
  zap: '<path d="M13 2 4 14h7l-1 8 9-12h-7Z"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1Z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
  box: '<path d="m21 8-9-5-9 5 9 5 9-5Z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5a3 3 0 0 0-3-1.5c-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2a3 3 0 0 1-3-1.5M12 6v2M12 16v2"/>',
  repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2-5.5-2.9-5.5 2.9 1-6.2L3 9.6l6.2-.9Z"/>',
  gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8M12 8S10.5 3 8 4s1 4 4 4M12 8s1.5-5 4-4-1 4-4 4"/>',
  bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
  cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 3v18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>'
};
const ic = (n, cls) => `<svg class="i${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);
const fmt = n => new Intl.NumberFormat('en-US').format(n);

/* ---------- Fictional data ---------- */
const COVERS = {
  build: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#1b2230"/><rect x="10" y="42" width="44" height="9" rx="2" fill="#f26b3a"/><rect x="16" y="31" width="32" height="9" rx="2" fill="#f2a7c9"/><rect x="22" y="20" width="20" height="9" rx="2" fill="#c9b5f2"/><circle cx="32" cy="12" r="3" fill="#fff"/></svg>',
  builder: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="#0f5c5c"/><circle cx="32" cy="32" r="17" fill="none" stroke="#9fe0c9" stroke-width="5"/><circle cx="32" cy="32" r="6" fill="#ffd166"/></svg>'
};
const AAC = [
  { n: 41, title: 'Live from the Lisbon meetup', date: 'Mar 2021' },
  { n: 87, title: 'Listener questions, part 2', date: 'Jan 2022' },
  { n: 133, title: 'The garage episode', date: 'Dec 2022' }
];
const BUILDER = { id: 'builder', name: 'The Weekly Builder', host: 'Libsyn', episodes: 48, video: false, rss: 'https://weeklybuilder.libsyn.com/rss', cover: 'builder' };
const BEEHIIV_RSS = 'rss.beehiiv.com/podcasts/01a24008-979f.xml';
/* Today's Distribution tab copy (capture 11, 4 December 2026). The last three apps come from beehiiv's
   help article on distribution; their descriptions are ours. */
const APPS = [
  { n: 'Spotify', c: '#1db954', l: 'S', d: "We'll submit your podcast to Spotify and notify you when it's live", b: 'Sync with Spotify' },
  { n: 'Apple Podcasts', c: '#9b4dea', l: 'A', d: "We'll submit your podcast to Apple Podcasts and notify you when it's live", b: 'Sync with Apple Podcasts' },
  { n: 'YouTube', c: '#e6202d', l: 'Y', d: 'Add your YouTube URL so listeners can discover your show.', b: 'Set up' },
  { n: 'Pocket Casts', c: '#f43e37', l: 'P', d: "We'll add your Pocket Casts link after Apple lists your show, or you can add it now.", b: 'Set up' },
  { n: 'Overcast', c: '#f08a1c', l: 'O', d: "We'll add your Overcast link after Apple lists your show, or you can add it now.", b: 'Set up' },
  { n: 'Castro', c: '#00a35f', l: 'C', d: "We'll add your Castro link after your show is listed on Apple Podcasts.", b: 'Set up' },
  { n: 'iHeartRadio', c: '#c6002b', l: 'i', d: 'Add your iHeartRadio link so listeners can find your show.', b: 'Set up' },
  { n: 'Amazon Music', c: '#1a8fb8', l: 'a', d: 'Add your Amazon Music link so listeners can find your show.', b: 'Set up' },
  { n: 'TuneIn', c: '#0f8f86', l: 'T', d: 'Add your TuneIn link so listeners can find your show.', b: 'Set up' }
];
/* Where each host keeps things. Buzzsprout from the PRD and Buzzsprout help. Others are not verified. */
const HOSTS = {
  Buzzsprout: { rss: 'Directories, then RSS Feed', redirect: 'Settings, then Podcast Settings, then Redirect', lock: 'Settings, then Podcast Settings' },
  Libsyn: { rss: null, redirect: null, lock: null }
};

/* ---------- Scenario and state ---------- */
const SC0 = { plan: 'free', duplicate: false, planFull: false, redirectKnown: true, rss: 'ok', downRecovers: true,
  video: true, aac: false, allAac: false, dynamic: true, failPartway: false, checks: ['notFound', 'found'], hours: 0,
  name: 'The Weekly Build', episodes: 312 };
let SC, S;
let token = 0;

function fresh() {
  SC = Object.assign({}, SC0, { checks: SC0.checks.slice() });
  S = {
    view: 'podcasts', step: 0, hidden: false,
    query: '', results: [], searching: false, active: -1, queryIssue: null,
    picked: null, reading: false, acked: new Set(), issue: null, help: false, note: null, copied: null, downTries: 0,
    detect: 'idle', answers: { premium: 'no', ads: new Set(), adsTouched: false, adsFromDetection: false }, adsError: false,
    seeWhich: false, job: null,
    redirect: 'idle', lastChecked: null, checkCount: 0, moved: false, foundAt: null, appsMore: false,
    rowCopied: false, mails: [], unread: 0, existing: false
  };
}
fresh();

function curShow() {
  const eps = SC.episodes;
  const aac = SC.allAac ? Array.from({ length: eps }, (_, i) => Object.assign({}, AAC[i % AAC.length], { n: i + 1 })) : SC.aac ? AAC : [];
  return { id: 'build', name: SC.name, host: 'Buzzsprout', episodes: eps, video: SC.video, rss: 'https://feeds.buzzsprout.com/1234567.rss', cover: 'build', aacEpisodes: aac };
}
function show() { return S.picked || curShow(); }

/* Async identity: anything scheduled before a restart or a case jump is ignored. */
function later(ms, fn) { const t = token; return setTimeout(() => { if (t === token) fn(); }, ms); }

/* ---------- Small helpers ---------- */
function toast(msg, icon) {
  const box = $('#toasts');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = ic(icon || 'info') + '<span></span>';
  el.lastChild.textContent = msg;
  box.appendChild(el);
  while (box.children.length > 2) box.firstChild.remove();
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 220); }, 3600);
}
function announce(msg) { const l = $('#live'); l.textContent = ''; setTimeout(() => { l.textContent = msg; }, 30); }
function timeNow() { return new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); }
function eps(n) { return M.plural(n, 'episode', 'episodes'); }
function cover(s, cls) { return `<span class="cover${cls ? ' ' + cls : ''}">${COVERS[s.cover]}</span>`; }
function showCard(s) { return `<div class="show-card">${cover(s)}<div><b>${esc(s.name)}</b><span>${esc(M.showSummary(s))}</span></div></div>`; }
function mail(kind) {
  S.mails.unshift({ kind, at: timeNow(), t: mailText(kind) });
  S.unread++;
  paintMailCount();
}
function paintMailCount() { const c = $('#mail-count'); c.hidden = S.unread === 0; c.textContent = S.unread; }

/* ---------- Step 1 messages, PRD copy ---------- */
function issueMsg(id, s) {
  const h = s.host;
  const rssHelp = { id: 'help', label: "Where's my RSS?", kind: 'link' };
  switch (id) {
    case 'duplicate': return { tone: 'info', icon: 'info', title: 'This show is already on beehiiv.', body: 'Importing it again can duplicate episodes and break the RSS.', acts: [{ id: 'open-existing', label: 'Open your show', kind: 'btn' }] };
    case 'capacity': return { tone: 'upsell', icon: 'layers', title: `Bring ${s.name} in as your second show.`, body: 'Lite hosts 2 shows and 15,000 downloads a month, and unlocks dynamic ads.', acts: [{ id: 'upgrade', label: 'Upgrade to Lite and import', kind: 'primary' }] };
    case 'unknownRedirect': return { tone: 'warning', icon: 'alert', title: "We don't know if your host lets you redirect your RSS.", body: 'Without a redirect, listeners stay on your old host. Ask your host before you import.', acts: [{ id: 'copy-redirect', label: 'Copy note for my host', kind: 'btn', copy: true }, { id: 'import-anyway', label: 'Import anyway', kind: 'link' }] };
    case 'youtube': return { tone: 'info', icon: 'video', title: "YouTube links don't work here.", body: 'Paste the RSS from your podcast host.', acts: [rssHelp] };
    case 'noMatch': return { tone: 'info', icon: 'search', title: "We couldn't find that show.", body: 'Try its exact name, or paste your RSS.', acts: [rssHelp] };
    case 'moved': return { tone: 'error', icon: 'link', title: "We can't find anything at this address.", body: 'Check the RSS with your host.', acts: [rssHelp] };
    case 'down': return { tone: 'warning', icon: 'clock', title: "Your host isn't answering right now.", body: "Nothing to do on your side. We'll try again in a few minutes, or you can try now.", acts: [{ id: 'retry-read', label: 'Try now', kind: 'btn' }] };
    case 'blocked': return { tone: 'warning', icon: 'ban', title: 'Your host is blocking us.', body: `${h} won't let beehiiv read your RSS yet. Send them this note. Try again in a few minutes.`, acts: [{ id: 'copy-blocked', label: 'Copy note for my host', kind: 'btn', copy: true }, { id: 'paste-other', label: 'Paste a different RSS', kind: 'link' }] };
    case 'private': return { tone: 'error', icon: 'eyeOff', title: 'This RSS is private.', body: "Paste your show's public RSS.", acts: [{ id: 'help', label: `Where ${h} keeps your public RSS`, kind: 'link' }] };
    case 'locked': return { tone: 'error', icon: 'lock', title: 'Your RSS is locked, so no host can import it.', body: 'Unlock it, wait a few minutes, then try again.', acts: [{ id: 'retry-read', label: 'Try again', kind: 'btn' }, { id: 'host-lock', label: `Open the RSS lock setting on ${h}`, kind: 'link', ext: true }] };
    case 'empty': return { tone: 'error', icon: 'fileX', title: 'This RSS has no episodes to import.', body: "Is it your podcast's RSS?", acts: [{ id: 'paste-other', label: 'Paste a different RSS', kind: 'btn' }] };
  }
  return null;
}
function msgHTML(m) {
  const acts = m.acts.map(a => {
    const copied = a.copy && S.copied === a.id;
    if (a.kind === 'link') return `<button type="button" class="link" id="act-${a.id}" data-act="${a.id}"${a.id === 'help' ? ` aria-expanded="${S.help}" aria-controls="rss-help"` : ''}>${esc(a.label)}${a.ext ? ic('ext') : ''}</button>`;
    return `<button type="button" class="btn sm${a.kind === 'primary' ? ' primary' : ''}" id="act-${a.id}" data-act="${a.id}">${copied ? `<span class="fx-swap">${ic('check')}Copied</span>` : (a.copy ? ic('copy') : '') + esc(a.label)}</button>`;
  }).join('');
  return `<div class="msg ${m.tone}" id="s1-msg" tabindex="-1">${ic(m.icon)}<div><h3>${esc(m.title)}</h3><p>${esc(m.body)}</p></div><div class="acts">${acts}</div></div>`;
}
function helpHTML(s) {
  const host = s ? s.host : null;
  const rows = [['Buzzsprout', HOSTS.Buzzsprout.rss]];
  return `<div class="help" id="rss-help"><h4>Where's my RSS?</h4><dl>${rows.map(r => `<dt>${r[0]}</dt><dd>${esc(r[1])}</dd>`).join('')}<dt>Other hosts</dt><dd>Open your show's settings and look for "RSS feed". It usually ends in .rss or .xml.</dd></dl>${host && host !== 'Buzzsprout' ? '' : ''}</div>`;
}
function noteText(kind, s) {
  if (kind === 'copy-redirect') return `Hi,\n\nI'm moving my podcast, ${s.name}, to beehiiv. Can I set a redirect on my RSS, so listeners and podcast apps follow the show to its new address? If yes, where is that setting?\n\nThanks`;
  return `Hi,\n\nI'm moving my podcast, ${s.name}, to beehiiv. When beehiiv's importer tries to read my RSS, the request is blocked.\n\nMy RSS: ${s.rss}\n\nCould you let beehiiv's importer read it? Thanks`;
}

/* ---------- Modal ---------- */
const modal = $('#modal');
/* The dialog is opened non-modally so the prototype controls stay usable. The app behind it is made inert
   and a scrim stands in for the backdrop. In production this is a normal modal dialog. */
const scrim = $('#scrim'), appEl = $('#app');
function openModal() {
  S.hidden = false;
  if (!modal.open) { modal.show(); appEl.inert = true; scrim.hidden = false; document.body.classList.add('modal-open'); }
  renderModal();
}
function closeModal(animate) {
  lastStep = 0;
  if (!modal.open) return;
  appEl.inert = false; scrim.hidden = true; document.body.classList.remove('modal-open');
  if (!animate || reduceMotion()) { modal.close(); return; }
  /* Exit faster than the entrance, toward where the work goes next. */
  const a = modal.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(8px) scale(0.98)' }], { duration: 180, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  a.onfinish = () => { if (modal.open) modal.close(); };
}
modal.addEventListener('keydown', e => { if (e.key === 'Escape' && !(e.target.id === 'q' && S.query && !S.picked)) { e.preventDefault(); onClose(); } });
scrim.addEventListener('click', () => onClose());
/* Keep Tab inside the dialog, as a modal would. */
modal.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const f = [...modal.querySelectorAll('button, input, textarea, [tabindex="0"]')].filter(el => !el.hidden && el.offsetParent !== null && el.tabIndex >= 0);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

function onClose() {
  if (S.step === 4) { S.hidden = true; closeModal(); S.view = 'show'; renderPage(); focusTitle(); announce('Import continues in the background.'); return; }
  closeModal(); S.step = 0; renderPage();
  later(0, () => { const b = $('#start-import'); b && b.focus(); });
}

function dots(n) { return `<div class="dots" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${i === n ? 'on' : i < n ? 'done' : ''}"></i>`).join('')}</div>`; }
function head(title, n) {
  return `<div class="m-head">${n ? dots(n) : '<div class="dots" aria-hidden="true"></div>'}<h2 id="m-title" tabindex="-1"${S.step > 1 ? ' data-autofocus' : ''}>${esc(title)}</h2><span class="sr">${n ? `Step ${n} of 3` : ''}</span><button type="button" class="x" data-act="close" aria-label="${S.step === 4 ? 'Hide this window' : 'Close'}">${ic('x')}</button></div>`;
}

let lastStep = 0;
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
function renderModal(focusSel) {
  if (!modal.open) return;
  const changed = lastStep && lastStep !== S.step;
  const dir = S.step > lastStep ? 1 : -1;
  const h0 = changed ? modal.getBoundingClientRect().height : 0;
  const prev = document.activeElement && document.activeElement.id;
  if (S.step === 1) modal.innerHTML = step1();
  if (S.step === 2) modal.innerHTML = step2();
  if (S.step === 3) modal.innerHTML = step3();
  if (S.step === 4) modal.innerHTML = step4();
  const target = (focusSel && modal.querySelector(focusSel)) || (prev && modal.querySelector('#' + CSS.escape(prev))) || modal.querySelector('[data-autofocus]');
  if (target) target.focus({ preventScroll: true });
  if (S.step === 1) paintS1();
  if (S.fxEl) { const el = modal.querySelector(S.fxEl); if (el) el.classList.add(S.fxClass || 'fx-tick'); S.fxEl = null; S.fxClass = null; }
  if (changed && !reduceMotion()) {
    /* Steps slide in the direction of travel while the window eases to its new height. */
    const h1 = modal.getBoundingClientRect().height;
    if (Math.abs(h1 - h0) > 2) modal.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 280, easing: 'cubic-bezier(0.77, 0, 0.175, 1)' });
    const body = modal.querySelector('.m-body');
    if (body) body.animate([{ opacity: 0, transform: `translateX(${dir * 16}px)`, filter: 'blur(2px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 260, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
    const t = modal.querySelector('.m-head h2');
    if (t) t.animate([{ opacity: 0, transform: `translateX(${dir * 8}px)` }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  }
  lastStep = S.step;
}

/* Step 1 */
function step1() {
  return head('Which podcast are you moving?', 1) +
  `<div class="m-body">
    <div class="field">
      <label class="sr" for="q">Search by name, or paste a link or the RSS</label>
      <div class="search">${ic('search')}
        <input id="q" type="text" role="combobox" aria-expanded="false" aria-controls="results" aria-autocomplete="list" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" placeholder="Search by name, or paste a link or the RSS" value="${esc(S.query)}" data-autofocus>
        <button type="button" class="clear" data-act="clear" aria-label="Clear" id="clear-q" ${S.query ? '' : 'hidden'}>${ic('x')}</button>
      </div>
    </div>
    <div id="s1-dyn"></div>
  </div>
  <div class="m-foot"><button type="button" class="link" data-act="help" id="foot-help" aria-expanded="${S.help}" aria-controls="rss-help">Where's my RSS?</button><span class="grow"></span><button type="button" class="btn primary" id="s1-next" data-act="s1-next">This is my show</button></div>`;
}
function paintS1() {
  const dyn = $('#s1-dyn'); if (!dyn) return;
  const q = $('#q');
  let h = '';
  const list = S.picked && S.pickedVia === 'rss' ? [S.picked] : S.results;
  if (S.searching) h += `<div class="status-line">${'<span class="spin" aria-hidden="true"></span>'}Searching podcast directories…</div>`;
  if (list.length && !S.searching) {
    h += `<ul class="results${S.resultsFx ? ' fx' : ''}" id="results" role="listbox" aria-label="Shows">${list.map((s, i) => {
      const sel = S.picked && S.picked.id === s.id;
      return `<li class="opt${i === S.active ? ' active' : ''}" role="option" id="opt-${i}" aria-selected="${!!sel}" data-pick="${i}">${cover(s)}<div class="meta"><div class="name">${esc(s.name)}</div><div class="sub">${esc(s.host)}, ${esc(eps(s.episodes))}</div></div><span class="radio" aria-hidden="true"></span></li>`;
    }).join('')}</ul>`;
  }
  if (S.reading) h += `<div class="status-line"><span class="spin" aria-hidden="true"></span>Reading the RSS for ${esc(S.picked.name)}…</div>`;
  const issueId = S.picked ? S.issue : S.queryIssue;
  if (issueId && !S.reading) h += msgHTML(issueMsg(issueId, show()));
  if (S.note) h += `<div class="note-box"><label class="sr" for="note-ta">Note for your host</label><textarea id="note-ta" readonly>${esc(S.note)}</textarea><p class="hint">Copying didn't work here. Select the text and copy it.</p></div>`;
  if (S.help) h += helpHTML(S.picked);
  const focusId = document.activeElement && document.activeElement.id;
  dyn.innerHTML = h;
  if (focusId && dyn.querySelector('#' + CSS.escape(focusId))) dyn.querySelector('#' + CSS.escape(focusId)).focus({ preventScroll: true });
  q.setAttribute('aria-expanded', String(list.length > 0 && !S.searching));
  q.setAttribute('aria-activedescendant', S.active >= 0 && list.length ? 'opt-' + S.active : '');
  $('#clear-q').hidden = !S.query;
  const next = $('#s1-next');
  const ready = S.picked && !S.reading && !S.issue;
  next.setAttribute('aria-disabled', String(!ready));
  const fh = $('#foot-help'); if (fh) { fh.setAttribute('aria-expanded', String(S.help)); fh.hidden = !!(issueId && !S.reading && issueMsg(issueId, show()).acts.some(x => x.id === 'help')); }
}
let searchTimer = null;
function onQuery(v) {
  S.query = v; S.copied = null; S.note = null;
  if (S.picked) { S.picked = null; S.pickedVia = null; S.issue = null; }
  S.active = -1; S.queryIssue = null; S.results = [];
  clearTimeout(searchTimer);
  const c = M.classifyQuery(v);
  if (c.kind === 'empty') { S.searching = false; paintS1(); return; }
  if (c.kind === 'youtube') { S.searching = false; S.queryIssue = 'youtube'; paintS1(); return; }
  if (c.kind === 'rss') { S.searching = false; paintS1(); searchTimer = later(350, () => pick(rssShow(c.url), 'rss')); return; }
  S.searching = true; paintS1();
  searchTimer = later(420, () => {
    S.searching = false;
    S.results = M.searchDirectory([curShow(), BUILDER], c.text);
    S.queryIssue = S.results.length ? null : 'noMatch';
    S.active = S.results.length ? 0 : -1;
    S.resultsFx = true;
    paintS1();
    S.resultsFx = false;
    announce(S.results.length ? M.plural(S.results.length, 'show', 'shows') + ' found.' : "We couldn't find that show.");
  });
}
function rssShow(url) {
  if (/libsyn/i.test(url)) return Object.assign({}, BUILDER, { rss: url });
  return Object.assign(curShow(), { rss: url });
}
function resetAnswers() { S.answers = { premium: 'no', ads: new Set(), adsTouched: false, adsFromDetection: false }; S.adsError = false; S.seeWhich = false; }

function pick(s, via) {
  const sameShow = S.answersFor === s.id;
  S.answersFor = s.id;
  S.picked = s; S.pickedVia = via; S.copied = null; S.note = null;
  if (!sameShow) { S.acked = new Set(); resetAnswers(); S.detect = 'idle'; }
  S.reading = true; S.issue = null; paintS1();
  later(900, () => {
    S.reading = false;
    S.issue = currentIssue();
    if (!S.issue) startDetect();
    paintS1();
    if (S.issue) { const m = issueMsg(S.issue, s); announce(m.title + ' ' + m.body); }
    else announce(s.name + ' is ready. ' + M.showSummary(s) + '.');
  });
}
function currentIssue() {
  const s = S.picked;
  const rss = SC.rss === 'down' && SC.downRecovers && S.downTries > 0 ? 'ok' : SC.rss;
  return M.firstIssue({ picked: !!s, duplicate: SC.duplicate, planFull: SC.planFull, redirectKnown: s.host === 'Libsyn' ? true : SC.redirectKnown, rss, acknowledged: S.acked });
}
/* PRD step 2: the dynamic ads check runs while we read the RSS. It takes seconds. */
function startDetect() {
  if (S.detect !== 'idle') return;
  S.detect = 'checking';
  later(2200, () => {
    S.detect = SC.dynamic && show().id === 'build' ? 'dynamic' : 'none';
    S.answers = M.applyDetection(S.answers, S.detect);
    if (S.step === 2) { if (S.answers.adsFromDetection) { S.fxEl = '#ad-dynamic'; S.fxClass = 'fx-detect'; } renderModal(); if (S.detect === 'dynamic' && S.answers.adsFromDetection) announce('Dynamic ads spotted and selected.'); }
  });
}
function s1Next() {
  if (!S.picked || S.reading) { announce(S.reading ? 'Still reading the RSS.' : 'Pick your show first.'); $('#q').focus(); return; }
  if (S.issue) { const m = $('#s1-msg'); m && m.focus(); return; }
  S.step = 2; renderModal();
}

/* Step 2 */
function step2() {
  const s = show(), a = S.answers;
  const ad = (v, label) => `<button type="button" class="chip" id="ad-${v}" data-act="ad" data-v="${v}" aria-pressed="${a.ads.has(v)}">${a.ads.has(v) ? ic('check') : ''}${label}</button>`;
  let helpLine = '';
  if (S.detect === 'checking') helpLine = `<div class="q-help" id="ads-help"><span class="spin" aria-hidden="true"></span>Checking for ads that change on each download…</div>`;
  else if (S.detect === 'dynamic' && a.ads.has('dynamic') && a.adsFromDetection) helpLine = `<div class="q-help detected" id="ads-help">${ic('wave')}We spotted ads that change on each download.</div>`;
  else helpLine = `<div class="q-help" id="ads-help">Pick all that apply, or None.</div>`;
  return head('How do you monetize your podcast?', 2) +
  `<div class="m-body">
    ${showCard(s)}
    <div class="q" role="radiogroup" aria-labelledby="q1">
      <span class="q-label" id="q1">Any episodes only for paying subscribers?</span>
      <div class="seg">
        <button type="button" class="chip" role="radio" id="prem-yes" data-act="prem" data-v="yes" aria-checked="${a.premium === 'yes'}" tabindex="${a.premium === 'yes' ? 0 : -1}">Yes</button>
        <button type="button" class="chip" role="radio" id="prem-no" data-act="prem" data-v="no" aria-checked="${a.premium === 'no'}" tabindex="${a.premium === 'no' ? 0 : -1}">No</button>
      </div>
    </div>
 ${a.premium === 'yes' ? '' : `<div class="q" role="group" aria-labelledby="q2" aria-describedby="${S.adsError ? 'ads-err' : 'ads-help'}">
      <span class="q-label" id="q2">Do you run ads?</span>
      <div class="seg">${ad('baked', 'Baked in')}${ad('dynamic', 'Dynamic')}${ad('none', 'None')}</div>
      ${S.adsError ? `<div class="q-err" id="ads-err" role="alert">${ic('alertCircle')}Choose Baked in, Dynamic or None to continue.</div>` : helpLine}
    </div>`}
  </div>
  <div class="m-foot"><button type="button" class="btn ghost" data-act="back" id="s2-back">Back</button><span class="grow"></span><button type="button" class="btn primary" data-act="s2-next" id="s2-next">Continue</button></div>`;
}

/* Step 3 */
function step3() {
  const s = show(), plan = M.importPlan(s);
  const items = [];
  if (plan.excluded === 0) items.push(fact('go', 'check', s.episodes === 1 ? 'Your episode comes over' : `All ${eps(s.episodes)} come over`));
  else if (plan.eligible > 0) items.push(fact('go', 'check', `${eps(plan.eligible)} come over`));
  if (plan.excluded > 0) {
    const all = plan.eligible === 0;
    const list = S.seeWhich ? `<ul class="which" id="which">${s.aacEpisodes.slice(0, 12).map(e => `<li>Episode ${e.n}. ${esc(e.title)}${e.date ? ` <span>${e.date}</span>` : ''}</li>`).join('')}${s.aacEpisodes.length > 12 ? `<li><span>And ${s.aacEpisodes.length - 12} more</span></li>` : ''}</ul>` : '';
    items.push(`<li><span class="fi warn">${ic('fileX')}</span><div><b>${all ? `None of the ${eps(s.episodes)} can come over` : `${eps(plan.excluded)} can't come over`}</b><p>${all ? "They're AAC. Convert them to MP3, then import again." : `${plan.excluded === 1 ? "It's" : "They're"} AAC. Convert ${plan.excluded === 1 ? 'it' : 'them'} to MP3 and add ${plan.excluded === 1 ? 'it' : 'them'} later.`} <button type="button" class="link" data-act="see-which" id="see-which" aria-expanded="${S.seeWhich}" aria-controls="which">${S.seeWhich ? 'Hide' : 'See which'}</button></p>${list}</div></li>`);
  }
  items.push(fact('stay', 'chart', `Stats stay on ${s.host}`));
  if (s.video) items.push(fact('stay', 'video', `Video stays on ${s.host} for now`));
  const label = !plan.canImport ? 'Nothing to import' : plan.excluded ? `Import ${eps(plan.eligible)}` : s.episodes === 1 ? 'Import my episode' : `Import my ${eps(s.episodes)}`;
  return head('Import a copy of your show', 3) +
  `<div class="m-body">
    ${showCard(s)}
    <div class="lead">${ic('info')}<span>Your show stays live on ${esc(s.host)} until you redirect the RSS.</span></div>
    <ul class="facts">${items.join('')}</ul>
  </div>
  <div class="m-foot"><button type="button" class="btn ghost" data-act="back" id="s3-back">Back</button><span class="grow"></span><button type="button" class="btn primary" data-act="import" id="s3-import" ${plan.canImport ? '' : 'aria-disabled="true"'}>${esc(label)}</button></div>
  <p class="m-legal">By importing, you confirm that you own or have a license to this content.</p>`;
}
function fact(kind, icon, title, sub) { return `<li><span class="fi ${kind}">${ic(icon)}</span><div><b>${esc(title)}</b>${sub ? `<p>${esc(sub)}</p>` : ''}</div></li>`; }

/* Step 4 */
function step4() {
  const s = show(), j = S.job;
  const failed = j.status === 'failed';
  return head(failed ? 'Import stopped' : 'Importing your episodes', 0) +
  `<div class="m-body">
    ${showCard(s)}
    <div class="prog" ${failed ? '' : `role="progressbar" aria-labelledby="prog-label" aria-valuemin="0" aria-valuemax="${fmt(j.eligible)}" aria-valuenow="${fmt(j.done)}" aria-valuetext="${fmt(j.done)} of ${eps(j.eligible)}"`}>
      <div class="prog-top"><span id="prog-label" class="num" data-prog-text style="color:var(--ink);font-weight:500">${fmt(j.done)} of ${eps(j.eligible)}</span><span class="num" data-prog-pct>${M.percent(j.done, j.eligible)}%</span></div>
      <div class="bar${failed ? ' stopped' : ' run'}"><i data-prog-bar style="width:${M.percent(j.done, j.eligible)}%"></i></div>
    </div>
    ${failed ? `<div class="msg warning" role="alert">${ic('alert')}<div><h3>We imported ${fmt(j.done)} of ${eps(j.eligible)}, then hit a problem.</h3><p>Nothing changed on ${esc(s.host)}. Try again to bring over the rest.</p></div></div>` :
    `<p class="quiet">Your show stays live on ${esc(s.host)} until you redirect the RSS.</p><p class="quiet">You can close this window. We'll email you when it's done.</p>`}
  </div>
  ${failed ? `<div class="m-foot"><button type="button" class="btn" data-act="close" id="s4-close">Close</button><span class="grow"></span><button type="button" class="btn primary" data-act="retry-import" id="s4-retry" data-autofocus>${ic('refresh')}Try again</button></div>` : ''}`;
}

/* ---------- Import job ---------- */
function startImport() {
  const plan = M.importPlan(show());
  S.job = { eligible: plan.eligible, total: plan.total, excluded: plan.excluded, done: 0, status: 'running', failAt: SC.failPartway ? Math.round(plan.eligible * 0.686) : null, failedOnce: false };
  S.step = 4; S.view = 'show'; S.redirect = 'idle';
  renderModal(); renderPage();
  later(400, tick);
}
function tick() {
  if (!S.job || S.job.status !== 'running') return;
  S.job = M.importStep(S.job, 3);
  paintProgress();
  if (S.job.status === 'running') { later(45, tick); return; }
  if (S.job.status === 'failed') { mail('failed'); announce(`Import stopped at ${fmt(S.job.done)} of ${fmt(S.job.eligible)} episodes.`); refresh(); return; }
  mail('done');
  armMinuteCheck();
  announce(`All ${fmt(S.job.done)} episodes imported.`);
  later(modal.open && S.step === 4 ? 600 : 0, () => {
    if (S.step === 4 && modal.open) closeModal(true);
    S.step = 0; S.hidden = false; S.view = 'show';
    S.fx = 'imported';
    renderPage();
    $('#page').focus({ preventScroll: true });
    $('#scroll').scrollTop = 0;
  });
}
function paintProgress() {
  const j = S.job, p = M.percent(j.done, j.eligible);
  document.querySelectorAll('[data-prog-text]').forEach(e => { e.textContent = e.dataset.progText === 'short' ? `${fmt(j.done)} of ${fmt(j.eligible)} so far` : `${fmt(j.done)} of ${eps(j.eligible)}`; });
  document.querySelectorAll('[data-prog-pct]').forEach(e => { e.textContent = p + '%'; });
  document.querySelectorAll('[data-prog-bar]').forEach(e => { e.style.width = p + '%'; });
  const ss = $('#show-sub'); if (ss && j.status === 'running') ss.textContent = `Importing ${fmt(j.done)} of ${eps(j.eligible)}`;
  document.querySelectorAll('[aria-valuenow]').forEach(e => { e.setAttribute('aria-valuenow', j.done); e.setAttribute('aria-valuetext', `${fmt(j.done)} of ${eps(j.eligible)}`); });
}
function refresh() { if (modal.open) renderModal(); renderPage(); }

/* ---------- Redirect checks ---------- */
let minuteTimer = null;
function armMinuteCheck() {
  clearInterval(minuteTimer);
  const t = token;
  minuteTimer = setInterval(() => { if (t !== token) { clearInterval(minuteTimer); return; } if (canCheck() && S.redirect !== 'checking') runCheck(true); }, 60000);
}
function canCheck() { return S.view === 'show' && S.job && S.job.status === 'done' && !S.moved && S.redirect !== 'found'; }
function runCheck(silent) {
  const result = SC.checks[Math.min(S.checkCount, SC.checks.length - 1)];
  S.checkCount++;
  if (!silent) { S.redirect = 'checking'; renderPage('#check-btn'); announce('Checking ' + show().host + '…'); }
  later(silent ? 0 : 1800, () => {
    const out = M.checkOutcome(result, SC.hours);
    S.lastChecked = timeNow();
    if (out === 'found') return found();
    if (out === 'overdue' && !S.overdueMailed) { S.overdueMailed = true; mail('overdue'); }
    if (silent && S.redirect === 'idle') return; /* nothing new to show before they ask */
    S.redirect = out;
    renderPage('#check-btn');
    if (!silent) announce(out === 'notFound' ? "Not there yet. That's normal. Your show still plays from " + show().host + '.' : out === 'wrong' ? show().host + ' redirects to a different address.' : 'Still no redirect after 24 hours.');
  });
}
function focusTitle() { const t = $('#show-h'); if (t) t.focus({ preventScroll: true }); }
function found() {
  S.redirect = 'found'; S.foundAt = new Date();
  const hadFocus = document.activeElement && document.activeElement.id === 'check-btn';
  renderPage();
  if (hadFocus) { const r = page.querySelector('.r.state-found'); if (r) { r.tabIndex = -1; r.focus({ preventScroll: true }); } }
  announce('Redirect found. Your listeners now hear the show from beehiiv.');
  mail('found');
  later(2200, () => { S.moved = true; S.fx = 'moved'; const card = $('#move-card'); const h0 = card ? card.getBoundingClientRect().height : 0; const hadFocus = document.activeElement && page.contains(document.activeElement) && document.activeElement.classList.contains('r'); renderPage(); morph($('#move-card'), h0); if (hadFocus) focusTitle(); });
}

/* Height morph for a card whose content changes size. Rare moments only. */
function morph(el, h0) {
  if (!el || !h0 || reduceMotion()) return;
  const h1 = el.getBoundingClientRect().height;
  if (Math.abs(h1 - h0) < 4) return;
  el.style.overflow = 'hidden';
  const a = el.animate([{ height: h0 + 'px' }, { height: h1 + 'px' }], { duration: 300, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  a.onfinish = a.oncancel = () => { el.style.overflow = ''; };
}

/* ---------- Page ---------- */
const page = $('#page');
function renderPage(focusSel) {
  const prev = document.activeElement && document.activeElement.id;
  page.innerHTML = S.view === 'show' ? showPage() : podcastsPage();
  page.classList.remove('fx-enter', 'fx-moved');
  if (S.fx && !reduceMotion()) {
    void page.offsetWidth;
    if (S.fx === 'imported') { page.classList.add('fx-enter'); const s = page.querySelector('.step.done'); if (s) s.classList.add('fx-draw'); }
    if (S.fx === 'moved') page.classList.add('fx-moved');
  }
  S.fx = null;
  $('#top-title').textContent = S.view === 'show' ? show().name : 'Podcasts';
  const t = (focusSel && page.querySelector(focusSel)) || (prev && page.querySelector('#' + CSS.escape(prev)));
  if (t && !modal.open) t.focus({ preventScroll: true });
}
function podcastsPage() {
  return `<nav class="crumbs" aria-label="Breadcrumb">${ic('home')}${ic('right')}<b>Podcasts</b></nav>
  <section class="empty" aria-labelledby="pod-h">
    <div class="empty-mark">${ic('mic')}</div>
    <h1 id="pod-h">Podcasts</h1>
    <p>Host your podcast on beehiiv. Import a show you already have, or create a new one to start publishing episodes.</p>
    <div class="row"><button type="button" class="btn primary" data-act="start" id="start-import">Import a podcast</button><button type="button" class="btn" data-act="boundary" data-msg="Creating a new show is outside this prototype." id="create-show">Create a show</button></div>
    <p class="empty-links"><button type="button" class="link" data-act="boundary" data-msg="Opens beehiiv's podcast help in a new tab. The prototype doesn't open it.">Learn more about podcasts</button></p>
  </section>`;
}
function tabsHTML(active) {
  /* Today's tabs (capture 11) without Distribution: the PRD moves the podcast apps onto this page. */
  return `<nav class="tabs" aria-label="Show sections">${['Episodes', 'Analytics', 'Monetization'].map(t => `<button type="button" class="tab${t === active ? ' on' : ''}" ${t === active ? 'aria-current="page"' : `data-act="boundary" data-msg="The ${t} tab stays as it is today."`}>${t}${t === 'Monetization' ? '<span class="new">New</span>' : ''}</button>`).join('')}</nav>`;
}
function episodesCard(s, n) {
  const list = [['What we shipped in November', 'Nov 28'], ['Pricing a tiny product', 'Nov 21'], ['Hiring the first engineer', 'Nov 14']];
  const rows = n ? list.slice(0, Math.min(3, n)).map((e, i) => `<li>${cover(s)}<div><b>${esc(e[0])}</b><span>Episode ${s.episodes - i} · Published ${e[1]} on ${esc(s.host)}</span></div></li>`).join('') : '';
  return `<section class="card" aria-label="Episodes">${n ? `<ul class="ep-list">${rows}</ul>` : `<p class="ep-empty">Episodes show up here as they come over.</p>`}</section>`;
}
function existingPage(s) {
  const eps3 = [['Episode 312', 'What we shipped in November', 'Nov 28'], ['Episode 311', 'Pricing a tiny product', 'Nov 21'], ['Episode 310', 'Hiring the first engineer', 'Nov 14']];
  return `<nav class="crumbs" aria-label="Breadcrumb">${ic('home')}${ic('right')}<span>Podcasts</span>${ic('right')}<b>${esc(s.name)}</b></nav>
  <section class="show-head" aria-labelledby="show-h">${cover(s)}<div class="t"><h1 id="show-h" tabindex="-1">${esc(s.name)}<span class="badge live">Live</span></h1><div class="sub num">${esc(eps(s.episodes))} · on beehiiv</div></div>
    <div class="acts"><button type="button" class="btn primary" data-act="new-episode" id="new-ep">New episode</button><button type="button" class="btn" data-act="boundary" data-msg="Show details stay as they are today." id="edit-details">Edit details</button></div></section>
  ${tabsHTML('Episodes')}${episodesCard(s, s.episodes)}`;
}
function showPage() {
  const s = show(), j = S.job;
  if (S.existing) return existingPage(s);
  const importing = j && j.status === 'running', failed = j && j.status === 'failed', imported = j && j.status === 'done';
  const moved = S.moved;
  const count = imported ? j.done : s.episodes;
  const sub = importing ? `Importing ${fmt(j.done)} of ${eps(j.eligible)}` : failed ? `${fmt(j.done)} of ${eps(j.eligible)} imported` : `${eps(count)} · ${moved ? 'now on beehiiv' : 'still live on ' + s.host}`;
  let banner = '';
  if (importing) banner = `<div class="banner info">${ic('layers')}<div class="bt"><b>Importing your episodes.</b> <span class="num" data-prog-text="short">${fmt(j.done)} of ${fmt(j.eligible)} so far</span>. We'll email you when it's done.<div class="bar run"><i data-prog-bar style="width:${M.percent(j.done, j.eligible)}%"></i></div></div></div>`;
  if (failed) banner = `<div class="banner warning" role="alert">${ic('alert')}<div class="bt"><b>We imported ${fmt(j.done)} of ${eps(j.eligible)}, then hit a problem.</b> Nothing changed on ${esc(s.host)}. Try again to bring over the rest.<div class="bacts"><button type="button" class="btn sm primary" data-act="retry-import" id="page-retry">${ic('refresh')}Try again</button></div></div></div>`;
  if (imported && !moved) banner = j.excluded
    ? `<div class="banner success" role="status">${ic('check')}<div class="bt"><b>${eps(j.done)} imported.</b> Your show is still live on ${esc(s.host)}. The ${eps(j.excluded)} in AAC stayed there.</div></div>`
    : `<div class="banner success" role="status">${ic('check')}<div class="bt"><b>${j.done === 1 ? 'Your episode is imported.' : `All ${eps(j.done)} imported.`}</b> Your show is still live on ${esc(s.host)}.</div></div>`;
  if (moved) banner = `<div class="banner success" role="status">${ic('check')}<div class="bt"><b>Redirect found.</b> Your listeners now hear the show from beehiiv. Keep your ${esc(s.host)} account until ${M.keepUntil(S.foundAt || new Date())}, then you can cancel it.</div></div>`;

  const done = (imported ? 1 : 0) + (moved ? 1 : 0);
  return `<nav class="crumbs" aria-label="Breadcrumb">${ic('home')}${ic('right')}<button type="button" class="link" style="color:var(--muted);font-weight:400" data-act="go-podcasts">Podcasts</button>${ic('right')}<b>${esc(s.name)}</b></nav>
  <section class="show-head" aria-labelledby="show-h">${cover(s)}
    <div class="t"><h1 id="show-h" tabindex="-1">${esc(s.name)}${moved ? '<span class="badge live">Live</span>' : ''}</h1><div class="sub num" id="show-sub">${esc(sub)}</div></div>
    <div class="acts"><button type="button" class="btn${moved ? ' primary' : ''}" id="new-ep" data-act="new-episode" ${moved ? '' : 'aria-disabled="true" aria-describedby="new-ep-why"'}>New episode</button><span class="sr" id="new-ep-why">Publishing opens once we find the redirect on ${esc(s.host)}.</span><button type="button" class="btn" data-act="boundary" data-msg="Show details stay as they are today." id="edit-details">Edit details</button></div>
  </section>

  ${banner}
  <section class="card" id="move-card" aria-labelledby="move-h">
    <div class="card-h"><h2 id="move-h">Finish moving your show</h2><span class="badge count num">${done} of 3 done</span><span class="segs" aria-hidden="true"><i class="${done >= 1 ? 'on' : ''}"></i><i class="${done >= 2 ? 'on' : ''}"></i><i></i></span></div>
    <ol class="steps">
      ${stepImport(s, j)}
      ${stepRedirect(s, j)}
      ${stepApps(s)}
    </ol>
  </section>
  ${moved && SC.plan === 'free' ? `<div class="plan-note">${ic('info')}<span>On the Free plan, publishing pauses above 5,000 downloads in a billing month. Your old listeners now count. <button type="button" class="link" data-act="boundary" data-msg="Plans open as they do today." id="see-plans">See plans</button></span></div>` : ''}
  ${tabsHTML('Episodes')}${episodesCard(s, j ? j.done : 0)}`;
}
function stepImport(s, j) {
  if (!j) return '';
  if (j.status === 'done') return `<li class="step done"><span class="ico">${ic('check')}</span><h3>Import ${eps(j.done)}</h3></li>`;
  if (j.status === 'failed') return `<li class="step now"><span class="ico" style="border-color:var(--warning);color:var(--warning)">${ic('alert')}</span><h3>Import ${eps(j.eligible)}</h3><p class="s-sub">Stopped at ${fmt(j.done)} of ${eps(j.eligible)}. Try again to bring over the rest.</p></li>`;
  return `<li class="step now"><span class="ico"><span class="spin" style="width:12px;height:12px;color:var(--violet)"></span></span><h3>Import ${eps(j.eligible)}</h3><p class="s-sub">In progress</p></li>`;
}
function stepRedirect(s, j) {
  const host = s.host, H = HOSTS[host] || {};
  if (S.moved) return `<li class="step done"><span class="ico">${ic('check')}</span><h3>Redirect your RSS from ${esc(host)}</h3></li>`;
  if (!j || j.status !== 'done') return `<li class="step later"><span class="ico">${ic('lock')}</span><h3>Set the redirect on ${esc(host)}</h3><p class="s-sub">Opens when the import finishes.</p></li>`;
  return `<li class="step now"><span class="ico"></span><h3>Set the redirect on ${esc(host)}</h3><p class="s-sub">Your show keeps playing the whole time.</p>
    <ol class="rows">
      <li class="r"><span class="n">1</span><div><b>Copy RSS</b><div class="rs">Your beehiiv RSS</div><div class="rss-field"><input id="rss-input" readonly value="https://${BEEHIIV_RSS}" aria-label="Your beehiiv RSS"><button type="button" class="btn sm" data-act="copy-rss" id="copy-rss">${S.rowCopied ? `<span class="fx-swap">${ic('check')}Copied</span>` : ic('copy') + 'Copy'}</button></div></div><div class="ra"></div></li>
      <li class="r"><span class="n">2</span><div><b>Open redirect on ${esc(host)}</b><div class="rs">${H.redirect ? esc(H.redirect) : `Find the Redirect setting in your ${esc(host)} account`}</div></div><div class="ra"><button type="button" class="btn sm" data-act="boundary" data-msg="Opens ${esc(host)}'s Redirect tab in a new tab. The prototype doesn't open it." id="open-host">Open ${esc(host)}${ic('ext')}</button></div></li>
      <li class="r"><span class="n">3</span><div><b>Follow ${esc(host)}'s instructions</b><div class="rs">Paste your RSS and confirm the redirect</div></div><div class="ra"><button type="button" class="btn sm" data-act="boundary" data-msg="Opens ${esc(host)}'s own redirect guide in a new tab. The prototype doesn't open it." id="open-guide">Open the guide${ic('ext')}</button></div></li>
      ${checkRow(host)}
    </ol>
  </li>`;
}
function checkRow(host) {
  const st = S.redirect;
  const at = S.lastChecked ? `<div class="checked-at num">Last checked at ${S.lastChecked}. We check again every minute.</div>` : '';
  if (st === 'checking') return `<li class="r state-checking" aria-busy="true"><span class="n"><span class="spin"></span></span><div><b>Checking ${esc(host)}…</b><div class="rs">We open your ${esc(host)} RSS and look for the redirect to beehiiv.</div></div><div class="ra"><button type="button" class="btn sm busy" aria-disabled="true" id="check-btn">Checking…</button></div></li>`;
  if (st === 'notFound') return `<li class="r state-notFound"><span class="n">${ic('clock')}</span><div><b>Not there yet. That's normal.</b><div class="rs">Your show still plays from ${esc(host)}. Nothing is broken.</div></div><div class="ra"><button type="button" class="btn sm" data-act="check" id="check-btn">${ic('refresh')}Check again</button></div>
      <div class="r-more"><ul class="when"><li><div><b>Usually within an hour</b><p>We find the redirect, email you and unlock publishing. Podcast apps then follow it by themselves.</p></div></li><li><div><b>Still nothing after 24 hours</b><p>We email you what to check.</p></div></li></ul></div>
      <div class="r-foot">You can close this page. Didn't confirm the redirect on ${esc(host)} yet? <button type="button" class="link" data-act="boundary" data-msg="Opens ${esc(host)}'s own redirect guide in a new tab. The prototype doesn't open it." id="guide-2">Open the guide</button>${at}</div></li>`;
  if (st === 'overdue') return `<li class="r state-overdue"><span class="n">${ic('alert')}</span><div><b>Still no redirect after 24 hours</b><div class="rs">We emailed you what to check. Your show still plays from ${esc(host)}.</div></div><div class="ra"><button type="button" class="btn sm" data-act="check" id="check-btn">${ic('refresh')}Check again</button></div>
      <div class="r-foot">Check that ${esc(host)} shows your beehiiv RSS in its Redirect field, and that you saved it. <button type="button" class="link" data-act="boundary" data-msg="Opens ${esc(host)}'s own redirect guide in a new tab. The prototype doesn't open it." id="guide-3">Open the guide</button>${at}</div></li>`;
  if (st === 'wrong') return `<li class="r state-wrong"><span class="n">${ic('alert')}</span><div><b>${esc(host)} redirects to a different address</b><div class="rs">Your listeners won't reach beehiiv yet. Paste your beehiiv RSS into ${esc(host)}'s Redirect field, then check again.</div></div><div class="ra"><button type="button" class="btn sm" data-act="check" id="check-btn">${ic('refresh')}Check again</button></div><div class="r-foot">${at}</div></li>`;
  if (st === 'found') return `<li class="r state-found" role="status"><span class="n">${ic('check')}</span><div><b>Redirect found</b><div class="rs">Your listeners now hear the show from beehiiv. We email you too.</div></div><div class="ra"></div></li>`;
  return `<li class="r"><span class="n">4</span><div><b>Check the redirect now</b><div class="rs">We also check every minute. You can close this page.</div></div><div class="ra"><button type="button" class="btn sm primary" data-act="check" id="check-btn">Check now</button></div></li>`;
}
function stepApps(s) {
  if (!S.moved) {
    const teaser = APPS.slice(0, 6).map(a => `<span class="tile" style="background:${a.c}">${a.l}</span>`).join('');
    return `<li class="step later"><span class="ico">${ic('lock')}</span><h3>Connect your podcast apps</h3><p class="s-sub">Opens after the redirect. Spotify, Apple Podcasts and 7 more.</p><div class="apps-teaser" aria-hidden="true">${teaser}</div></li>`;
  }
  const list = (S.appsMore ? APPS : APPS.slice(0, 6)).map(a => `<li class="app-row"><span class="tile" style="background:${a.c}" aria-hidden="true">${a.l}</span><div><b>${a.n}</b><span>${esc(a.d)}</span></div><button type="button" class="btn sm${a.b.startsWith('Sync') ? ' primary' : ''}" data-act="boundary" data-msg="${esc(a.n)} connects as it does today. Not part of this prototype." aria-label="${esc(a.b === 'Set up' ? 'Set up ' + a.n : a.b)}">${esc(a.b)}</button></li>`).join('');
  return `<li class="step now"><span class="ico"></span><h3>Connect your podcast apps</h3><p class="s-sub">0 of 9 connected. Your show already plays there through the redirect.</p>
    <div style="grid-column:1/3;margin-top:12px"><ul class="apps${S.appsFx ? ' fx-more' : ''}">${list}</ul><button type="button" class="link more" data-act="apps-more" id="apps-more" aria-expanded="${S.appsMore}">${S.appsMore ? 'Show fewer' : 'Show 3 more'}</button></div></li>`;
}

/* ---------- Drawer: cases and email previews ---------- */
const drawer = $('#drawer');
let drawerMode = null;
drawer.addEventListener('click', e => { if (e.target === drawer) drawer.close(); });
function openDrawer(mode) {
  drawerMode = mode;
  if (mode === 'mail') { S.unread = 0; paintMailCount(); }
  drawer.innerHTML = mode === 'mail' ? mailDrawer() : casesDrawer();
  if (!drawer.open) drawer.showModal();
  const f = drawer.querySelector('.x'); f && f.focus();
}
function mailText(kind) {
  const s = show(), host = s.host;
  const T = {
    done: [S.job && S.job.done === 1 ? 'Your episode is on beehiiv' : `Your ${S.job ? eps(S.job.done) : 'episodes'} are on beehiiv`, `${s.name} is copied to beehiiv. It's still live on ${host}. Next, set the redirect on ${host}, so your listeners hear the show from beehiiv.`, 'Finish moving your show'],
    failed: [`Your import stopped at ${S.job ? S.job.done : 0} of ${S.job ? S.job.eligible : 0} episodes`, `Nothing changed on ${host}. Try again to bring over the rest.`, 'Try again'],
    found: [`Your listeners now hear ${s.name} from beehiiv`, `We found the redirect on ${host}, and publishing is unlocked. Keep your ${host} account until ${M.keepUntil(S.foundAt || new Date())}, then you can cancel it.`, 'Publish an episode'],
    overdue: ["We haven't seen your redirect yet", `It's been 24 hours, and ${host} still plays your show from its own RSS. Check that you pasted your beehiiv RSS in ${(HOSTS[host] || {}).redirect || 'the Redirect setting'}, and that you saved it.`, 'Open the guide']
  };
  return T[kind];
}
function mailDrawer() {
  const body = S.mails.length ? S.mails.map(m => { const t = m.t; return `<article class="mail"><div class="mail-meta"><span>beehiiv</span><span class="num">${m.at}</span></div><h3>${esc(t[0])}</h3><p>${esc(t[1])}</p><span class="fake-btn">${esc(t[2])}</span></article>`; }).join('')
    : `<p class="mail-empty">No emails yet. They show up here as the move goes on.</p>`;
  return `<div class="d-head"><h2 id="d-title">Email previews</h2><button type="button" class="x" data-act="drawer-close" aria-label="Close">${ic('x')}</button></div><div class="d-body"><p class="d-note">What beehiiv would send at each moment. Nothing is sent from this prototype. The emails are placeholders and out of scope for this version.</p>${body}</div>`;
}
const CASES = [
  ['The flow', [
    ['start', 'Start, no shows yet', 'Step 1'],
    ['s1-search', 'Search by name', 'Step 1'],
    ['s1-paste', 'Paste the RSS', 'Step 1'],
    ['s2', 'Dynamic ads spotted', 'Step 2'],
    ['s2-none', 'No dynamic ads spotted', 'Step 2'],
    ['s3', 'Every episode comes over', 'Step 3'],
    ['s4', 'Importing', 'Step 4'],
    ['s4-closed', 'Window closed while importing', 'Step 4'],
    ['s5', 'Waiting for the redirect', 'Step 5'],
    ['s5-notfound', 'Not there yet', 'Step 5'],
    ['s5-auto', 'The minute check finds it', 'Step 5'],
    ['s6', 'Redirect found', 'Step 6']
  ]],
  ['Checked as soon as they pick a show', [
    ['duplicate', 'Already on beehiiv', 'Step 1'],
    ['capacity', 'No room on the plan', 'Step 1'],
    ['unknownRedirect', 'Host has no redirect we know of', 'Step 1']
  ]],
  ["The search or link didn't work", [
    ['youtube', 'A YouTube link', 'Step 1'],
    ['noMatch', 'No show matches the name', 'Step 1']
  ]],
  ["We can't use the RSS", [
    ['moved', 'Moved, removed or mistyped', 'Step 1'],
    ['down', 'Host is down or slow', 'Step 1'],
    ['blocked', 'Host blocks beehiiv', 'Step 1'],
    ['private', 'Private or for members only', 'Step 1'],
    ['locked', 'Locked against moving', 'Step 1'],
    ['empty', 'No episodes', 'Step 1']
  ]],
  ['Import', [
    ['aac', "3 episodes can't come over", 'Step 3'],
    ['audio', 'Audio only, no video line', 'Step 3'],
    ['fail', 'Import stops partway', 'Step 4']
  ]],
  ['Edge cases beyond the PRD', [
    ['overdue', 'No redirect after 24 hours', 'Step 5', 1],
    ['wrong', 'Redirect points somewhere else', 'Step 5', 1],
    ['all-aac', 'Every episode is AAC', 'Step 3', 1],
    ['long', 'Very long show name', 'Steps 1 to 6', 1],
    ['one', 'A show with 1 episode', 'Steps 1 to 6', 1],
    ['huge', 'A show with 2,418 episodes', 'Steps 1 to 6', 1],
    ['lite', 'On the Lite plan, no Free note', 'Step 6', 1]
  ]]
];
function casesDrawer() {
  return `<div class="d-head"><h2 id="d-title">Cases</h2><button type="button" class="x" data-act="drawer-close" aria-label="Close">${ic('x')}</button></div><div class="d-body"><p class="d-note">Jump to any moment in the PRD. Each case starts from a clean state. Grouped as in the PRD.</p>${CASES.map(g => `<div class="case-g">${esc(g[0])}</div>${g[1].map(c => `<button type="button" class="case${c[3] ? ' beyond' : ''}" data-case="${c[0]}">${esc(c[1])}<small>${c[3] ? 'Proposed. ' : ''}${esc(c[2])}</small></button>`).join('')}`).join('')}</div>`;
}

function jump(id) {
  token++; clearInterval(minuteTimer);
  const mails = S.mails, unread = S.unread;
  fresh(); S.mails = mails; S.unread = unread;
  if (drawer.open) drawer.close();
  closeModal();
  const toStep1 = (q, cb) => { S.step = 1; openModal(); typeInto(q, cb); };
  const toStep2 = () => { S.picked = curShow(); S.pickedVia = 'search'; S.query = S.picked.name; S.results = [S.picked]; S.active = 0; S.detect = 'idle'; startDetect(); S.step = 2; openModal(); };
  const toStep3 = () => { S.picked = curShow(); S.query = S.picked.name; S.results = [S.picked]; S.detect = SC.dynamic ? 'dynamic' : 'none'; S.answers = M.applyDetection(S.answers, S.detect); S.step = 3; openModal(); };
  const imported = (state) => { S.picked = curShow(); S.query = S.picked.name; const plan = M.importPlan(S.picked); S.job = { eligible: plan.eligible, total: plan.total, excluded: plan.excluded, done: plan.eligible, status: 'done' }; S.view = 'show'; S.redirect = state || 'idle'; armMinuteCheck(); };
  const rss = 'https://feeds.buzzsprout.com/1234567.rss';
  switch (id) {
    case 'start': break;
    case 's1-search': toStep1('The Weekly Build'); break;
    case 's1-paste': toStep1(rss); break;
    case 's2': toStep2(); break;
    case 's2-none': SC.dynamic = false; toStep2(); break;
    case 's3': toStep3(); break;
    case 's4': toStep3(); startImport(); break;
    case 's4-closed': toStep3(); startImport(); later(1200, onClose); break;
    case 's5': imported(); break;
    case 's5-notfound': imported('notFound'); S.lastChecked = timeNow(); S.checkCount = 1; SC.checks = ['notFound']; break;
    case 's5-auto': imported('notFound'); S.lastChecked = timeNow(); S.checkCount = 1; SC.checks = ['notFound', 'found']; later(3000, () => runCheck(true)); break;
    case 's6': imported(); S.redirect = 'found'; S.moved = true; S.foundAt = new Date(); break;
    case 'duplicate': SC.duplicate = true; toStep1('The Weekly Build', true); break;
    case 'capacity': SC.planFull = true; toStep1('The Weekly Build', true); break;
    case 'unknownRedirect': SC.redirectKnown = false; toStep1('The Weekly Build', true); break;
    case 'youtube': toStep1('https://www.youtube.com/@theweeklybuild'); break;
    case 'noMatch': toStep1('Weekly Bild Show'); break;
    case 'moved': case 'down': case 'blocked': case 'private': case 'locked': case 'empty': SC.rss = id; toStep1(rss); break;
    case 'aac': SC.aac = true; toStep3(); break;
    case 'audio': SC.video = false; toStep3(); break;
    case 'fail': SC.failPartway = true; toStep3(); startImport(); break;
    case 'overdue': SC.hours = 25; SC.checks = ['notFound']; imported('overdue'); S.lastChecked = timeNow(); S.overdueMailed = true; mail('overdue'); break;
    case 'wrong': SC.checks = ['wrong', 'found']; imported('wrong'); S.lastChecked = timeNow(); S.checkCount = 1; break;
    case 'all-aac': SC.allAac = true; SC.episodes = 4; toStep3(); break;
    case 'long': SC.name = "Aleksandra Wiśniewska-Kowalczyk's Weekly Conversations About Building Small Software Companies"; toStep1('Aleksandra', true); break;
    case 'one': SC.episodes = 1; toStep3(); break;
    case 'huge': SC.episodes = 2418; SC.aac = true; toStep3(); break;
    case 'lite': SC.plan = 'lite'; imported(); S.redirect = 'found'; S.moved = true; S.foundAt = new Date(); break;
  }
  renderPage();
  paintMailCount();
  if (!modal.open) $('#page').focus({ preventScroll: true });
  $('#scroll').scrollTop = 0;
}
function typeInto(q, autoPick) {
  const input = $('#q');
  S.query = q; input.value = q;
  onQuery(q);
  if (autoPick) later(520, () => { if (S.results[0]) { S.active = 0; pick(S.results[0], 'search'); } });
}

/* ---------- Copy ---------- */
async function copy(text, onOk, onFail) {
  try { await navigator.clipboard.writeText(text); onOk(); }
  catch (e) { onFail(); }
}

/* ---------- Events ---------- */
document.addEventListener('click', e => {
  const c = e.target.closest('[data-case]');
  if (c) { jump(c.dataset.case); return; }
  const opt = e.target.closest('[data-pick]');
  if (opt) { const list = S.pickedVia === 'rss' && S.picked ? [S.picked] : S.results; const s = list[+opt.dataset.pick]; if (s) { S.active = +opt.dataset.pick; pick(s, S.pickedVia === 'rss' ? 'rss' : 'search'); } return; }
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const act = b.dataset.act;
  const s = show();
  switch (act) {
    case 'start': S.step = S.step || 1; if (!S.step) S.step = 1; openModal(); break;
    case 'close': onClose(); break;
    case 'clear': $('#q').value = ''; onQuery(''); $('#q').focus(); break;
    case 'help': S.help = !S.help; paintS1(); break;
    case 's1-next': s1Next(); break;
    case 'open-existing': jump('s6'); S.existing = true; renderPage(); focusTitle(); toast(`${s.name} is already on beehiiv. Here it is.`); break;
    case 'upgrade': toast('Checkout opens here in beehiiv. The prototype skips it and acts as if you upgraded to Lite.', 'sparkle'); SC.plan = 'lite'; SC.planFull = false; S.acked.add('capacity'); S.issue = currentIssue(); if (!S.issue) { startDetect(); S.step = 2; renderModal(); } else paintS1(); break;
    case 'import-anyway': S.acked.add('unknownRedirect'); S.issue = currentIssue(); if (!S.issue) { startDetect(); S.step = 2; renderModal(); } else paintS1(); break;
    case 'copy-redirect': case 'copy-blocked': {
      const text = noteText(act, s);
      copy(text, () => { S.copied = act; S.note = null; paintS1(); toast(`Note copied. Paste it into an email to ${s.host}.`, 'check'); later(2400, () => { if (S.copied === act) { S.copied = null; paintS1(); } }); },
        () => { S.note = text; paintS1(); const t = $('#note-ta'); if (t) { t.focus(); t.select(); } });
      break; }
    case 'paste-other': $('#q').value = ''; onQuery(''); $('#q').focus(); break;
    case 'retry-read': S.downTries++; pick(S.picked, S.pickedVia); break;
    case 'host-lock': toast(`Opens the setting on ${s.host} in a new tab. The prototype doesn't open it.`, 'ext'); break;
    case 'prem': S.answers.premium = b.dataset.v; renderModal('#prem-' + b.dataset.v); break;
    case 'ad': S.answers.ads = M.toggleAd(S.answers.ads, b.dataset.v); S.answers.adsTouched = true; S.answers.adsFromDetection = false; S.adsError = false; S.fxEl = '#ad-' + b.dataset.v; renderModal('#ad-' + b.dataset.v); break;
    case 'back': S.step = Math.max(1, S.step - 1); renderModal(S.step === 1 ? '#s1-next' : '#s2-next'); break;
    case 's2-next': if (S.answers.premium !== 'yes' && !S.answers.ads.size) { S.adsError = true; renderModal('#ad-baked'); return; } S.step = 3; renderModal(); break;
    case 'see-which': S.seeWhich = !S.seeWhich; renderModal('#see-which'); break;
    case 'import': if (b.getAttribute('aria-disabled') === 'true') return; startImport(); break;
    case 'retry-import': S.job = M.retryImport(S.job); S.hidden = false; if (!modal.open && S.step === 4) { /* page retry */ } refresh(); later(300, tick); announce('Trying again.'); break;
    case 'copy-rss': copy('https://' + BEEHIIV_RSS, () => { S.rowCopied = true; renderPage('#copy-rss'); toast('RSS copied.', 'check'); later(2400, () => { S.rowCopied = false; renderPage(); }); }, () => { toast('Copying didn\'t work here. Select the address and copy it.', 'info'); const inp = $('#rss-input'); if (inp) { inp.focus(); inp.select(); } }); break;
    case 'check': if (S.redirect === 'checking') return; runCheck(false); break;
    case 'new-episode': if (b.getAttribute('aria-disabled') === 'true') toast(`Publishing opens once we find the redirect on ${s.host}.`, 'lock'); else toast('The episode editor opens as it does today.'); break;
    case 'apps-more': S.appsMore = !S.appsMore; S.appsFx = S.appsMore; { const card = $('#move-card'); const h0 = card.getBoundingClientRect().height; renderPage('#apps-more'); morph($('#move-card'), h0); } S.appsFx = false; break;
    case 'go-podcasts': if (S.job) toast("This prototype stays on your show's page."); else { S.view = 'podcasts'; renderPage(); } closeSide(); break;
    case 'boundary': toast(b.dataset.msg || 'Outside this prototype.', b.dataset.msg && b.dataset.msg.startsWith('Opens') ? 'ext' : 'info'); closeSide(); break;
    case 'menu': toggleSide(); break;
    case 'open-cases': openDrawer('cases'); break;
    case 'open-mail': openDrawer('mail'); break;
    case 'drawer-close': drawer.close(); break;
    case 'restart': jump('start'); toast('Restarted from the beginning.'); break;
  }
});

/* Step 1 typing and keyboard */
document.addEventListener('input', e => { if (e.target.id === 'q') onQuery(e.target.value); });
document.addEventListener('keydown', e => {
  if (e.target.id === 'q') {
    const list = S.pickedVia === 'rss' && S.picked ? [S.picked] : S.results;
    if (e.key === 'Escape' && S.query && !S.picked) { e.preventDefault(); e.stopPropagation(); $('#q').value = ''; onQuery(''); return; }
    if (e.key === 'ArrowDown' && list.length) { e.preventDefault(); S.active = (S.active + 1) % list.length; paintS1(); }
    else if (e.key === 'ArrowUp' && list.length) { e.preventDefault(); S.active = (S.active - 1 + list.length) % list.length; paintS1(); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (S.picked && !S.reading && !S.issue) s1Next();
      else if (list[S.active] && !(S.picked && S.picked.id === list[S.active].id)) pick(list[S.active], S.pickedVia === 'rss' ? 'rss' : 'search');
    }
  }
  const radio = e.target.closest && e.target.closest('[role="radio"]');
  if (radio && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
    e.preventDefault();
    const v = radio.dataset.v === 'yes' ? 'no' : 'yes';
    S.answers.premium = v; renderModal('#prem-' + v);
  }
  if (e.key === 'Escape' && $('#side').classList.contains('open')) closeSide();
});
document.addEventListener('paste', e => { if (e.target.id === 'q') setTimeout(() => onQuery(e.target.value), 0); });

/* Phone navigation */
function toggleSide() { const o = $('#side').classList.toggle('open'); $('#menu-btn').setAttribute('aria-expanded', String(o)); }
function closeSide() { $('#side').classList.remove('open'); $('#menu-btn').setAttribute('aria-expanded', 'false'); }

/* App shell. Labels and order from the live sidebar (captures 09 and 11, 4 December 2026). */
const NAV = [
  [null, [['grid', 'Dashboard']]],
  ['Publish', [['news', 'Newsletter', 1], ['globe', 'Website', 1], ['mic', 'Podcasts', 2], ['chat', 'Community']]],
  ['Audience', [['users', 'Subscribers', 1], ['zap', 'Automations']]],
  ['Monetize', [['megaphone', 'Ad Network', 1], ['box', 'Products'], ['coin', 'Tip jar'], ['star', 'Paid recommendations', 1], ['repeat', 'Subscriptions']]],
  ['Grow', [['star', 'Recommendations', 1], ['gift', 'Referral program']]]
];
$('#nav').innerHTML = NAV.map(([h, items]) => (h ? `<div class="nav-h">${h}</div>` : '') + items.map(([i, t, kids]) => {
  if (kids === 2) return `<button class="nav" type="button" data-act="go-podcasts" aria-expanded="true">${ic(i)}<span>${t}</span>${ic('down', 'chev')}</button>
    <button class="nav sub on" type="button" data-act="go-podcasts" aria-current="page">Shows</button>
    <button class="nav sub" type="button" data-act="boundary" data-msg="Campaigns stay as they are today.">Campaigns</button>
    <button class="nav sub" type="button" data-act="boundary" data-msg="Podcast analytics stay as they are today.">Analytics</button>`;
  return `<button class="nav" type="button" data-act="boundary" data-msg="${t} is outside this prototype.">${ic(i)}<span>${t}</span>${kids ? ic('right', 'chev') : ''}</button>`;
}).join('')).join('');
$('#side-foot').innerHTML = `<button class="nav ask" type="button" data-act="boundary" data-msg="Ask beehiiv is outside this prototype.">${ic('sparkle')}<span>Ask beehiiv</span><kbd>⌘J</kbd></button><button class="nav" type="button" data-act="boundary" data-msg="Settings are outside this prototype.">${ic('gear')}<span>Settings</span></button>`;
$('#side-search').innerHTML = ic('search') + '<span>Search…</span><kbd>⌘K</kbd>';
$('#pub-chev').innerHTML = ic('down');
$('#new-btn').innerHTML = ic('plus') + 'New';
$('#new-more').innerHTML = ic('down');
$('#menu-btn').innerHTML = ic('menu');
$('#collapse').innerHTML = ic('panel');
$('#top-links').innerHTML = ['View site', 'Wallet', 'Partner Dashboard', 'Help'].map(t => `<button type="button" data-act="boundary" data-msg="${t} is outside this prototype.">${t}</button>`).join('') +
  `<button type="button" class="ib" data-act="boundary" data-msg="The calendar is outside this prototype." aria-label="Calendar">${ic('cal')}</button><button type="button" class="ib" data-act="open-mail" aria-label="Email previews">${ic('bell')}</button>`;

/* Deep link to a case: #case-s5 */
function fromHash() { const m = location.hash.match(/^#case-([a-z0-9-]+)$/i); if (m) jump(m[1]); else renderPage(); }
window.addEventListener('hashchange', fromHash);
fromHash();
}
