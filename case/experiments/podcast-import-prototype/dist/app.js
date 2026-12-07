import {createState, restoreState, transition, derived, canSearch, SCENARIOS, redirectOperation} from './model.js?v=20261207.2';
import {escapeHTML as e, icon as sharedIcon, button as b, badge} from './library/ui.js';

const extraIcons={gear:'<circle cx="12" cy="12" r="3"/><path d="M10 2h4l.5 3 2 1 2.5-1 2 3.5-2 2v3l2 2-2 3.5-2.5-1-2 1-.5 3h-4l-.5-3-2-1-2.5 1-2-3.5 2-2v-3l-2-2L5 5l2.5 1 2-1Z"/>',home:'<path d="m3 10 9-7 9 7v10H3Z M9 20v-7h6v7"/>',sparkles:'<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5Z M20 2v4m-2-2h4"/>',minus:'<path d="M5 12h14"/>'};
const icon=name=>extraIcons[name]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${extraIcons[name]}</svg>`:sharedIcon(name);
// Browser-only orchestration. All business transitions live in the pure model.
const KEY = 'beehiiv-podcast-prototype-v1';
const wizard = document.querySelector('#wizard');
const aux = document.querySelector('#aux');
const notificationCenter=document.querySelector('#notification-center');
const unreadCount=()=>state.notifications.filter(n=>!(state.notificationReadIds||[]).includes(n.id)).length;
const params = new URLSearchParams(location.search);
let state = createState(params.get('scenario') || 'happy');
if (!params.has('scenario')) {
  try { state = restoreState(localStorage.getItem(KEY)) || state; } catch { /* Fresh fixture if storage is unavailable. */ }
}
let candidate = state.selected?.id || null;
let timer, timerKey = '', epoch = 0, auxOpener, view = 'Overview';
let workspaceList=false, menuOpen=false, inputMethod='pointer';
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
function move(element,frames,duration=200) {
  if(!element || reduceMotion.matches || inputMethod==='keyboard') return;
  element.getAnimations().forEach(animation=>animation.cancel());
  element.animate(frames,{duration,easing:'cubic-bezier(.23,1,.32,1)'});
}
document.documentElement.dataset.input='pointer';
document.addEventListener('pointerdown',()=>{inputMethod='pointer';document.documentElement.dataset.input='pointer';});
document.addEventListener('keydown',()=>{inputMethod='keyboard';document.documentElement.dataset.input='keyboard';},true);
let composing = false, checkStartedByUser = false, lastCheckTime = '', toastTimer;
function toast(message) {
  const node=document.querySelector('#toast');
  clearTimeout(toastTimer); node.textContent=message; node.classList.add('visible');
  toastTimer=setTimeout(()=>node.classList.remove('visible'),6000);
}
const scenario = () => SCENARIOS.find(s => s.id === state.scenario);
const feed = () => `https://example.com/beehiiv/${state.selected?.id || 'weekly-build'}.xml`;
const art = show => `<img class="cover" src="cover-${show.artKey === 'blue' ? 'blue' : 'orange'}.svg" alt="" width="64" height="64">`;
const hostBrand = host => `<span class="host-brand">${['Buzzsprout','Libsyn'].includes(host)?`<img src="assets/hosts/${host.toLowerCase()}.${host==='Buzzsprout'?'ico':'png'}" width="18" height="18" alt="">`:''}${e(host)}</span>`;
const textButton = (label, action) => `<button type="button" class="text-button" data-action="${e(action)}">${e(label)}</button>`;
const notice = (title, body, variant='info') => `<div class="notice ${variant}">${icon(variant === 'success' ? 'check' : variant === 'warning' ? 'warning' : 'info')}<div><strong>${e(title)}</strong><p>${e(body)}</p></div></div>`;
const rail = () => `<span><strong>Prototype</strong> · Fictional show, no live changes</span><div class="demo-actions"><button data-action="scenarios">Scenarios & controls</button><button data-action="handoff">Developer handoff</button></div>`;

function dispatch(event, {focus=true}={}) {
  const oldPhase = state.phase, oldProgress=derived(state).progress;
  const wasInWorkflow=wizard.contains(document.activeElement)||document.querySelector('#content')?.contains(document.activeElement);
  const type=typeof event==='string'?event:event.type;
  const wasChecking=state.redirect==='checking';
  const returnCheckFocus=type==='REDIRECT_RESULT'&&checkStartedByUser&&document.activeElement===document.body;
  state = transition(state, event);

  if(type==='CHECK_REDIRECT'&&state.redirect==='checking') {clearTimeout(toastTimer);document.querySelector('#toast').classList.remove('visible');document.querySelector('#toast').textContent='';}
  if(type==='REDIRECT_RESULT' && wasChecking && state.redirect!=='checking') {
    lastCheckTime=new Date().toLocaleTimeString([], {hour:'numeric',minute:'2-digit',second:'2-digit'});
    if(checkStartedByUser) {
      toast(({waiting:'Still waiting. Your show is playing on your current host.',overdue:'Checked just now. Your redirect is still missing.',error:'The check failed. Try again in a moment.', 'wrong-target':'Checked just now. Your RSS points to a different feed.',found:'Redirect found. You can now publish on beehiiv.'})[state.redirect]);
      checkStartedByUser=false;
    }
  }
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* Non-persistent mode still works. */ }
  render((focus || wasInWorkflow) && oldPhase !== state.phase);
  if(type==='CHECK_REDIRECT'&&state.redirect==='checking'&&checkStartedByUser&&!aux.open) document.querySelector('[data-action=cancel-check]')?.focus({preventScroll:true});
  if(type==='SELECT'&&state.searchStatus==='resolving'&&wasInWorkflow) document.querySelector('.loading-line')?.focus({preventScroll:true});
  if(type==='RETRY_IMPORT'&&state.phase==='import'&&!state.failed) document.querySelector('#wizard-title')?.focus({preventScroll:true});
  if(type==='TICK'&&state.phase==='import') move(document.querySelector('.import-track i'),[{transform:`scaleX(${oldProgress/100})`},{transform:`scaleX(${derived(state).progress/100})`}],280);
  if(type==='REDIRECT_RESULT'&&state.redirect==='found') move(document.querySelector('.notice.success'),[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],240);
  if(type==='RESOLVE'&&state.error&&wasInWorkflow) document.querySelector('.inline-error')?.focus({preventScroll:true});
  if(type==='REDIRECT_RESULT'&&state.redirect==='found'&&wasInWorkflow&&document.activeElement===document.body) document.querySelector('#content')?.focus({preventScroll:true});
  if(returnCheckFocus) (document.querySelector('[data-action=check]')||document.querySelector('#content'))?.focus({preventScroll:true});
  schedule();
}
function reset(id,eventType='RESET') {
  epoch++; clearTimeout(timer); clearTimeout(toastTimer); document.querySelector('#toast').classList.remove('visible'); document.querySelector('#toast').textContent=''; composing=false; workspaceList=false; menuOpen=false; timerKey=''; lastCheckTime=''; checkStartedByUser=false; candidate=null; view='Overview'; closeNotifications(); closeAux();
  history.replaceState(null, '', `?scenario=${encodeURIComponent(id)}`);
  dispatch({type:eventType, scenario:id});
  // Direct scenario links initialize a fixture; subsequent reloads resume it.
  history.replaceState(null, '', location.pathname);
}
function schedule() {
  if(composing) { clearTimeout(timer); timerKey=''; return; }
  let key='', event, delay=550;
  if (state.phase === 'find' && state.dialogOpen && state.searchStatus === 'idle' && canSearch(state.query)) { key=`typeahead:${state.requestId}`; event={type:'SEARCH',requestId:state.requestId}; delay=250; }
  else if (state.searchStatus === 'loading') { key=`search:${state.requestId}`; event={type:'SEARCH_DONE',requestId:state.requestId}; }
  else if (state.searchStatus === 'resolving') { key=`resolve:${state.requestId}`; event={type:'RESOLVE',requestId:state.requestId}; }
  else if (state.phase === 'import' && !state.failed) { key=`import:${state.batchId}:${state.imported}`; event={type:'TICK',batchId:state.batchId}; delay=900; }
  else if (state.redirect === 'checking') { key=`redirect:${state.redirectCheckId}`; ({event,delay}=redirectOperation(state,Date.now())); }
  if (key === timerKey) return;
  clearTimeout(timer); timerKey=key;
  if (key) { const currentEpoch=epoch; timer=setTimeout(() => { timerKey=''; if(currentEpoch===epoch) dispatch({...event,at:Date.now()},{focus:false}); }, delay); }
}
setInterval(() => { if (derived(state).importDone && (state.redirect !== 'found'||state.adBreaksStatus==='pending')) dispatch({type:'ADVANCE_TIME',minutes:1,at:Date.now()},{focus:false}); }, 60000);

