import {newsletterPreview} from './newsletter-catalog.js';
/** Reusable UI primitives. These are reconstruction components, not beehiiv source code. */
export const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths = {
  search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  layers:'<path d="m12 3 10 5-10 5L2 8Zm-10 9 10 5 10-5M2 17l10 5 10-5"/>',
  palette:'<circle cx="12" cy="12" r="9"/><circle cx="8" cy="8" r="1"/><circle cx="15" cy="7" r="1"/><circle cx="7" cy="14" r="1"/><path d="M18 14h-4a2 2 0 0 0-2 2v5"/>',
  type:'<path d="M4 5V3h16v2M12 3v18M8 21h8"/>',
  code:'<path d="m8 5-6 7 6 7m8-14 6 7-6 7m-3-16-2 18"/>',
  book:'<path d="M12 5c-3-2-6-2-10-1v15c4-1 7-1 10 1 3-2 6-2 10-1V4c-4-1-7-1-10 1Zm0 0v15"/>',
  flow:'<rect x="3" y="3" width="7" height="6" rx="1.5"/><rect x="14" y="15" width="7" height="6" rx="1.5"/><path d="M6 9v9h8M10 6h8v9"/>',
  image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8" cy="8" r="1.5"/><path d="m3 17 5-5 4 4 4-6 5 7"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v5h16v-5"/>',
  copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',
  check:'<path d="m5 12 4 4L19 6"/>',
  chevron:'<path d="m9 5 7 7-7 7"/>',
  down:'<path d="m5 9 7 7 7-7"/>',
  plus:'<path d="M12 4v16M4 12h16"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
  mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3m-4 0h8"/>',
  video:'<rect x="2" y="5" width="13" height="14" rx="2"/><path d="m15 10 7-4v12l-7-4"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6m2 4c3 1 3 4 3 7"/>',
  info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10v.5"/>',
  warning:'<path d="m12 3 10 18H2Zm0 6v5m0 3v.5"/>',
  lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3m-5 5v2"/>',
  settings:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2" fill="white"/><circle cx="16" cy="12" r="2" fill="white"/><circle cx="9" cy="18" r="2" fill="white"/>',
  pencil:'<path d="m15 3 6 6-11 11-7 1 1-7Zm-9 9 6 6m1-13 6 6"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18"/>',
  more:'<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
  bolt:'<path d="m13 2-9 12h7l-1 8 10-13h-7Z"/>',
  external:'<path d="M14 3h7v7m0-7L10 14M10 4H3v17h17v-7"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0v8l-2 2h16l-2-2ZM9 21h6"/>',
  chart:'<path d="M3 3v18h18M7 17v-5m5 5V8m5 9V4"/>'
};
export const iconNames = Object.keys(paths);
export const icon = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.grid}</svg>`;
export const button = (label, {variant='',disabled=false,iconName='',action='',small=false,controls=''}={}) => `<button type="button" class="bh-button ${variant} ${small?'small':''}" ${disabled?'disabled':''} ${action==='toggle-menu'?'aria-expanded="false"':''} ${controls?`aria-controls="${escapeHTML(controls)}"`:''} ${action?`data-action="${escapeHTML(action)}"`:''}>${iconName?icon(iconName):''}${escapeHTML(label)}</button>`;
export const badge = (label,variant='') => `<span class="bh-badge ${variant}">${escapeHTML(label)}</span>`;
export const alert = (title,message,variant='info') => `<div class="bh-alert ${variant}">${icon(variant==='warning'?'warning':variant==='success'?'check':'info')}<div>${title?`<strong>${escapeHTML(title)}</strong>`:''}${escapeHTML(message)}</div></div>`;
let inputCount = 0;
export function field(label,{placeholder='',value='',help='',state='default',type='text',id=`field-${++inputCount}`}={}) {
  return `<div class="bh-field"><label for="${id}">${escapeHTML(label)}</label><input class="bh-input" id="${id}" type="${type}" placeholder="${escapeHTML(placeholder)}" value="${escapeHTML(value)}" ${state==='disabled'?'disabled':''} ${state==='error'?'aria-invalid="true"':''} ${help?`aria-describedby="${id}-help"`:''}>${help?`<p id="${id}-help" class="bh-help ${state==='error'?'error':''}">${escapeHTML(help)}</p>`:''}</div>`;
}
export function preview(id,state='Default',compact=false) {
  if(id.startsWith('newsletter-'))return newsletterPreview(id,state,compact);
  const prefix = `preview-${++inputCount}`;
  const stack = html => `<div class="preview-stack">${html}</div>`;
  const row = html => `<div class="preview-row">${html}</div>`;
  switch(id) {
    case 'buttons': return row(button('Continue',{disabled:state==='Disabled',action:'continue'})+button('Back',{variant:'ghost',action:'back'}));
    case 'secondary-buttons': return row(button('Preview',{variant:'secondary',iconName:'external',action:'preview-dialog'})+button('Edit post',{variant:'secondary',iconName:'pencil',action:'edit-dialog'}));
    case 'icon-buttons': return row(`<button class="icon-button" aria-label="More options" aria-expanded="false" data-action="toggle-menu">${icon('more')}</button><button class="icon-button" aria-label="Filter items" data-action="filter-dialog">${icon('settings')}</button><button class="icon-button" aria-label="Search library" data-action="search">${icon('search')}</button>`);
    case 'text-fields': return stack(field('Podcast RSS feed URL',{id:prefix,placeholder:'https://example.com/feed.xml',state:state.toLowerCase(),help:state==='Error'?'Enter a complete URL beginning with https://.':'Use the RSS feed from your current host.',value:state==='Filled'?'https://example.com/feed.xml':''}));
    case 'selects': return stack(`<div class="bh-field"><label for="${prefix}">Sort posts</label><select class="bh-select" id="${prefix}" ${state==='Disabled'?'disabled':''}><option>Publish date</option><option>Last edited</option><option>Post title</option></select></div>`);
    case 'textareas': return stack(`<div class="bh-field"><label for="${prefix}">Description</label><textarea class="bh-textarea" id="${prefix}" placeholder="Tell readers what your show is about." ${state==='Disabled'?'disabled':''}></textarea><p class="bh-help">Keep it clear and useful for new listeners.</p></div>`);
    case 'checkboxes': return stack(`<label class="bh-check"><input type="checkbox" ${state!=='Unchecked'?'checked':''} ${state==='Disabled'?'disabled':''}> Include free subscribers</label><label class="bh-check"><input type="checkbox"> Include paid subscribers</label>`);
    case 'radios': return stack(`<label class="bh-check"><input type="radio" name="${prefix}" value="email" checked> Email and web</label><label class="bh-check"><input type="radio" name="${prefix}" value="web"> Web only</label>`);
    case 'switches': return stack(`<label class="bh-switch"><input type="checkbox" role="switch" ${state!=='Off'?'checked':''}> Enable notifications</label><p class="bh-help">A proposed control for experiment settings.</p>`);
    case 'choice-cards': return `<div class="preview-stack">${['Audio','Video'].map((name,i)=>`<label class="bh-choice flow-row"><span class="flow-choice-icon">${icon(i?'video':'mic')}</span><span class="flow-choice-copy"><strong class="flow-choice-title">${name}</strong><span class="bh-help">${i?'Episodes with a video recording.':'Episodes published as audio.'}</span></span><input type="checkbox" aria-label="${name}" ${!i||state==='Both selected'?'checked':''}></label>`).join('')}</div>`;
    case 'choice-chips': return row(['Under 50','50 to 100','100 to 250','250+'].map((v,i)=>`<button class="filter-chip podcast-chip ${i===3?'active':''}" aria-pressed="${i===3}" data-action="select-chip">${v}</button>`).join(''));
    case 'badges': return row(badge('Draft')+badge('Published','success')+badge('MCP created','violet'));
    case 'alerts': return stack(state==='Warning'?alert('Video hosting is coming soon','You can continue with your audio episodes.','warning'):state==='Error'?alert('We couldn’t check the feed','Check the URL and try again.','error'):state==='Success'?alert('Episodes imported','Connect your feed redirect to finish setup.','success'):alert('Before you import','Confirm that you own or have a license to this content.'));
    case 'tabs': return stack(`<div class="bh-tabs" role="tablist" aria-label="Post detail"><button role="tab" aria-selected="true" aria-controls="${prefix}-panel" id="${prefix}-tab-0" data-action="tab">Overview</button><button role="tab" tabindex="-1" aria-selected="false" aria-controls="${prefix}-panel" id="${prefix}-tab-1" data-action="tab">Performance</button><button role="tab" tabindex="-1" aria-selected="false" aria-controls="${prefix}-panel" id="${prefix}-tab-2" data-action="tab">Interactions</button></div><p class="bh-help" role="tabpanel" id="${prefix}-panel" aria-labelledby="${prefix}-tab-0">The overview keeps the post’s details together.</p>`);
    case 'step-indicators': return stack(`<div class="flow-progress" aria-label="Step 3 of 8">${Array.from({length:8},(_,i)=>`<span class="flow-dot ${i===2?'active':''}"></span>`).join('')}</div><p class="bh-help" style="text-align:center">Step 3 of 8 · Choose a format</p>`);
    case 'progress-bars': return stack(`<div class="preview-row" style="justify-content:space-between"><span style="font-size:13px">Publication setup</span><span class="bh-help" data-progress-text>4 of 7 done</span></div><div class="bh-progress" role="progressbar" aria-label="Publication setup" aria-valuenow="4" aria-valuemin="0" aria-valuemax="7"><span style="width:57.14%"></span></div>${!compact?button('Complete a task',{variant:'secondary',action:'increment-progress',small:true}):''}`);
    case 'dialogs': return compact?stack(`<div class="mini-window" style="box-shadow:none"><div class="mini-body"><h3>Review your import</h3><p class="bh-help">A focused step, with room to decide.</p></div><div class="mini-footer"><span>Back</span>${button('Continue',{small:true})}</div></div>`):button('Open example dialog',{action:'preview-dialog'});
    case 'menus': return `<div style="position:relative">${button('Post actions',{variant:'secondary',iconName:'more',action:'toggle-menu',controls:`${prefix}-menu`})}<div class="mini-menu" id="${prefix}-menu" data-menu ${compact?'':'hidden'}>${button('Edit post',{variant:'ghost',iconName:'pencil',action:'edit-dialog'})}${button('Preview',{variant:'ghost',iconName:'external',action:'preview-dialog'})}${button('Duplicate',{variant:'ghost',iconName:'copy',action:'duplicate'})}</div></div>`;
    case 'tables': return `<div class="table-wrap preview-wide"><table class="bh-table"><thead><tr><th scope="col">Post</th><th scope="col">Status</th></tr></thead><tbody><tr><td>Notes from the studio</td><td>${badge('Draft')}</td></tr><tr><td>Welcome to the weekly</td><td>${badge('Published','success')}</td></tr></tbody></table></div>`;
    case 'empty-states': return `<div style="text-align:center;padding:12px">${icon('mic')}<h3 style="margin-top:15px;font-size:16px">No episodes yet</h3><p class="bh-help" style="margin-bottom:16px">Bring your existing show to beehiiv.</p>${button('Import podcast',{action:'go-flow',small:compact})}</div>`;
    case 'loading-states': return stack(state==='Spinner'?row(`<span class="spinner" aria-hidden="true"></span><span role="status">Checking your feed…</span>`):`<div role="status" aria-label="Loading content"><div class="bh-skeleton" style="width:55%;margin-bottom:14px"></div><div class="bh-skeleton" style="width:90%;margin-bottom:8px"></div><div class="bh-skeleton" style="width:75%"></div><span class="sr-only">Loading content</span></div>`);
    case 'toasts': return compact?`<div style="background:var(--bh-ink);color:white;border-radius:7px;padding:12px 18px;font-size:13px">${icon('check')} <span style="margin-left:8px">Draft saved</span></div>`:button('Show confirmation',{variant:'secondary',action:'toast'});
    case 'tooltips': return `<span class="tooltip-wrap" data-tooltip><button class="icon-button" aria-label="Information about the RSS feed" aria-describedby="${prefix}-tip">${icon('info')}</button><span class="tooltip" role="tooltip" id="${prefix}-tip">Use a public RSS feed URL</span></span>`;
    case 'checklists': return `<div class="mini-checklist" data-checklist><div style="display:flex;align-items:center;gap:12px"><div class="bh-progress" role="progressbar" aria-label="Example setup" aria-valuemin="0" aria-valuemax="3" aria-valuenow="2" style="height:6px;padding:0;flex:1"><span style="width:66.67%"></span></div><span class="bh-help" data-checklist-count>2 of 3 done</span></div><div><label class="bh-check"><input type="checkbox" checked> Import your subscriber list</label></div><div><label class="bh-check"><input type="checkbox" checked> Design your website</label></div><div><label class="bh-check"><input type="checkbox"> Add a custom domain</label></div></div>`;
    case 'summary-rows': return `<dl class="flow-summary preview-wide" style="margin:0"><div><dt>Current host</dt><dd>Other</dd></div><div><dt>Episodes in feed</dt><dd>250+</dd></div><div><dt>Format</dt><dd>Audio</dd></div></dl>`;
    case 'locked-states': return stack(`${alert('Finish your redirect first','Publishing becomes available after the redirect is connected.','warning')}${button('New episode',{disabled:true,iconName:'lock'})}`);
    case 'metric-cards': return `<div class="bh-card" style="min-width:210px"><p class="bh-help">Subscribers</p><div class="number-metric">1,248</div>${badge('+32 this week','success')}<p class="bh-help" style="margin-top:10px">Illustrative data</p></div>`;
    case 'navigation': return `<div class="mini-menu" style="width:230px;box-shadow:none">${['Dashboard','Newsletter','Podcasts'].map((v,i)=>`<button data-action="nav-demo" ${i===1?'style="background:var(--bh-hover);font-weight:600"':''}>${icon(['grid','mail','mic'][i])}${v}</button>`).join('')}</div>`;
    default: return badge('Component preview');
  }
}
