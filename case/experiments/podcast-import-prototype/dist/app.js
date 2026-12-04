import {createState, restoreState, transition, derived, SCENARIOS} from './model.js';
import {escapeHTML as e, icon, button as b, badge} from './library/ui.js';

// Browser-only orchestration. All business transitions live in the pure model.
const KEY = 'beehiiv-podcast-prototype-v1';
const wizard = document.querySelector('#wizard');
const aux = document.querySelector('#aux');
const params = new URLSearchParams(location.search);
let state = createState(params.get('scenario') || 'happy');
if (!params.has('scenario')) {
  try { state = restoreState(localStorage.getItem(KEY)) || state; } catch { /* Fresh fixture if storage is unavailable. */ }
}
let candidate = state.selected?.id || null;
let timer, timerKey = '', epoch = 0, auxOpener, view = 'Overview';
const scenario = () => SCENARIOS.find(s => s.id === state.scenario);
const feed = () => `https://example.com/beehiiv/${state.selected?.id || 'weekly-build'}.xml`;
const art = show => `<img class="cover" src="cover-${show.artKey === 'blue' ? 'blue' : 'orange'}.svg" alt="" width="64" height="64">`;
const textButton = (label, action) => `<button type="button" class="text-button" data-action="${e(action)}">${e(label)}</button>`;
const notice = (title, body, variant='info') => `<div class="notice ${variant}">${icon(variant === 'success' ? 'check' : variant === 'warning' ? 'warning' : 'info')}<div><strong>${e(title)}</strong><p>${e(body)}</p></div></div>`;
const rail = () => `<span><strong>Prototype</strong> · Fictional show, no live changes</span><div class="demo-actions"><button data-action="scenarios">Scenarios & controls</button><button data-action="handoff">Developer handoff</button></div>`;

function dispatch(event, {focus=true}={}) {
  const oldPhase = state.phase;
  state = transition(state, event);
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* Non-persistent mode still works. */ }
  render((focus || wizard.open) && oldPhase !== state.phase);
  schedule();
}
function reset(id) {
  epoch++; clearTimeout(timer); timerKey=''; candidate=null; view='Overview'; closeAux();
  history.replaceState(null, '', `?scenario=${encodeURIComponent(id)}`);
  dispatch({type:'RESET', scenario:id});
  // Direct scenario links initialize a fixture; subsequent reloads resume it.
  history.replaceState(null, '', location.pathname);
}
function schedule() {
  let key='', event, delay=550;
  if (state.searchStatus === 'loading') { key=`search:${state.requestId}`; event={type:'SEARCH_DONE',requestId:state.requestId}; }
  else if (state.searchStatus === 'resolving') { key=`resolve:${state.requestId}`; event={type:'RESOLVE',requestId:state.requestId}; }
  else if (state.phase === 'import' && !state.failed) { key=`import:${state.batchId}:${state.imported}`; event={type:'TICK',batchId:state.batchId}; delay=900; }
  else if (state.redirect === 'checking') { key=`redirect:${state.redirectCheckId}`; event={type:'REDIRECT_RESULT',checkId:state.redirectCheckId}; delay=700; }
  if (key === timerKey) return;
  clearTimeout(timer); timerKey=key;
  if (key) { const currentEpoch=epoch; timer=setTimeout(() => { timerKey=''; if(currentEpoch===epoch) dispatch(event,{focus:false}); }, delay); }
}
setInterval(() => { if (derived(state).importDone && state.redirect !== 'found') dispatch({type:'ADVANCE_TIME',minutes:1},{focus:false}); }, 60000);