function shell() {
  const hasShow=state.phase==='show'&&!workspaceList, importing=state.dialogOpen&&state.phase!=='show'&&!workspaceList;
  const nav=(symbol,label,action='boundary:'+label,cls='')=>`<button data-action="${action}" class="${cls}">${icon(symbol)}<span>${label}</span></button>`;
  return `<aside id="workspace-navigation" class="app-sidebar ${menuOpen?'mobile-open':''}"><button class="publication" data-action="boundary:Publication switcher"><span class="publication-avatar">W</span><span>Weekly Studio</span>${icon('down')}</button><button class="workspace-search" data-action="boundary:Search">${icon('search')}<span>Search…</span><kbd>⌘ K</kbd></button>${b('New',{action:'boundary:New',iconName:'plus'})}<nav class="app-nav" aria-label="Main navigation">${nav('grid','Dashboard')}</nav><div class="nav-group">Publish</div><nav class="app-nav" aria-label="Publish">${nav('mail','Newsletter')}${nav('globe','Website')}${nav('mic','Podcasts','podcasts','podcast-parent')}<div class="nav-submenu">${nav('','Shows','podcasts','active')}${nav('','Campaigns')}${nav('','Analytics')}</div>${nav('users','Community')}</nav><div class="nav-group">Audience</div><nav class="app-nav" aria-label="Audience">${nav('users','Subscribers')}${nav('bolt','Automations')}</nav><div class="sidebar-end"><button data-action="boundary:Ask beehiiv">${icon('sparkles')}<span>Ask beehiiv</span><kbd>⌘ J</kbd></button></div></aside>
  <div class="app-layout"><header class="app-header"><button class="icon-control shell-menu" data-action="menu" aria-label="${menuOpen?'Close navigation':'Open navigation'}" aria-controls="workspace-navigation" aria-expanded="${menuOpen}">${icon('grid')}</button><span class="workspace-context">Weekly Studio <span class="plan-label">${e(state.plan)}</span></span><nav class="header-links" aria-label="Workspace shortcuts"><button data-action="boundary:View site">View site</button><button data-action="boundary:Wallet">Wallet</button><button data-action="boundary:Partner Dashboard">Partner Dashboard</button><button data-action="help">Help</button></nav><div class="header-actions"><button class="icon-control notification-control" data-action="notifications" aria-label="Notifications, ${unreadCount()} unread" aria-haspopup="dialog" aria-controls="notification-center" aria-expanded="${notificationCenter.matches(':popover-open')}">${icon('bell')}${unreadCount()?`<span class="notification-count">${unreadCount()}</span>`:''}</button><span class="avatar" aria-label="Demo account">WS</span></div></header><nav class="breadcrumb-bar" aria-label="Breadcrumb"><button data-action="boundary:Dashboard" aria-label="Dashboard">${icon('home')}</button>${icon('chevron')}<button data-action="podcasts">Podcasts</button>${hasShow||importing?`${icon('chevron')}<span>${hasShow?e(state.selected.title):'Import podcast'}</span>`:''}</nav><main class="app-content" id="content" tabindex="-1">${hasShow?showPage():importing?`<div class="import-page-heading"><h1>Import podcast</h1></div><div id="wizard-slot"></div>`:landing()}</main><footer class="workspace-footer"><span>beehiiv</span><span>Prototype · No live changes</span><div><button data-action="scenarios">Scenarios</button><button data-action="handoff">Developer handoff</button>${b("Reset experience",{action:"reset-experience"})}</div></footer></div>`;
}
function landing() {
  const ongoing=state.phase==='import';
  if(state.phase==='show') return `<div class="page-title-row"><div><h1>Podcasts</h1><p>Your shows on beehiiv.</p></div></div><section class="surface progress-card">${art(state.selected)}<div><h2>${e(state.selected.title)}</h2><p>${state.imported} episodes · ${derived(state).canPublish?'On beehiiv':'Redirect needed'}</p>${b('View show',{variant:'secondary',action:'resume'})}</div></section>`;
  return `<div class="page-title-row"><div><h1>Podcasts</h1><p>Create a show or bring your existing podcast to beehiiv.</p></div>${b(state.selected?'Resume import':'Import podcast',{action:'resume',iconName:'download'})}</div>${ongoing?`<section class="surface progress-card">${art(state.selected)}<div><h2>${state.failed?'Your import needs attention':'Importing '+e(state.selected.title)}</h2><p>${state.imported} of ${derived(state).importable} episodes imported. ${state.failed?'Completed episodes are safe.':'You can keep using your dashboard.'}</p><div class="actions-row">${b(state.failed?'Review and retry':'View progress',{variant:'secondary',action:'resume'})}${textButton('Discard import','delete-podcast')}</div></div></section>`:`<section class="empty-card"><div class="empty-icon">${icon('mic')}</div><h2>Your next chapter starts here</h2><p>Bring your show, episodes, and listeners together. Your podcast stays live on your current host while you get set up.</p>${b(state.selected?'Resume your import':'Import an existing podcast',{action:'resume'})}</section>`}`;
}
function selectedShow() {
  const s=state.selected;
  return `<div class="selected-show">${art(s)}<div><strong>${e(s.title)}</strong><p>${hostBrand(s.host)} · ${s.episodes} episodes · ${s.video?'Audio and video':'Audio'}</p></div></div>`;
}
function errorPanel() {
  if(!state.error) return '';
  const err=state.error;
  if(err.code==='no-results') return `<div class="no-results" role="status">${icon('search')}<div><strong>No podcasts found</strong><p>Try another name or paste a public RSS link.</p></div></div>`;
  const primary={duplicate:['Open your show','existing'],capacity:['View upgrade','upgrade'],'unknown-host':['Copy note for my host','host-note'],blocked:['Copy note for my host','host-note'],youtube:['Use a different link','edit-query'],missing:['Use a different link','edit-query'],private:['Paste a different RSS','edit-query'],empty:['Paste a different RSS','edit-query'],unavailable:['Try again','retry-feed'],locked:['Try again','retry-feed'],'all-unsupported':['See unsupported episodes','unsupported']}[err.code];
  const secondary=err.code==='unknown-host'?textButton('Import anyway','import-anyway'):err.code==='blocked'?textButton('Paste a different RSS','edit-query')+textButton('Try again','retry-feed'):err.code==='locked'?textButton('How to unlock my RSS','unlock'):'';
  return `<div class="inline-error" role="alert" tabindex="-1">${notice(err.title,err.message,'warning')}${primary?`<div class="error-actions">${b(primary[0],{variant:'secondary',action:primary[1]})}${secondary}</div>`:''}</div>`;
}
function findScreen() {
  const loading=['loading','resolving'].includes(state.searchStatus);
  const resultRows=state.results.map(s=>`<button class="search-result ${candidate===s.id?'selected':''}" data-action="candidate:${s.id}" aria-pressed="${candidate===s.id}" ${loading?'disabled':''}>${art(s)}<span><strong>${e(s.title)}</strong><small>${hostBrand(s.host)} · ${s.episodes} episodes</small></span><span class="radio-ring" aria-hidden="true"></span></button>`).join('');
  return `<form id="search-form"><label class="search-label" for="show-query">Podcast name or link</label><div class="search-field">${icon('search')}<input id="show-query" autocomplete="off" autofocus placeholder="Try The Weekly Build" value="${e(state.query)}" ${state.error&&state.error.code!=='no-results'?'aria-invalid="true"':''} aria-describedby="search-help"></div><div class="feed-help"><p id="search-help">RSS links are in your host’s feed settings.</p></div><button type="submit" hidden>Search</button></form>${loading?`<div class="loading-line" role="status" tabindex="-1"><span class="spinner" aria-hidden="true"></span>${state.searchStatus==='loading'?'Finding your show…':'Checking your show and feed…'}</div>`:state.error?errorPanel():state.results.length?`<p class="sr-only" role="status">${state.results.length} matching ${state.results.length===1?"show":"shows"} found. Select your show to continue.</p><div class="search-results" aria-label="Matching shows">${resultRows}</div>`:`<div class="search-empty" aria-hidden="true"></div>`}`;
}
function questionsScreen() {
  const opt=(value,label)=>`<label class="choice-option"><span>${label}</span><input type="radio" name="premium" value="${value}" ${state.premium===(value==='yes')?'checked':''}></label>`;
  const options=[['baked','Baked-in ads','mic','Ads are part of the episode recording. Select both ad types if needed.'],['dynamic','Dynamic ads','bolt','Your host inserts these ads when an episode is played or downloaded. Select both ad types if needed.'],['none','No ads','minus',null]];
  const rows=options.map(([value,label,symbol,definition])=>`<div class="ad-choice ${state.ads===value||(state.ads==='both'&&value!=='none')?'selected':''}"><label for="ads-${value}" class="ad-label">${icon(symbol)}<span>${label}</span></label>${definition?`<span class="tooltip-wrap ad-tip"><button type="button" class="tooltip-trigger" data-action="tooltip" aria-label="About ${label.toLowerCase()}" aria-describedby="${value}-tip">${icon('info')}</button><span class="tooltip" role="tooltip" id="${value}-tip">${definition}</span></span>`:''}<input id="ads-${value}" type="checkbox" name="ads" value="${value}" ${state.ads===value||(state.ads==='both'&&value!=='none')?'checked':''}></div>`).join('');
  return `${selectedShow()}<fieldset class="choice-question"><legend>Any paid subscriber-only episodes?</legend><div class="choice-options">${opt('yes','Yes')}${opt('no','No')}</div></fieldset><fieldset class="choice-question"><legend>What types of ads do you run?</legend><div class="ad-choices">${rows}</div>${derived(state).hasDynamicAds?`<div class="auto-breaks-note">${icon('info')}<div><strong>We'll place your ad breaks for you</strong><ul><li>The best spots in every episode</li><li>Ready within 24 hours of the import</li><li>Change any break, any time</li></ul></div></div><label class="manual-breaks-optout"><input type="checkbox" id="manual-ad-breaks" name="manual-ad-breaks" ${state.manualAdBreaks?'checked':''}><span><strong>No, don't place them for me.</strong> I'll add the breaks to all ${state.selected.episodes} episodes myself, before the import.</span></label>`:''}</fieldset>${errorPanel()}`;
}
function manualBreaksScreen() {
  return `<div class="existing-upload-placeholder"><strong>Current upload process</strong><span>Unchanged</span></div>`;
}
function readyByLabel(value) {
  const date=new Date(value);
  return new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long'}).format(date)+', '+new Intl.DateTimeFormat('en-US',{hour:'numeric',minute:'2-digit',hour12:true}).format(date);
}
function reviewScreen() {
  const d=derived(state),host=e(state.selected.host);
  if(!d.importable) return `${selectedShow()}<div class="exclusion-note" role="alert">${icon('warning')}<div><strong>All ${d.excluded} episodes use AAC</strong><p>Convert them to MP3 and update your source feed, or use a different RSS.</p>${textButton('See which episodes','unsupported')}</div></div><p class="small-muted" style="margin:18px 0 0">Your current show hasn’t changed.</p>`;
  const row=(symbol,title,muted=false)=>`<div class="review-row ${muted?'retained':''}">${icon(symbol)}<span>${title}</span></div>`;
  return `${selectedShow()}<p class="continuity"><strong>Your show stays live on ${host}</strong> until you redirect its RSS.</p><div class="review-rows">${row('copy',`${d.importable} audio episodes will be copied`)}${d.excluded?`<div class="exclusion-note">${icon('warning')}<div><strong>${d.excluded} episodes can’t come over</strong><p>${d.importable ? "They’re AAC. Convert them to MP3 and add them later." : "They’re AAC. Convert them to MP3 and update your source feed before importing."}</p>${textButton('See which episodes','unsupported')}</div></div>`:''}${d.autoAdBreaks?row('bolt','We set your ad breaks within 24 hours'):''}${row('chart',`Past analytics stay on ${host}`,true)}${state.selected.video?row('video',`Video stays on ${host} for now`,true):''}</div>${d.importable===0?`<p class="no-eligible" role="alert">No supported episodes to import. Update your feed’s audio files before continuing.</p>`:''}<p class="license">By importing, you confirm that you own this podcast or have permission to use its content.</p>`;
}
function importScreen() {
  const d=derived(state);
  return `${selectedShow()}<div class="import-progress"><div class="import-track" role="progressbar" aria-label="Episodes imported" aria-valuenow="${state.imported}" aria-valuemin="0" aria-valuemax="${d.importable}"><i style="transform:scaleX(${d.progress/100})"></i></div><div class="import-stats"><span>${state.imported} of ${d.importable} episodes</span><span>${d.progress}%</span></div></div><p class="continuity compact">Your show stays live on <strong>${e(state.selected.host)}</strong>.</p>${d.excluded?`<p class="small-muted">${d.excluded} unsupported episodes excluded. ${textButton('See which','unsupported')}</p>`:''}${state.failed?`${notice('Import stopped',`${state.imported} episodes are safe. Retry the remaining ${d.remaining} without duplicating them.`,'warning')}<div class="error-actions">${b(`Retry ${d.remaining} remaining episodes`,{action:'retry-import'})}</div>`:`<p class="import-explanation">You can leave this page. We’ll notify you here when it’s done.</p>`}`;
}
function wizardContent() {
  const step=state.phase==='ad-breaks'?1:['find','questions','review'].indexOf(state.phase);
  const titles={find:'Find your podcast',questions:'About your podcast','ad-breaks':'Bring over your ad breaks',review:derived(state).importable?'Import a copy of your show':'No supported episodes',import:state.failed?'Let’s finish your import':'Importing your episodes'};
  let footer;
  if(state.phase==='find') footer=b('Cancel',{variant:'ghost',action:'close'})+b(state.searchStatus==='loading'?'Searching…':state.searchStatus==='resolving'?'Checking…':candidate&&state.searchStatus==='results'?'This is my show':'Select a show',{action:'select',disabled:state.searchStatus!=='results'||!candidate});
  if(state.phase==='questions') footer=b('Back',{variant:'ghost',action:'back'})+b('Continue',{action:'next'});
  if(state.phase==='ad-breaks') footer=b('Back',{variant:'ghost',action:'back'})+`<div class="manual-footer-actions">${b('Skip',{variant:'ghost',action:'skip-breaks'})}${b('Continue',{action:'next'})}</div>`;
  if(state.phase==='review') footer=b('Back',{variant:'ghost',action:'back'})+(derived(state).importable?b(`Import ${derived(state).importable} episodes`,{action:'import'}):b('Use a different RSS',{action:'change-feed'}));
  if(state.phase==='import') footer=`<span></span>`+b('Back to podcasts',{variant:'secondary',action:'close'});
  return `<div class="wizard-top">${step>=0?`<ol class="step-dots" aria-label="Step ${step+1} of 3">${[0,1,2].map(i=>`<li class="${i===step?'current':i<step?'completed':''}"${i===step?' aria-current="step"':''}><span class="step-number">${i<step?icon('check'):i+1}</span><span>${['Find show','Show details','Review'][i]}</span></li>`).join('')}</ol>`:icon('download')}</div><div class="wizard-heading"><h2 id="wizard-title" tabindex="-1">${e(titles[state.phase])}</h2></div><div class="wizard-body">${({find:findScreen,questions:questionsScreen,'ad-breaks':manualBreaksScreen,review:reviewScreen,import:importScreen}[state.phase])()}</div><footer class="wizard-footer">${footer}</footer>`;
}
const hostGuides={
  Buzzsprout:'https://www.buzzsprout.com/help/9-transfer-away-from-buzzsprout',
  Libsyn:'https://five.libsynsupport.com/hc/en-us/articles/36979210378011-Add-Feed-and-Website-Redirects-for-Your-Show'
};
function redirectPanel() {
  const checking=state.redirect==='checking',host=state.selected.host;
  const reassurance='We check every 60 seconds. Redirects usually take up to 24 hours. If yours hasn’t connected by then, we’ll email you with next steps.';
  const descriptions={
    idle:state.redirectPaused?'Checks paused. Start a new check when you’re ready.':reassurance,
    checking:reassurance,
    waiting:reassurance,
    overdue:'Your redirect is still missing. Review the destination on '+host+'.',
    error:'We couldn’t complete the check. Try again.',
    'wrong-target':'Your old RSS points elsewhere. Update it to your beehiiv RSS.'
  };
  const attention=['overdue','error','wrong-target'].includes(state.redirect);
  const checkStep=`<li class="check-row ${attention?'attention':''}"><div class="redirect-copy"><strong>Confirm the redirect</strong><p>${e(descriptions[state.redirect]||descriptions.idle)}</p><div class="check-controls">${checking?`<span class="check-status" role="status"><span class="spinner check-spinner" aria-hidden="true"></span>Checking ${e(host)}…</span>${b('Cancel',{variant:'secondary',action:'cancel-check'})}`:b(state.redirectPaused?'Start new check':attention?'Try again':'Check redirect',{action:'check'})}${attention?textButton('Get help','redirect-help'):''}</div></div></li>`;
  const row=(title,body,action,cls='')=>`<li class="${cls}"><div class="redirect-copy"><strong>${title}</strong>${body?`<p>${body}</p>`:''}${cls.includes('check-row')&&lastCheckTime&&!checking?`<small class="last-checked">Last checked at ${e(lastCheckTime)}</small>`:''}</div><div class="redirect-action">${action}</div></li>`;
  return `<ol class="redirect-steps">${row('Copy your beehiiv RSS',`<input class="rss-display" readonly aria-label="Your new beehiiv RSS" value="${e(feed())}">`,b('Copy RSS',{variant:'secondary',action:'copy-feed',iconName:'copy'}))}${row('Open redirect settings on '+hostBrand(host),host==='Independent host'?'Redirect support for this host is unconfirmed.':'Keep your old hosting account active.',b('Open '+host,{variant:'secondary',action:'host',iconName:'external'}))}${row(host==='Independent host'?'Ask your host about redirects':'Follow '+e(host)+'’s guide',host==='Independent host'?'Ask whether they support a permanent RSS redirect.':'Paste your new RSS and confirm the redirect.',hostGuides[host]?`<a class="bh-button secondary" href="${hostGuides[host]}" target="_blank" rel="noopener noreferrer" aria-label="Open ${e(host)}’s guide (opens in a new tab)">${icon('book')}Open the guide</a>`:b('Copy note for my host',{variant:'secondary',action:'host-note',iconName:'copy'}))}${checkStep}</ol>`;
}
function platforms() {
  const d=derived(state);
  return `<div class="platform-list ${d.canPublish?'':'locked'}">${['Spotify','Apple Podcasts','YouTube','Pocket Casts','Overcast','Castro'].map((p,i)=>`<div class="platform-row"><span class="platform-icon" aria-hidden="true"><img src="assets/platforms/${['spotify','apple-podcasts','youtube','pocket-casts','overcast','castro'][i]}.png" width="24" height="24" alt=""></span><span>${p}</span>${d.canPublish?b(i<2?'Sync with '+p:'Set up',{variant:'secondary',action:'boundary:'+p}).replace('>Sync with '+p+'<',' aria-label="Sync with '+p+'"><span class="sync-full">Sync with '+p+'</span><span class="sync-short" aria-hidden="true">Sync</span><'):'<span class="platform-lock" aria-hidden="true">'+icon('lock')+'</span>'}</div>`).join('')}</div>${d.canPublish?textButton('Show 3 more','boundary:Additional destinations'):''}`;
}
function showPage() {
  const d=derived(state),s=state.selected;
  const location=d.canPublish?'now on beehiiv':'still live on '+s.host;
  const retained=`<aside class="retention-callout" aria-labelledby="retention-title">${icon('info')}<div><h2 id="retention-title">${s.host==='Buzzsprout'?'Keep Buzzsprout active for at least 3 weeks after the redirect':`Keep ${e(s.host)} active while your listings update`}</h2><p>${s.host==='Buzzsprout'?'Confirm your podcast app listings have updated before closing your Buzzsprout account.':`Follow ${e(s.host)}’s retention guidance. Confirm your podcast app listings have updated before closing your account.`}</p></div></aside>`;
  const completed=(label,extra='')=>`<div class="checklist-row finished"><span class="step-circle complete">${icon('check')}</span><div class="checklist-copy"><h3>${label}</h3>${extra}</div></div>`;
  const adPlacement=state.adBreaksStatus==='pending'&&state.adBreaksReadyAt?` We're placing your ad breaks. Ready by ${readyByLabel(state.adBreaksReadyAt)}. We’ll email you when they’re ready.`:'';
  const banner=d.canPublish?notice('Redirect found','Your old RSS points to beehiiv. Podcast apps may take time to update.'+adPlacement,'success'):notice(state.importOrigin==='existing'?`${state.imported} episodes already on beehiiv`:`${state.imported===s.episodes?'All ':''}${state.imported} episodes imported`,`Your show is still live on ${s.host}.`+adPlacement,'success');
  return `<section class="show-header surface"><div class="show-identity">${art(s)}<div><h1>${e(s.title)}</h1><p>${state.imported} episodes · ${d.canPublish?e(location):'still live on '+hostBrand(s.host)}</p></div></div><div class="show-header-actions"><div class="actions-row">${b('New episode',{iconName:d.canPublish?'plus':'lock',disabled:!d.canPublish,action:'boundary:New episode'})}${b('Edit details',{variant:'secondary',action:'details'})}<details class="show-options"><summary id="show-menu-trigger" aria-label="More podcast options">${icon('more')}</summary><div class="show-options-menu"><button data-action="delete-podcast">Delete podcast</button></div></details></div>${!d.canPublish?'<p class="locked-reason">Available after redirect</p>':''}</div></section><nav class="app-tabs" aria-label="Show sections">${['Overview','Episodes'].map(t=>`<button data-action="tab:${t}" class="${view===t?'active':''}" ${view===t?'aria-current="page"':''}>${t}</button>`).join('')}</nav>${view==='Episodes'?episodes():`${banner}${d.canPublish?retained:''}${state.feedBlockUpdated?`<p class="feed-block-note">${icon('check')}Your website’s Podcast Feed block now uses this show.</p>`:''}<section class="surface setup-card"><div class="surface-header"><h2>Finish moving your show</h2><span class="small-muted">${d.checklistDone} of 3 done</span></div><div class="surface-body">${completed(state.importOrigin==='existing'?`${state.imported} episodes already on beehiiv`:`Import ${state.imported} episodes`,d.excluded?`<p>${d.excluded} episodes excluded. ${textButton('See which','unsupported')}</p>`:'')}${d.canPublish?completed('Redirect your RSS from '+e(s.host)):`<div class="checklist-row active-step"><span class="step-circle current">2</span><div class="checklist-copy"><h3>Set the redirect on ${e(s.host)}</h3><p>Your show keeps playing while you finish the move.</p>${redirectPanel()}</div></div>`}<div class="checklist-row ${d.canPublish?'active-step':'future-step'}"><span class="step-circle ${d.canPublish?'current':''}">3</span><div class="checklist-copy"><h3>Connect your podcast apps</h3><p>${d.canPublish?'0 of 9 connected. Apps can follow your redirect without a connection.':'Opens after the redirect. Spotify, Apple Podcasts, and 7 more.'}</p>${platforms()}</div></div></div></section>${d.canPublish&&state.plan==='Free'?`<div class="plan-limit">${icon('info')}<p>On Free, publishing pauses above <strong>5,000 downloads</strong> in a billing month. Downloads from your existing audience count toward this limit. ${textButton('See plans','plan-info')}</p></div>`:''}`}`;
}
function episodes() {
  const count=state.imported;
  return `<section class="surface episodes"><div class="surface-header"><h2>Imported episodes</h2><span class="small-muted">${count} episodes</span></div>${[1,2,3].filter(i=>i<=count).map((i)=>`<div class="episode-row"><span>${count-i+1}</span><div><strong>${e(['Building something people want','A better way to start','What we learned this week'][i-1])}</strong><p>Imported · Audio · Demo episode</p></div>${badge('Imported','success')}</div>`).join('')}<div class="surface-body"><p class="small-muted" style="margin:0">3 sample episodes</p></div></section>`;
}
function render(phaseChanged=false) {
  const active=document.activeElement;
  const showMenuOpen=Boolean(document.querySelector('.show-options[open]'));
  const leavingWizard=!wizard.hidden && (!state.dialogOpen || state.phase==='show') && wizard.contains(active);
  const focusId=active?.id, focusAction=active?.dataset?.action;
  const choice=active?.matches('input[name]')?{name:active.name,value:active.value}:null;
  const caret=focusId==='show-query'?{start:active.selectionStart,end:active.selectionEnd,direction:active.selectionDirection}:null;
  const open=state.dialogOpen&&state.phase!=='show'&&!workspaceList;
  wizard.remove();
  document.querySelector('#app').innerHTML=shell();
  if(showMenuOpen) document.querySelector('.show-options')?.setAttribute('open','');
  const slot=document.querySelector('#wizard-slot');
  (slot||document.body).append(wizard);
  if(open) { document.querySelector('#wizard-content').innerHTML=wizardContent(); if(!!wizard.hidden) wizard.hidden=false; }
  else if(!wizard.hidden) wizard.hidden=true;
  renderNotifications();
  if(aux.open) return;
  if(phaseChanged) move(open?wizard:document.querySelector('#content'),[{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],220);
  if(phaseChanged || leavingWizard) {
    (open?document.querySelector('#wizard-title'):document.querySelector('#content'))?.focus({preventScroll:true});
    if(open) wizard.scrollTop=0; window.scrollTo(0,0);
  } else {
    let target=focusId?document.getElementById(focusId):null;
    if(!target&&choice) target=document.querySelector(`input[name="${choice.name}"][value="${choice.value}"]`);
    if(!target&&focusAction) target=[...document.querySelectorAll('[data-action]')].find(el=>el.dataset.action===focusAction&&el.getClientRects().length>0);
    if(target) { target.focus({preventScroll:true}); if(caret!==null) target.setSelectionRange(caret.start,caret.end,caret.direction); }
  }
}
function positionNotifications() {
  const trigger=document.querySelector('[data-action=notifications]');
  if(!trigger) return;
  const rect=trigger.getBoundingClientRect();
  notificationCenter.style.top=`${Math.max(12,rect.bottom+8)}px`;
  notificationCenter.style.right=`${Math.min(Math.max(12,innerWidth-rect.right),Math.max(12,innerWidth-384-12))}px`;
}
function renderNotifications() {
  const focused=notificationCenter.contains(document.activeElement)?document.activeElement.id:null;
  const name=state.selected?.title||'Your podcast';
  const messages={
    'import-complete':['Your podcast is imported',`${state.imported} episodes of ${name} are on beehiiv. Set up your redirect to finish the move.`,'mic'],
    'redirect-found':['Your redirect is connected',`${name} is ready to publish on beehiiv.`,'check'],
    'import-interrupted':['Your import needs attention','The import stopped before all episodes were copied. Open your show to review its status.','warning'],
    'redirect-overdue':['Your redirect needs attention',`Check the destination at ${state.selected?.host||'your host'}. Your show is still live there.`,'info'],
    'ad-breaks-ready':['Your ad breaks are ready',`Review the ad breaks in ${name}.`,'mic']
  };
  notificationCenter.innerHTML=`<header class="notification-header"><h2 id="notification-title" tabindex="-1">Notifications</h2><button class="icon-control" data-action="boundary:Notification preferences" aria-label="Notification preferences">${icon('gear')}</button></header><div class="notification-list">${state.notifications.length?state.notifications.slice().reverse().map(n=>{
    const [title,body,symbol]=messages[n.type]||[n.subject,n.body,'info'];
    const minutes=Math.max(0,state.clockMinutes-n.atMinute);
    const age=minutes<1?'Just now':minutes<60?`${minutes} min ago`:minutes<1440?`${Math.floor(minutes/60)} hr ago`:`${Math.floor(minutes/1440)} days ago`;
    return `<button id="notification-${e(n.id)}" class="notification-row" data-action="notification-open"><span class="notification-icon">${icon(symbol)}</span><span class="notification-copy"><strong>${e(title)}</strong><span>${e(body)}</span><small>${age}</small></span></button>`;
  }).join(''):'<div class="notification-empty">'+icon('bell')+'<p>No activity yet, check back later.</p></div>'}</div>`;
  positionNotifications();
  if(focused) document.getElementById(focused)?.focus({preventScroll:true});
}
function closeNotifications(returnFocus=false) {
  if(notificationCenter.matches(':popover-open')) notificationCenter.hidePopover();
  document.querySelector('[data-action=notifications]')?.setAttribute('aria-expanded','false');
  if(returnFocus) document.querySelector('[data-action=notifications]')?.focus({preventScroll:true});
}
function toggleNotifications() {
  if(notificationCenter.matches(':popover-open')) {closeNotifications(true);return;}
  dispatch('READ_NOTIFICATIONS',{focus:false});
  notificationCenter.showPopover();
  document.querySelector('[data-action=notifications]')?.setAttribute('aria-expanded','true');
  document.querySelector('#notification-title').focus({preventScroll:true});
  move(notificationCenter,[{opacity:0,transform:'translateY(-4px)'},{opacity:1,transform:'translateY(0)'}],140);
}
notificationCenter.addEventListener('keydown',event=>{
  if(event.key!=='Tab') return;
  const controls=[...notificationCenter.querySelectorAll('button')];
  if((!event.shiftKey&&document.activeElement===controls.at(-1))||(event.shiftKey&&(document.activeElement===controls[0]||document.activeElement.id==='notification-title'))) {event.preventDefault();closeNotifications(true);}
});
notificationCenter.addEventListener('toggle',()=>document.querySelector('[data-action=notifications]')?.setAttribute('aria-expanded',String(notificationCenter.matches(':popover-open'))));
window.addEventListener('resize',positionNotifications);
document.addEventListener('focusin',event=>{if(notificationCenter.matches(':popover-open')&&!notificationCenter.contains(event.target)&&!event.target.closest('[data-action=notifications]'))closeNotifications();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&notificationCenter.matches(':popover-open')){event.preventDefault();closeNotifications(true);}});

function openAux(title,body,footer=b('Done',{action:'aux-close',variant:'secondary'})) {
  const fromNotifications=notificationCenter.contains(document.activeElement);
  closeNotifications();
  aux.classList.remove('delete-dialog');
  if(!aux.open) auxOpener=fromNotifications?document.querySelector('[data-action=notifications]'):document.activeElement;
  document.querySelector('#aux-content').innerHTML=`<header class="aux-header"><h2 id="aux-title" tabindex="-1">${e(title)}</h2><button data-action="aux-close" aria-label="Close dialog">${icon('close')}</button></header><div class="aux-body">${body}</div><footer class="aux-footer">${footer}</footer>`;
  if(!aux.open) {aux.showModal();move(aux,[{opacity:0,transform:'scale(.985) translateY(4px)'},{opacity:1,transform:'scale(1) translateY(0)'}],180);}
  aux.scrollTop=0; document.querySelector('#aux-title').focus();
}
function closeAux() { if(aux.open) aux.close(); if(auxOpener?.isConnected&&auxOpener.getClientRects().length) auxOpener.focus({preventScroll:true}); else (!wizard.hidden?document.querySelector('#wizard-title'):document.querySelector('#content'))?.focus({preventScroll:true}); }
function showControls() {
  const groups=[...new Set(SCENARIOS.map(s=>s.group))];
  openAux('Prototype scenarios & controls',`<p>Fictional shows only. No imports, billing, emails, or host changes. Progress runs while this page is open and resumes after reload. Changing scenarios restarts the demo.</p><div class="simulation-panel"><strong>Current: ${e(scenario().label)}</strong><div class="actions-row">${b('Restart this scenario',{variant:'secondary',action:'reset'})}${state.error&&!['duplicate','capacity','unknown-host'].includes(state.error.code)?b('Simulate blocker resolved',{variant:'secondary',action:'recover'}):''}${state.phase==='show'&&state.adBreaksStatus==='pending'?b('Preview ad-breaks ready email',{variant:'secondary',action:'advance:1440'}):''}${state.phase==='show'&&state.redirect!=='found'?b('Advance 1 minute',{variant:'secondary',action:'advance:1'})+b('Advance 24 hours',{variant:'secondary',action:'advance:1440'})+b('Preview host settings',{variant:'secondary',action:'host'}):''}</div></div>${groups.map(g=>`<section class="scenario-group"><h3>${e(g)}</h3><div class="scenario-grid">${SCENARIOS.filter(s=>s.group===g).map(s=>`<button class="scenario-card ${state.scenario===s.id?'active':''}" data-action="scenario:${s.id}"><strong>${e(s.label)}</strong><small>${e(s.description)}</small></button>`).join('')}</div></section>`).join('')}`);
}
async function copy(value,el) {
  try { if(!navigator.clipboard) throw new Error('Clipboard unavailable'); await navigator.clipboard.writeText(value); el.textContent='Copied'; el.setAttribute('aria-label','Copied to clipboard'); }
  catch { openAux('Copy this text',`<p>Automatic copying is unavailable in this browser. Select the text and copy it with your keyboard.</p><textarea class="code-box" readonly aria-label="Text to copy">${e(value)}</textarea>`); const area=aux.querySelector('textarea'); area.focus(); area.select(); }
}
function hostNote() {
  return `Hello, I’m moving ${state.selected?.title||'my podcast'} to beehiiv. Please confirm that my public RSS can be read by beehiiv’s importer and that you support a permanent RSS redirect. After importing, I’ll need to redirect my old public RSS to the new beehiiv RSS. Please keep my old feed available during the transition. Thank you.`;
}
function hostDialog() {
  const host=state.selected?.host||'your host';
  openAux('Open '+host,`<div class="existing-upload-placeholder host-page-placeholder"><strong>${hostBrand(host)}</strong><span>Redirect settings</span><span class="fine-note">External page placeholder</span></div><p>In the live flow, this opens ${e(host)} in a new tab, where you set up your RSS redirect.</p>`,b('Back to beehiiv',{action:'aux-close'}));
}