function shell() {
  const hasShow = state.phase === 'show';
  const nav = [['grid','Dashboard'],['mail','Newsletter'],['mic','Podcasts'],['globe','Website'],['users','Audience'],['chart','Analyze']];
  return `<aside class="app-sidebar"><div class="product-brand" aria-label="beehiiv"><span class="brand-lines" aria-hidden="true"><i></i><i></i><i></i></span><strong>beehiiv</strong></div><div class="publication"><span>W</span><span>Weekly Studio</span>${icon('down')}</div><nav class="app-nav" aria-label="Main navigation">${nav.map(([i,label])=>`<button data-action="${label==='Podcasts'?'podcasts':'boundary:'+label}" class="${label==='Podcasts'?'active':''}" aria-label="${label}">${icon(i)}<span>${label}</span></button>`).join('')}</nav><div class="nav-group">WORKSPACE</div><nav class="app-nav" aria-label="Workspace"><button data-action="boundary:Settings" aria-label="Settings">${icon('settings')}<span>Settings</span></button><button data-action="help" aria-label="Help and support">${icon('info')}<span>Help & support</span></button></nav><div class="sidebar-end">Weekly Studio<br><span class="small-muted">${e(state.plan)} plan</span></div></aside>
  <div class="app-layout"><header class="app-header"><div class="crumb"><span>Publish</span>${icon('chevron')}<b>Podcasts</b>${hasShow?`${icon('chevron')}<span class="crumb-title">${e(state.selected.title)}</span>`:''}</div><div class="header-actions">${b('Help',{variant:'secondary',action:'help'})}<button class="icon-control notification-control" data-action="notifications" aria-label="Notifications, ${state.notifications.length} updates">${icon('bell')}${state.notifications.length?`<span class="notification-count">${state.notifications.length}</span>`:''}</button><span class="avatar" aria-label="Demo account">WS</span></div></header><main class="app-content" id="content" tabindex="-1">${hasShow?showPage():landing()}</main></div><div class="demo-page-bar">${rail()}</div>`;
}
function landing() {
  const ongoing=state.phase==='import';
  return `<div class="page-title-row"><div><h1>Podcasts</h1><p>Create a show or bring your existing podcast to beehiiv.</p></div>${b(state.selected?'Resume import':'Import podcast',{action:'resume',iconName:'download'})}</div>${ongoing?`<section class="surface progress-card">${art(state.selected)}<div><h2>${state.failed?'Your import needs attention':'Importing '+e(state.selected.title)}</h2><p>${state.imported} of ${derived(state).importable} episodes imported. ${state.failed?'Completed episodes are safe.':'You can keep using your dashboard.'}</p>${b(state.failed?'Review and retry':'View progress',{variant:'secondary',action:'resume'})}</div></section>`:`<section class="empty-card"><div class="empty-icon">${icon('mic')}</div><h2>Your next chapter starts here</h2><p>Bring your show, episodes, and listeners together. Your podcast stays live on your current host while you get set up.</p>${b(state.selected?'Resume your import':'Import an existing podcast',{action:'resume'})}</section>`}`;
}
function selectedShow() {
  const s=state.selected;
  return `<div class="selected-show">${art(s)}<div><strong>${e(s.title)}</strong><p>${e(s.host)} · ${s.episodes} episodes · ${s.video?'Audio and video':'Audio'}</p></div></div>`;
}
function errorPanel() {
  if(!state.error) return '';
  const err=state.error;
  const action={duplicate:'existing',capacity:'upgrade','unknown-host':'import-anyway',blocked:'host-note',youtube:'help','no-results':'help',missing:'edit-query',private:'edit-query',empty:'edit-query',unavailable:'retry-feed',locked:'retry-feed','all-unsupported':'unsupported'}[err.code];
  return `<div class="inline-error" role="alert">${notice(err.title,err.message,err.code==='unknown-host'?'warning':'error')}${action?`<div class="error-actions">${b(err.code==='capacity'?'View upgrade':err.action,{variant:'secondary',action})}${['unknown-host','locked'].includes(err.code)?textButton(err.code==='locked'?'How to unlock my RSS':'Copy note for my host',err.code==='locked'?'unlock':'host-note'):''}${['blocked'].includes(err.code)?textButton('Try again','retry-feed'):''}</div>`:''}</div>`;
}
function findScreen() {
  const loading=['loading','resolving'].includes(state.searchStatus);
  const resultRows=state.results.map(s=>`<button class="search-result ${candidate===s.id?'selected':''}" data-action="candidate:${s.id}" aria-pressed="${candidate===s.id}" ${loading?'disabled':''}>${art(s)}<span><strong>${e(s.title)}</strong><small>${e(s.author)} · ${e(s.host)}</small><small>${s.episodes} episodes · ${s.video?'Audio and video':'Audio'}</small></span><span class="radio-ring" aria-hidden="true"></span></button>`).join('');
  return `<form id="search-form"><label class="search-label" for="show-query">Show name, podcast link, or public RSS</label><div class="search-field">${icon('search')}<input id="show-query" autocomplete="off" autofocus placeholder="Try The Weekly Build" value="${e(state.query)}" ${state.error?'aria-invalid="true"':''} aria-describedby="search-help"></div><div class="feed-help"><p id="search-help">Search the directory or paste your feed.</p>${textButton("Where’s my RSS?",'help')}</div><button type="submit" hidden>Search</button></form>${loading?`<div class="loading-line" role="status"><span class="spinner" aria-hidden="true"></span>${state.searchStatus==='loading'?'Finding your show…':'Checking your show and feed…'}</div>`:state.error?errorPanel():state.results.length?`<div class="search-results" aria-label="Matching shows">${resultRows}</div>`:`<div class="search-empty">Your episodes will be copied first.<br>Your show stays live on your current host.</div>`}`;
}
function questionsScreen() {
  const opt=(name,value,label,checked,type='radio')=>`<label class="choice-option"><span>${label}</span><input type="${type}" name="${name}" value="${value}" ${checked?'checked':''}></label>`;
  return `${selectedShow()}<fieldset class="choice-question"><legend>Do you have paid or premium episodes?</legend><div class="choice-options">${opt('premium','yes','Yes',state.premium)}${opt('premium','no','No',!state.premium)}</div></fieldset><fieldset class="choice-question"><legend>What kind of ads are in your episodes?</legend><div class="choice-options">${opt('ads','baked','Baked-in',state.ads==='baked'||state.ads==='both','checkbox')}${opt('ads','dynamic','Dynamic',state.ads==='dynamic'||state.ads==='both','checkbox')}${opt('ads','none','None',state.ads==='none','checkbox')}</div><p class="small-muted" style="margin:10px 0 0">Baked-in ads are part of the recording. Dynamic ads are inserted by your host. Select both if you use both.</p>${state.detectedDynamic?`<div class="detection-note">${icon('info')}<span>We may have detected dynamic ads. Check this choice and change it if needed.</span></div>`:''}</fieldset>${errorPanel()}`;
}
function reviewScreen() {
  const d=derived(state);
  const row=(title,body,extra='')=>`<div class="review-row">${icon('check')}<div>${title}<p>${body}</p>${extra}</div></div>`;
  return `${selectedShow()}${notice('Your show stays live on '+state.selected.host,'Importing copies your episodes. Nothing changes for your listeners until you redirect your RSS.')}<div class="review-rows">${row(`${d.importable} episodes will be copied`,d.excluded?`${d.excluded} unsupported ${d.excluded===1?'episode will':'episodes will'} be left out.`:'Your original episodes stay on your current host.',d.excluded?textButton('See which episodes','unsupported'):'')}${row('Your stats stay with '+e(state.selected.host),'Historical downloads and analytics do not move with the import.')}${state.selected.video?row('Video stays on '+e(state.selected.host)+' for now','Only supported audio is imported. Keep your video files on your current host.'):''}</div>${d.excluded===state.selected.episodes?errorPanel():''}<p class="license">By importing, you confirm that you own this podcast or have permission to use its content.</p>`;
}
function importScreen() {
  const d=derived(state);
  return `${selectedShow()}<div class="import-progress"><div class="import-track" role="progressbar" aria-label="Episodes imported" aria-valuenow="${state.imported}" aria-valuemin="0" aria-valuemax="${d.importable}"><i style="width:${d.progress}%"></i></div><div class="import-stats"><span>${state.imported} of ${d.importable} episodes</span><span>${d.progress}%</span></div></div>${d.excluded?`<p class="small-muted">${d.excluded} unsupported episodes excluded. ${textButton('See which','unsupported')}</p>`:''}${state.failed?`${notice('The import stopped partway',`${state.imported} episodes are safe. Retry to import the remaining ${d.remaining}; completed episodes won’t be duplicated.`,'error')}<div class="error-actions">${b(`Retry ${d.remaining} remaining episodes`,{action:'retry-import'})}</div>`:`<p class="import-explanation">You can close this window and keep using beehiiv.<br>We’ll notify you when your import is finished.</p>`}<p class="fine-note">Prototype: progress runs locally while this page is open. Reloading resumes your saved progress. No emails are sent.</p>`;
}
function wizardContent() {
  const step=['find','questions','review'].indexOf(state.phase);
  const titles={find:['Find your podcast','Bring your existing show to beehiiv.'],questions:['A little about your show','Two quick questions before we import.'],review:['Ready to import?','Here’s what moves, and what stays.'],import:[state.failed?'Let’s finish your import':'Importing your episodes',state.failed?'Your completed episodes are safe.':'Your show is still live on '+state.selected?.host+'.']};
  let footer;
  if(state.phase==='find') footer=b('Cancel',{variant:'ghost',action:'close'})+b(state.searchStatus==='results'?(candidate?'This is my show':'Select a show'):'Find my show',{action:state.searchStatus==='results'&&candidate?'select':'search',disabled:['loading','resolving'].includes(state.searchStatus)||(state.searchStatus==='results'&&!candidate)});
  if(state.phase==='questions') footer=b('Back',{variant:'ghost',action:'back'})+b('Continue',{action:'next'});
  if(state.phase==='review') footer=b('Back',{variant:'ghost',action:'back'})+b(`Import ${derived(state).importable} episodes`,{action:'import',disabled:derived(state).importable===0});
  if(state.phase==='import') footer=`<span class="small-muted">${state.failed?'Retry whenever you’re ready.':'We’ll keep working in the background.'}</span>`+b('Close window',{variant:'secondary',action:'close'});
  return `<div class="wizard-top">${step>=0?`<ol class="step-dots" aria-label="Step ${step+1} of 3">${[0,1,2].map(i=>`<li class="${i===step?'current':''}"${i===step?' aria-current="step"':''}><span class="sr-only">${['Find your show','About your show','Review import'][i]}</span></li>`).join('')}</ol>`:icon('download')}<button class="wizard-close" data-action="close" aria-label="Close import">${icon('close')}</button></div><div class="wizard-heading"><h2 id="wizard-title" tabindex="-1">${e(titles[state.phase][0])}</h2><p>${e(titles[state.phase][1])}</p></div><div class="wizard-body">${({find:findScreen,questions:questionsScreen,review:reviewScreen,import:importScreen}[state.phase])()}</div><footer class="wizard-footer">${footer}</footer><div class="demo-rail">${rail()}</div>`;
}
function redirectPanel() {
  const checking=state.redirect==='checking';
  const labels={idle:['Set up your redirect','Your listeners stay on your old host until you finish this step.'],checking:['Checking your redirect…','We’re checking whether your old RSS points to this beehiiv feed.'],waiting:['Waiting for your redirect','Your old RSS does not point to beehiiv yet. If you just saved it, give your host time to update.'],overdue:['We haven’t seen your redirect yet','It has been at least 24 hours. Check that you saved the exact beehiiv RSS at your old host, then try again.'],error:['We couldn’t check your redirect','The check failed. This does not mean the redirect is missing. Your publishing controls stay locked until we can verify it.'],'wrong-target':['Your redirect points to a different feed','Replace the destination at your old host with the exact beehiiv RSS below.']};
  const status=labels[state.redirect]||labels.idle;
  const host=state.selected.host;
  return `<ol class="redirect-steps"><li><strong>Copy your new beehiiv RSS</strong><p>This is where your old feed needs to send listeners.</p><div class="copy-field"><input readonly aria-label="Your new beehiiv RSS" value="${e(feed())}"><button data-action="copy-feed">Copy RSS</button></div></li><li><strong>Open your settings on ${e(host)}</strong><p>Find the setting for an RSS redirect. Paste the new RSS and save it.</p>${b('Open '+host,{variant:'secondary',action:'host',iconName:'external'})}${host==='Independent host'?`<p>Redirect support for this host is not confirmed. ${textButton('Copy note for my host','host-note')}</p>`:`<p>${textButton('Read the '+host+' redirect guide','guide')}</p>`}</li><li><strong>Check the redirect</strong><div class="redirect-state" role="status"><strong>${e(status[0])}</strong><p>${e(status[1])}</p>${b(checking?'Checking…':'Check now',{variant:'secondary',action:'check',disabled:checking})}${['overdue','error','wrong-target'].includes(state.redirect)?textButton('Get help','redirect-help'):''}<p class="fine-note">We check every minute while you’re here. ${state.redirectChecks?`${state.redirectChecks} checks completed or started.`:'You can return to this page later.'}</p></div></li></ol>`;
}
function platforms() {
  const d=derived(state);
  return `<div class="platform-list ${d.canPublish?'':'locked'}">${['Spotify','Apple Podcasts','YouTube','Pocket Casts','Overcast','Castro'].map((p,i)=>`<div class="platform-row"><span class="platform-icon" aria-hidden="true">${p[0]}</span><span>${p}</span>${b(i<2?'Sync':'Set up',{variant:'secondary',disabled:!d.canPublish,action:'boundary:'+p})}</div>`).join('')}</div>${textButton('View 3 more destinations','boundary:Additional destinations')}`;
}
function showPage() {
  const d=derived(state),s=state.selected;
  return `<div class="page-title-row"><div class="show-identity">${art(s)}<div><h1>${e(s.title)}</h1><p>${e(s.author)} · Audio podcast</p></div></div><div>${b('New episode',{iconName:d.canPublish?'plus':'lock',disabled:!d.canPublish,action:'boundary:New episode'})}${!d.canPublish?'<p class="locked-reason" id="publish-lock">Finish your redirect to publish.</p>':''}</div></div><nav class="app-tabs" aria-label="Show sections">${['Overview','Episodes','Settings'].map(t=>`<button data-action="tab:${t}" class="${view===t?'active':''}" ${view===t?'aria-current="page"':''}>${t}</button>`).join('')}</nav>${view==='Episodes'?episodes():`${notice(state.importOrigin==='existing'?`${state.imported} episodes already on beehiiv`:`${state.imported} episodes imported`,d.canPublish?'Your old RSS now points to beehiiv. Your show is ready for its next episode.':`Your show is still live on ${s.host}. Redirect your RSS to finish the move.`,'success')}${state.feedBlockUpdated?`<div style="margin-top:12px">${notice('Your Podcast Feed block is linked','The existing block now uses the imported show. Your website layout is unchanged.','info')}</div>`:''}<div class="show-grid"><section class="surface"><div class="surface-header"><h2>Finish setting up your show</h2><span class="small-muted">${d.checklistDone} of 3 done</span></div><div class="surface-body"><div class="completion-progress" role="progressbar" aria-label="Show setup" aria-valuemin="0" aria-valuemax="3" aria-valuenow="${d.checklistDone}" style="margin:0 0 24px"><i style="width:${d.checklistDone/3*100}%"></i></div><div class="checklist-row"><span class="step-circle complete">${icon('check')}</span><div class="checklist-copy"><h3>${state.importOrigin==='existing'?'Episodes already on beehiiv':'Import your episodes'}</h3><p>${state.imported} episodes are on beehiiv.${d.excluded?` ${d.excluded} unsupported episodes were left out.`:''}</p>${d.excluded?textButton('See excluded episodes','unsupported'):''}</div></div><div class="checklist-row"><span class="step-circle ${d.canPublish?'complete':'current'}">${d.canPublish?icon('check'):'2'}</span><div class="checklist-copy"><h3>Redirect your RSS</h3>${d.canPublish?`${notice('Redirect found','New requests to your old feed point to beehiiv. Podcast apps may take time to update.','success')}<p style="margin:14px 0 0">${s.host==='Buzzsprout'?'Keep Buzzsprout active for at least three weeks after the redirect.':'Follow your host’s guidance for how long to keep the old account active.'} Confirm your podcast listings have updated before closing it.</p>`:`<p>Your listeners move with your show. They don’t need to subscribe again.</p>${redirectPanel()}`}</div></div><div class="checklist-row"><span class="step-circle">3</span><div class="checklist-copy"><h3>Connect your podcast apps</h3><p>${d.canPublish?'Your RSS redirect works without connecting each app. Connect accounts to manage your listings.':'Available after your redirect is confirmed.'}</p>${platforms()}</div></div></div></section><aside><section class="surface"><div class="surface-header"><h2>Show details</h2></div><div class="surface-body"><dl class="definition-list"><div><dt>Imported from</dt><dd>${e(s.host)}</dd></div><div><dt>Episodes</dt><dd>${state.imported}</dd></div><div><dt>Imported format</dt><dd>Audio</dd></div><div><dt>Premium content</dt><dd>${state.premium?'Yes':'No'}</dd></div><div><dt>Advertising</dt><dd>${e(({dynamic:'Dynamic',baked:'Baked-in',both:'Baked-in and dynamic',none:'None'})[state.ads]||'None')}</dd></div><div><dt>RSS status</dt><dd>${badge(d.canPublish?'Connected':'Needs redirect',d.canPublish?'success':'')}</dd></div></dl><p class="side-note">Historical downloads stay with ${e(s.host)}. New beehiiv statistics start as listeners use your new feed.</p>${(state.premium||['dynamic','both'].includes(state.ads))?`${notice('Before you publish paid content','Premium episodes need a supported paid plan. Dynamic ads require Lite. Importing is still available.','info')}${textButton('View plan details','plan-info')}`:''}</div></section></aside></div>${episodes()}`}`;
}
function episodes() {
  const count=state.imported;
  return `<section class="surface episodes"><div class="surface-header"><h2>Imported episodes</h2><span class="small-muted">${count} episodes</span></div>${[1,2,3].filter(i=>i<=count).map((i)=>`<div class="episode-row"><span>${count-i+1}</span><div><strong>${e(['Building something people want','A better way to start','What we learned this week'][i-1])}</strong><p>Imported · Audio · Demo episode</p></div>${badge('Imported','success')}</div>`).join('')}<div class="surface-body"><p class="small-muted" style="margin:0">Showing three illustrative episodes. The import count and retry logic cover the full feed.</p></div></section>`;
}
function render(phaseChanged=false) {
  const active=document.activeElement;
  const leavingWizard=wizard.open && (!state.dialogOpen || state.phase==='show') && wizard.contains(active);
  const focusId=active?.id, focusAction=active?.dataset?.action;
  const choice=active?.matches('input[name]')?{name:active.name,value:active.value}:null;
  const caret=focusId==='show-query'?active.selectionStart:null;
  const open=state.dialogOpen&&state.phase!=='show';
  document.querySelector('#app').innerHTML=shell();
  if(open) { document.querySelector('#wizard-content').innerHTML=wizardContent(); if(!wizard.open) wizard.showModal(); }
  else if(wizard.open) wizard.close();
  if(aux.open) return;
  if(phaseChanged || leavingWizard) {
    (open?document.querySelector('#wizard-title'):document.querySelector('#content'))?.focus({preventScroll:true});
    if(open) wizard.scrollTop=0; else window.scrollTo(0,0);
  } else {
    let target=focusId?document.getElementById(focusId):null;
    if(!target&&choice) target=document.querySelector(`input[name="${choice.name}"][value="${choice.value}"]`);
    if(!target&&focusAction) target=[...document.querySelectorAll('[data-action]')].find(el=>el.dataset.action===focusAction&&((open&&wizard.contains(el))||(!open&&!wizard.contains(el))));
    if(target) { target.focus({preventScroll:true}); if(caret!==null) target.setSelectionRange(caret,caret); }
  }
}
function openAux(title,body,footer=b('Done',{action:'aux-close',variant:'secondary'})) {
  if(!aux.open) auxOpener=document.activeElement;
  document.querySelector('#aux-content').innerHTML=`<header class="aux-header"><h2 id="aux-title" tabindex="-1">${e(title)}</h2><button data-action="aux-close" aria-label="Close dialog">${icon('close')}</button></header><div class="aux-body">${body}</div><footer class="aux-footer">${footer}</footer>`;
  if(!aux.open) aux.showModal();
  aux.scrollTop=0; document.querySelector('#aux-title').focus();
}
function closeAux() { if(aux.open) aux.close(); if(auxOpener?.isConnected) auxOpener.focus({preventScroll:true}); else (wizard.open?document.querySelector('#wizard-title'):document.querySelector('#content'))?.focus({preventScroll:true}); }
function showControls() {
  const groups=[...new Set(SCENARIOS.map(s=>s.group))];
  openAux('Prototype scenarios & controls',`<p>Use these fictional fixtures to test each path. Changing scenarios starts a new local demo. Nothing is imported, billed, emailed, or changed at a podcast host.</p><div class="simulation-panel"><strong>Current: ${e(scenario().label)}</strong><div class="actions-row">${b('Restart this scenario',{variant:'secondary',action:'reset'})}${state.error&&!['duplicate','capacity','unknown-host'].includes(state.error.code)?b('Simulate blocker resolved',{variant:'secondary',action:'recover'}):''}${state.phase==='show'&&state.redirect!=='found'?b('Advance 1 minute',{variant:'secondary',action:'advance:1'})+b('Advance 24 hours',{variant:'secondary',action:'advance:1440'})+b('Simulate host redirect',{variant:'secondary',action:'host'}):''}</div></div>${groups.map(g=>`<section class="scenario-group"><h3>${e(g)}</h3><div class="scenario-grid">${SCENARIOS.filter(s=>s.group===g).map(s=>`<button class="scenario-card ${state.scenario===s.id?'active':''}" data-action="scenario:${s.id}"><strong>${e(s.label)}</strong><small>${e(s.description)}</small></button>`).join('')}</div></section>`).join('')}`);
}
async function copy(value,el) {
  try { if(!navigator.clipboard) throw new Error('Clipboard unavailable'); await navigator.clipboard.writeText(value); el.textContent='Copied'; el.setAttribute('aria-label','Copied to clipboard'); }
  catch { openAux('Copy this text',`<p>Automatic copying is unavailable in this browser. Select the text and copy it with your keyboard.</p><textarea class="code-box" readonly aria-label="Text to copy">${e(value)}</textarea>`); const area=aux.querySelector('textarea'); area.focus(); area.select(); }
}
function hostNote() {
  return `Hello, I’m moving ${state.selected?.title||'my podcast'} to beehiiv. Please confirm that my public RSS can be read by beehiiv’s importer and that you support a permanent RSS redirect. After importing, I’ll need to redirect my old public RSS to the new beehiiv RSS. Please keep my old feed available during the transition. Thank you.`;
}
function hostDialog() {
  openAux('Simulate '+(state.selected?.host||'your host')+' settings',`<p>This is a local stand-in for your host’s settings. No external account will open or change. Paste the exact demo beehiiv RSS to simulate saving a permanent redirect.</p><label class="search-label" for="host-target">Redirect destination</label><input class="bh-input" id="host-target" placeholder="Paste your new beehiiv RSS" autocomplete="off"><p id="host-validation" role="alert" style="color:var(--bh-warning);margin-top:10px"></p><p class="fine-note">Expected demo destination: ${e(feed())}</p>`,b('Cancel',{variant:'secondary',action:'aux-close'})+b('Save demo redirect',{action:'save-host'}));
}
document.addEventListener('submit',event=>{ if(event.target.id==='search-form') {event.preventDefault();candidate=null;dispatch('SEARCH');} });
document.addEventListener('input',event=>{ if(event.target.id==='show-query') {candidate=null;dispatch({type:'QUERY',value:event.target.value},{focus:false});} });
document.addEventListener('change',event=>{
  const el=event.target;
  if(el.name==='premium') dispatch({type:'CHOOSE_PREMIUM',value:el.value==='yes'},{focus:false});
  if(el.name==='ads') {
    let choices=new Set(state.ads==='both'?['baked','dynamic']:state.ads?[state.ads]:[]);
    if(el.checked) { if(el.value==='none') choices=new Set(['none']); else { choices.delete('none'); choices.add(el.value); } } else choices.delete(el.value);
    const value=choices.size===2?'both':choices.values().next().value||null;
    dispatch({type:'CHOOSE_ADS',value},{focus:false});
  }
});
document.addEventListener('click',async event=>{
  const el=event.target.closest('[data-action]'); if(!el||el.disabled)return;
  const a=el.dataset.action;
  if(a==='close') dispatch('CLOSE');
  else if(a==='resume'||a==='podcasts') dispatch('RESUME');
  else if(a==='search') {candidate=null;dispatch('SEARCH');}
  else if(a.startsWith('candidate:')) {candidate=a.slice(10);render();}
  else if(a==='select') dispatch({type:'SELECT',id:candidate});
  else if(a==='next') dispatch('NEXT');
  else if(a==='back') {dispatch('BACK');candidate=state.selected?.id;render();}
  else if(a==='import') dispatch('IMPORT');
  else if(a==='retry-import') dispatch('RETRY_IMPORT');
  else if(a==='check') dispatch('CHECK_REDIRECT');
  else if(a==='scenarios') showControls();
  else if(a.startsWith('scenario:')) reset(a.slice(9));
  else if(a==='reset') reset(state.scenario);
  else if(a==='aux-close') closeAux();
  else if(a==='recover') {closeAux();dispatch('RECOVER_FEED');}
  else if(a.startsWith('advance:')) {closeAux();dispatch({type:'ADVANCE_TIME',minutes:Number(a.slice(8))});}
  else if(a==='copy-feed') await copy(feed(),el);
  else if(a==='copy-note') await copy(hostNote(),el);
  else if(a==='host-note') openAux('A note for your podcast host',`<p>Copy this message and send it to your host’s support team yourself.</p><textarea readonly class="code-box" aria-label="Note for my host">${e(hostNote())}</textarea>`,b('Copy note',{action:'copy-note'}));
  else if(a==='host') hostDialog();
  else if(a==='save-host') {const value=document.querySelector('#host-target').value.trim();if(value!==feed()) {document.querySelector('#host-validation').textContent='Paste the exact beehiiv RSS shown on your show page.';document.querySelector('#host-target').setAttribute('aria-invalid','true');document.querySelector('#host-target').focus();} else {closeAux();dispatch({type:'HOST_CONFIRMED',value:true});dispatch('CHECK_REDIRECT');}}
  else if(a==='import-anyway') dispatch('IMPORT_ANYWAY');
  else if(a==='upgrade') openAux('Make room for your show',`<p>This PRD’s example Lite plan supports 2 shows and 15,000 monthly downloads. These are planning fixtures, not a current price quote.</p><p>The next button simulates the plan change and returns to your import. No payment or subscription is created.</p>`,b('Cancel',{variant:'secondary',action:'aux-close'})+b('Simulate Lite upgrade',{action:'confirm-upgrade'}));
  else if(a==='confirm-upgrade') {closeAux();dispatch('UPGRADE');}
  else if(a==='plan-info') openAux('Plan details',`<p>The PRD requires a paid plan for premium episodes and specifies Lite for dynamic advertising. Importing your show does not switch those features on or purchase a plan.</p><p>Billing and plan selection are outside this import prototype. Developers must verify entitlements against the current billing service.</p>`);
  else if(a==='existing') {dispatch('OPEN_EXISTING');openAux('Existing show opened',`<p>This fixture represents the show you selected. No second import was started. Its existing redirect still needs to be connected.</p>`);}
  else if(a==='edit-query') {dispatch({type:'QUERY',value:''});document.querySelector('#show-query').focus();}
  else if(a==='retry-feed') {dispatch({type:'SELECT',id:state.selected.id});}
  else if(a==='unsupported') {const d=derived(state);openAux('Unsupported episodes',`<p>${d.excluded} episodes cannot be imported in this fixture. The example files use AAC. ${d.importDone?'Convert them to MP3 and add them later using the existing episode editor.':'Convert them to MP3 and add them later, or update the source feed before importing.'}</p><ul class="error-list">${Array.from({length:Math.min(d.excluded,3)},(_,i)=>`<li>Episode ${state.selected.episodes-i}: ${['Studio notes','Behind the build','A conversation about craft'][i]}<small>AAC audio · excluded from this import</small></li>`).join('')}</ul>${d.excluded>3?`<p style="margin-top:16px">All ${d.excluded} episodes have the same file-format issue.</p>`:''}<p class="fine-note">Supported formats and exact server validation must be confirmed before implementation.</p>`);}
  else if(a==='help'||a==='unlock'||a==='guide'||a==='redirect-help') openAux(a==='unlock'?'Unlock your RSS':a==='guide'?'Set up your RSS redirect':a==='redirect-help'?'Get your redirect connected':'Find your public RSS',a==='help'?`<p>Your podcast host provides the public RSS for your show. Look in your show’s distribution or feed settings. Copy the full address beginning with https://.</p><p>A private subscriber RSS or a YouTube channel link won’t work. For this prototype, search <strong>The Weekly Build</strong> or use <strong>https://example.com/feed.xml</strong>.</p>`:a==='unlock'?`<p>At your current host, look for a migration lock or podcast lock in the feed or distribution settings. Disable it, save, and try again.</p><p>If you can’t find it, contact your host’s support. In this demo, use Scenarios & controls to simulate the blocker being resolved.</p>`:`<p>Copy the new beehiiv RSS, open your current host’s redirect settings, paste the destination, and save. Keep your old hosting account active while podcast apps update.</p>${state.selected?.host==='Buzzsprout'?'<p><a href="https://www.buzzsprout.com/help/9-transfer-away-from-buzzsprout" target="_blank" rel="noopener">Read Buzzsprout’s transfer guide</a></p>':'<p>Confirm the correct steps with your host. A host-specific guide is not verified for this fixture.</p>'}<p>Waiting is different from a failed check. If the destination points elsewhere, correct it before checking again. If it still hasn’t connected after 24 hours, ask your host’s support to confirm the redirect.</p>`);
  else if(a==='notifications') openAux('Notifications',`<p>Local previews of notifications. This prototype sends no emails.</p>${state.notifications.length?state.notifications.slice().reverse().map(n=>`<article class="notification-item"><strong>${e(n.subject)}</strong><p>${e(n.body)}</p><small>Demo time: ${n.atMinute} minutes · ${e(n.type)}</small></article>`).join(''):'<p>No notifications yet. Close the import window while it runs, or test a redirect scenario.</p>'}`);
  else if(a.startsWith('tab:')) {const tab=a.slice(4);if(tab==='Settings') openBoundary('Show settings');else {view=tab;render();}}
  else if(a.startsWith('boundary:')) openBoundary(a.slice(9));
  else if(a==='handoff') openAux('Developer handoff',`<p>The interactive scope ends when a verified redirect unlocks publishing and app connections. Those existing downstream flows are outside the PRD.</p><p><a href="handoff.html" target="_blank" rel="noopener">Open the implementation guide</a></p><p><a href="https://github.com/shigol/beehiiv/tree/main/case/experiments/podcast-import-prototype" target="_blank" rel="noopener">Source, acceptance tests, and review records on GitHub</a></p><p><a href="https://beehiiv-component-library.evgeny-shigol.chatgpt.site" target="_blank" rel="noopener">Open our beehiiv component library</a></p>`);
});
function openBoundary(name) {
  openAux(name,`<p>${name==='New episode'?'The redirect is verified, so publishing is now available. A production app would open the existing episode editor here.':name==='Additional destinations'?'The PRD shows nine destination slots but names six. The remaining three need confirmation before development.':'This control hands off to the existing '+e(name)+' experience.'}</p><p>This prototype covers podcast import and redirect. Existing publishing, account connections, settings, and the rest of beehiiv are outside the PRD’s scope.</p>`);
}
wizard.addEventListener('cancel',event=>{event.preventDefault();dispatch('CLOSE');});
aux.addEventListener('cancel',event=>{event.preventDefault();closeAux();});
render(); schedule();
if(params.has('scenario')) { try {localStorage.setItem(KEY,JSON.stringify(state));}catch{} history.replaceState(null,'',location.pathname); }