document.addEventListener('submit',event=>{ if(event.target.id==='search-form') {event.preventDefault();if(composing)return;candidate=null;dispatch('SEARCH');} });
document.addEventListener('input',event=>{ if(event.target.id==='show-query' && !event.isComposing && !composing) {candidate=null;dispatch({type:'QUERY',value:event.target.value},{focus:false});} });
document.addEventListener('compositionstart',event=>{ if(event.target.id==='show-query') {composing=true;clearTimeout(timer);timerKey='';} });
document.addEventListener('compositionend',event=>{ if(event.target.id==='show-query') {composing=false;candidate=null;dispatch({type:'QUERY',value:event.target.value},{focus:false});} });
document.addEventListener('change',event=>{
  const el=event.target;
  if(el.name==='manual-ad-breaks') dispatch({type:'CHOOSE_MANUAL_AD_BREAKS',value:el.checked},{focus:false});
  if(el.name==='premium') dispatch({type:'CHOOSE_PREMIUM',value:el.value==='yes'},{focus:false});
  if(el.name==='ads') {
    let choices=new Set(state.ads==='both'?['baked','dynamic']:state.ads?[state.ads]:[]);
    if(el.checked) { if(el.value==='none') choices=new Set(['none']); else { choices.delete('none'); choices.add(el.value); } } else choices.delete(el.value);
    const value=choices.size===2?'both':choices.values().next().value||null;
    dispatch({type:'CHOOSE_ADS',value},{focus:false});
  }
});
document.addEventListener('click',async event=>{
  if(!event.target.closest('.show-options')) document.querySelector('.show-options')?.removeAttribute('open');
  const el=event.target.closest('[data-action]'); if(!el||el.disabled)return;
  const a=el.dataset.action;
  if(a==='menu') {menuOpen=!menuOpen;render();if(menuOpen){document.querySelector('.app-sidebar button').focus();move(document.querySelector('.app-sidebar'),[{opacity:0,transform:'translateX(-12px)'},{opacity:1,transform:'translateX(0)'}],200);}else document.querySelector('[data-action=menu]').focus();}
  else if(a==='close') dispatch('CLOSE');
  else if(a==='resume') {workspaceList=false;menuOpen=false;dispatch('RESUME');(state.phase==='show'?document.querySelector('#content'):document.querySelector('#wizard-title'))?.focus({preventScroll:true});}
  else if(a==='podcasts') {workspaceList=true;menuOpen=false;dispatch('CLOSE');document.querySelector('#content').focus({preventScroll:true});}
  else if(a==='search') {candidate=null;dispatch('SEARCH');}
  else if(a.startsWith('candidate:')) {candidate=a.slice(10);render();move(document.querySelector('.search-result.selected .radio-ring'),[{transform:'scale(.8)'},{transform:'scale(1)'}],160);}
  else if(a==='select') dispatch({type:'SELECT',id:candidate});
  else if(a==='skip-breaks') dispatch('SKIP_AD_BREAKS');
  else if(a==='next') {
    // This grey placeholder stands in for completion of the unchanged upload UI.
    // No CSV is selected, read or uploaded by this prototype.
    if(state.phase==='ad-breaks') dispatch({type:'UPLOAD_AD_BREAKS',upload:{name:'Existing upload process (placeholder)',rows:state.selected.episodes}},{focus:false});
    dispatch('NEXT');
  }
  else if(a==='back') {dispatch('BACK');candidate=state.selected?.id;render();}
  else if(a==='import') dispatch('IMPORT');
  else if(a==='retry-import') dispatch('RETRY_IMPORT');
  else if(a==='tooltip') {const wrap=el.closest('.tooltip-wrap');wrap.classList.remove('tooltip-dismissed');wrap.classList.toggle('tooltip-open');}
  else if(a==='cancel-check') {checkStartedByUser=false;dispatch('CANCEL_REDIRECT');document.querySelector('[data-action=check]')?.focus({preventScroll:true});toast('Check canceled. Start again when you’re ready.');}
  else if(a==='check') {checkStartedByUser=true;dispatch({type:'CHECK_REDIRECT',demoStartedAt:Date.now()});}
  else if(a==='scenarios') showControls();
  else if(a.startsWith('scenario:')) reset(a.slice(9));
  else if(a==='reset') reset(state.scenario);
  else if(a==='reset-experience') {reset('happy');document.querySelector('#show-query')?.focus();toast('Experience reset. Start with a podcast name or link.');}
  else if(a==='aux-close') closeAux();
  else if(a==='recover') {closeAux();dispatch('RECOVER_FEED');}
  else if(a.startsWith('advance:')) {closeAux();dispatch({type:'ADVANCE_TIME',minutes:Number(a.slice(8)),at:Date.now()});}
  else if(a==='copy-feed') await copy(feed(),el);
  else if(a==='copy-note') await copy(hostNote(),el);
  else if(a==='host-note') openAux('A note for your podcast host',`<p>Copy this message and send it to your host’s support team yourself.</p><textarea readonly class="code-box" aria-label="Note for my host">${e(hostNote())}</textarea>`,b('Copy note',{action:'copy-note'}));
  else if(a==='host') hostDialog();
  else if(a==='delete-podcast') {
    document.querySelector('.show-options')?.removeAttribute('open');
    const discard=state.phase==='import';
    openAux(discard?'Discard this import?':'Delete podcast?',`<div class="delete-identity">${art(state.selected)}<div><strong>${e(state.selected.title)}</strong>${hostBrand(state.selected.host)}</div></div><p>Imported episodes and setup progress will be removed.</p><div class="delete-retained">${icon('info')}<span>Your originals on ${e(state.selected.host)} stay there.</span></div><p class="delete-demo">Prototype only · Clears this browser’s demo data</p>`,b(discard?'Keep importing':'Keep podcast',{variant:'secondary',action:'aux-close'})+b(discard?'Discard import':'Delete podcast',{variant:'danger',action:'confirm-delete'}));
    aux.classList.add('delete-dialog');
    auxOpener=document.querySelector('#show-menu-trigger')||auxOpener;
    aux.querySelector('[data-action=aux-close].bh-button')?.focus();
  }
  else if(a==='confirm-delete') {reset('happy','DELETE_PODCAST');document.querySelector('#show-query')?.focus();toast('Podcast deleted. Start a new import.');}
  else if(a==='details') openAux('Show details',`${selectedShow()}<dl class="definition-list"><div><dt>Creator</dt><dd>${e(state.selected.author)}</dd></div><div><dt>Premium episodes</dt><dd>${state.premium?'Yes':'No'}</dd></div><div><dt>Advertising</dt><dd>${e(({baked:'Baked-in',dynamic:'Dynamic',both:'Baked-in and dynamic',none:'None'})[state.ads]||'None')}</dd></div></dl><p class="fine-note" style="margin-top:24px">Editing show details belongs to beehiiv’s existing flow. This demo ends at that handoff.</p>`);
  else if(a==='import-anyway') dispatch('IMPORT_ANYWAY');
  else if(a==='upgrade') openAux('Make room for your show',`<p>This PRD’s example Lite plan supports 2 shows and 15,000 monthly downloads. These are planning fixtures, not a current price quote.</p><p>The next button simulates the plan change and returns to your import. No payment or subscription is created.</p>`,b('Cancel',{variant:'secondary',action:'aux-close'})+b('Simulate Lite upgrade',{action:'confirm-upgrade'}));
  else if(a==='confirm-upgrade') {closeAux();dispatch('UPGRADE');}
  else if(a==='plan-info') openAux('Plans for your podcast',`<p>This demo uses the PRD’s plan allowances: Free pauses publishing above 5,000 monthly downloads. Lite includes 2 shows and 15,000 monthly downloads.</p><p>Premium episodes need a supported paid plan. Dynamic ads need Lite. Verify current allowances before implementation.</p><p>No subscription or payment is created here.</p>`);
  else if(a==='existing') {dispatch('OPEN_EXISTING');openAux('Existing show opened',`<p>This fixture represents the show you selected. No second import was started. Its existing redirect still needs to be connected.</p>`);}
  else if(a==='change-feed') {while(['review','ad-breaks','questions'].includes(state.phase)) dispatch('BACK');candidate=null;dispatch({type:'QUERY',value:''});document.querySelector('#show-query').focus();}
  else if(a==='edit-query') {dispatch({type:'QUERY',value:''});document.querySelector('#show-query').focus();}
  else if(a==='retry-feed') {dispatch({type:'SELECT',id:state.selected.id});}
  else if(a==='unsupported') {const d=derived(state);openAux('Unsupported episodes',`<p>${d.excluded} episodes cannot be imported in this fixture. The example files use AAC. ${d.importDone?'Convert them to MP3 and add them later using the existing episode editor.':!d.importable?'Convert them to MP3 and update your source feed before importing.':'Convert them to MP3 and add them later, or update the source feed before importing.'}</p><ul class="error-list">${Array.from({length:Math.min(d.excluded,3)},(_,i)=>`<li>Episode ${state.selected.episodes-i}: ${['Studio notes','Behind the build','A conversation about craft'][i]}<small>AAC audio · excluded from this import</small></li>`).join('')}</ul>${d.excluded>3?`<p style="margin-top:16px">All ${d.excluded} episodes have the same file-format issue.</p>`:''}<p class="fine-note">Supported formats and exact server validation must be confirmed before implementation.</p>`);}
  else if(a==='help'||a==='unlock'||a==='redirect-help') openAux(a==='unlock'?'Unlock your RSS':a==='redirect-help'?'Get your redirect connected':'Find your public RSS',a==='help'?`<p>On Buzzsprout, open Directories, then RSS Feed. For another host, look in the show’s feed or distribution settings. Copy the public RSS address.</p><p>Private subscriber feeds and YouTube channel links won’t work.</p><p class="fine-note">Demo: try The Weekly Build or https://example.com/feed.xml.</p>`:a==='unlock'?`<p>At your current host, look for a migration lock or podcast lock in the feed or distribution settings. Disable it, save, and try again.</p><p>If you can’t find it, contact your host’s support. In this demo, use Scenarios & controls to simulate the blocker being resolved.</p>`:`<p>Copy the new beehiiv RSS, open your current host’s redirect settings, paste the destination, and save. Keep your old hosting account active while podcast apps update.</p>${state.selected?.host==='Buzzsprout'?'<p><a href="https://www.buzzsprout.com/help/9-transfer-away-from-buzzsprout" target="_blank" rel="noopener">Read Buzzsprout’s transfer guide</a></p>':'<p>Confirm the correct steps with your host. A host-specific guide is not verified for this fixture.</p>'}<p>Waiting is different from a failed check. If the destination points elsewhere, correct it before checking again. If it still hasn’t connected after 24 hours, ask your host’s support to confirm the redirect.</p>`);
  else if(a==='notifications') toggleNotifications();
  else if(a==='notification-open') {closeNotifications();workspaceList=false;view='Overview';dispatch('RESUME');document.querySelector('#content')?.focus({preventScroll:true});window.scrollTo(0,0);}
  else if(a.startsWith('tab:')) {const tab=a.slice(4);if(tab==='Settings') openBoundary('Show settings');else {view=tab;render();}}
  else if(a.startsWith('boundary:')) openBoundary(a.slice(9));
  else if(a==='handoff') openAux('Developer handoff',`<p>The interactive scope ends when a verified redirect unlocks publishing and app connections. Those existing downstream flows are outside the PRD.</p><p><a href="handoff.html" target="_blank" rel="noopener">Open the implementation guide</a></p><p><a href="https://github.com/shigol/beehiiv/tree/main/case/experiments/podcast-import-prototype" target="_blank" rel="noopener">Source, acceptance tests, and review records on GitHub</a></p><p><a href="https://beehiiv-component-library.evgeny-shigol.chatgpt.site" target="_blank" rel="noopener">Open our beehiiv component library</a></p>`);
});
function openBoundary(name) {
  const extra=name==='New episode'?(state.premium?'Premium episodes require a supported paid plan. ':'')+(['dynamic','both'].includes(state.ads)?'Dynamic ads require Lite.':''):'';
  openAux(name,`<p>${name==='Additional destinations'?'The PRD names six of nine destinations. The remaining three need confirmation.':name==='New episode'?'This opens beehiiv’s existing episode editor. The import prototype ends at that handoff.':['Spotify','Apple Podcasts','YouTube','Pocket Casts','Overcast','Castro'].includes(name)?`This opens ${e(name)}’s existing connection flow. This prototype does not connect external accounts.`:'This workspace area isn’t included in the import prototype. Your progress is kept here.'}</p>${extra?`<p>${e(extra)}</p>`:''}`);
}
function closeMobileMenu() {menuOpen=false;document.querySelector('.app-sidebar')?.classList.remove('mobile-open');const trigger=document.querySelector('[data-action=menu]');trigger?.setAttribute('aria-expanded','false');trigger?.setAttribute('aria-label','Open navigation');}
document.addEventListener('focusin',event=>{if(menuOpen&&!event.target.closest('.app-sidebar,[data-action=menu]')) closeMobileMenu();});
document.addEventListener('pointerdown',event=>{if(menuOpen&&!event.target.closest('.app-sidebar,[data-action=menu]')) closeMobileMenu();document.querySelectorAll('.tooltip-open').forEach(w=>{if(!w.contains(event.target))w.classList.remove('tooltip-open');});});
document.addEventListener('focusin',event=>{event.target.closest('.tooltip-wrap')?.classList.remove('tooltip-dismissed');});
document.addEventListener('pointerover',event=>{const wrap=event.target.closest('.tooltip-wrap');if(wrap&&!wrap.contains(event.relatedTarget))wrap.classList.remove('tooltip-dismissed');});
document.addEventListener('keydown',event=>{
  if(event.defaultPrevented) return;
  if(event.key==='Escape') document.querySelectorAll('.tooltip-wrap').forEach(w=>{w.classList.remove('tooltip-open');w.classList.add('tooltip-dismissed');});
  if(event.key==='Escape'&&!aux.open&&document.querySelector('.show-options[open]')){document.querySelector('.show-options').removeAttribute('open');document.querySelector('#show-menu-trigger').focus();}
  if(event.key==='Escape'&&menuOpen&&!aux.open){event.preventDefault();menuOpen=false;render();document.querySelector('[data-action=menu]').focus();}
  if((event.metaKey||event.ctrlKey)&&['k','j'].includes(event.key.toLowerCase())&&!aux.open){event.preventDefault();openBoundary(event.key.toLowerCase()==='k'?'Search':'Ask beehiiv');}
});
wizard.addEventListener('cancel',event=>{event.preventDefault();dispatch('CLOSE');});
aux.addEventListener('cancel',event=>{event.preventDefault();closeAux();});
render(); schedule();
if(state.adBreaksStatus==='pending') dispatch({type:'ADVANCE_TIME',minutes:0,at:Date.now()},{focus:false});
if(params.has('scenario')) { try {localStorage.setItem(KEY,JSON.stringify(state));}catch{} history.replaceState(null,'',location.pathname); }
