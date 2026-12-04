/** Local newsletter-flow reconstruction. No live account, send, publish or network actions. */
import { escapeHTML as esc, icon } from './ui.js';

let instance = 0;
const allStages = ['Compose', 'Audience', 'Email', 'Web', 'Review'];
const shortNumber = value => new Intl.NumberFormat('en-US').format(value);
const slugify = value => value.toLowerCase().normalize('NFKD').replace(/[^a-z0-9\s-]/g, '').trim().replace(/[\s-]+/g, '-');

export function mountNewsletter(container) {
  if (!(container instanceof HTMLElement)) throw new TypeError('mountNewsletter needs a container element.');
  const id = `nl-${++instance}`;
  const state = {
    stage: 'Compose', channel: 'both', title: 'A little room for good ideas',
    subtitle: 'Notes from the studio, delivered every Friday.',
    body: 'Hello, and welcome.\n\nEvery week, I share one useful idea, a few things worth reading, and a small experiment to try.\n\nThis week, we are making room for better work. Start with one thing you can finish, and give it your full attention.\n\nWhat are you working on? Hit reply and tell me.',
    subject: 'A little room for good ideas', preview: 'Notes from the studio, delivered every Friday.',
    slug: 'a-little-room-for-good-ideas', metaTitle: 'A little room for good ideas',
    metaDescription: 'Notes from the studio, delivered every Friday.',
    overridden: new Set(), emailAll: true, webAll: true, segments: false, include: 'all', exclude: false,
    ab: false, subjectB: '', sender: 'inherited', senderName: 'The weekly edit', emailUtm: true,
    webUtm: true, capture: 'None', comments: 'All subscribers',
    audio: false, thumbnail: '', font: 'sans', textSize: '16', width: '640',
    error: '', errorField: '', timing: 'now', date: '', scheduleError: '', outcome: null, busy: false,
    synced: true, inspection: 'Post style'
  };
  const initialState = {...state};
  let timer = null;
  let saveTimer = null;
  let disposed = false;
  let dialogOpener = null;

  const sendsEmail = () => state.channel !== 'web';
  const publishesWeb = () => state.channel !== 'email';
  const stages = () => allStages.filter(stage => !(stage === 'Email' && !sendsEmail()) && !(stage === 'Web' && !publishesWeb()));
  const recipients = () => state.emailAll ? Math.max(0, (state.segments && state.include === 'engaged' ? 312 : 1248) - (state.segments && state.exclude ? 48 : 0)) : 0;
  const channelLabel = () => ({both: 'Email and web', email: 'Email only', web: 'Web only'})[state.channel];
  const button = (label, action, kind = '', extra = '') => `<button type="button" class="bh-button ${kind}" data-nl-action="${action}" ${extra}>${label}</button>`;
  const select = (name, options, label) => `<select class="bh-select" id="${id}-${name}" data-nl-field="${name}" aria-label="${esc(label)}">${options.map(([value, text]) => `<option value="${esc(value)}" ${state[name] === value ? 'selected' : ''}>${esc(text)}</option>`).join('')}</select>`;
  const toggle = (name, label, helper = '') => `<label class="nl-toggle-row" for="${id}-${name}"><span><strong>${esc(label)}</strong>${helper ? `<span class="nl-helper">${esc(helper)}</span>` : ''}</span><span class="nl-switch"><input type="checkbox" role="switch" id="${id}-${name}" data-nl-field="${name}" ${state[name] ? 'checked' : ''}><span aria-hidden="true"></span></span></label>`;
  const fieldError = name => state.errorField === name ? `aria-invalid="true" aria-describedby="${id}-error"` : '';
  const errorNotice = () => state.error ? `<div class="bh-alert error nl-error" id="${id}-error" role="alert">${icon('warning')}<div>${esc(state.error)}</div></div>` : '';

  function derivedFields() {
    for (const [name, value] of [['subject', state.title], ['preview', state.subtitle], ['slug', slugify(state.title)], ['metaTitle', state.title], ['metaDescription', state.subtitle]]) {
      if (!state.overridden.has(name)) state[name] = value;
    }
  }

  function textareaField(name, label, helper, max = 0, reset = false) {
    return `<div class="nl-field"><div class="nl-label-row"><label for="${id}-${name}">${esc(label)}</label>${reset ? `<button type="button" class="nl-reset" data-nl-action="reset-field" data-nl-name="${name}" aria-label="Reset ${esc(label)} to the ${['preview', 'metaDescription'].includes(name) ? 'subtitle' : 'title'}">↻</button>` : ''}${name === 'subject' ? `<label class="nl-inline-check"><input type="checkbox" data-nl-field="ab" ${state.ab ? 'checked' : ''}> A/B test</label>` : ''}</div><textarea class="bh-textarea" id="${id}-${name}" data-nl-field="${name}" rows="${name === 'metaDescription' ? 3 : 2}" ${max ? `maxlength="${max}"` : ''} ${fieldError(name)}>${esc(state[name])}</textarea><div class="nl-field-foot"><span class="nl-helper">${esc(helper)}</span><span class="nl-counter" data-nl-counter="${name}">${state[name].length}${max ? ` / ${max}` : ''}</span></div></div>`;
  }

  function compose() {
    return `<div class="nl-compose-layout"><div class="nl-canvas-area">${errorNotice()}<div class="nl-canvas" style="--nl-copy-size:${state.textSize}px;--nl-copy-font:${state.font === 'serif' ? 'Georgia,serif' : 'inherit'};max-width:${state.width}px">
      <div class="nl-canvas-toolbar"><span>${icon('pencil')} Title & subtitle</span><span>Authors</span><span>Web thumbnail</span><span>Content tags</span></div>
      <label class="nl-sr-only" for="${id}-title">Post title</label><textarea id="${id}-title" data-nl-field="title" class="nl-title-input" placeholder="Add a title" rows="2" ${fieldError('title')}>${esc(state.title)}</textarea>
      <label class="nl-sr-only" for="${id}-subtitle">Post subtitle</label><textarea id="${id}-subtitle" data-nl-field="subtitle" class="nl-subtitle-input" placeholder="Add a subtitle" rows="2">${esc(state.subtitle)}</textarea>
      <div class="nl-author">The weekly edit <span>•</span> Fictional publication</div>
      <div class="nl-body-toolbar"><span>Paragraph</span><span class="nl-toolbar-divider"></span>${button('Add paragraph', 'insert-paragraph', 'ghost small')}${button('Add heading', 'insert-heading', 'ghost small')}</div>
      <label class="nl-sr-only" for="${id}-body">Post content</label><textarea id="${id}-body" data-nl-field="body" class="nl-body-input" rows="13" placeholder="Start writing…">${esc(state.body)}</textarea>
      <p class="nl-canvas-note">Editable plain-text canvas. Rich-text tools are outside this demo.</p>
    </div></div><aside class="nl-inspector" aria-label="Post style inspector"><div class="nl-inspector-heading">${icon('settings')} <strong>Post style</strong></div><p class="nl-helper">Style changes affect this local preview.</p><div class="nl-field"><label for="${id}-font">Text font</label>${select('font', [['sans', 'Sans serif'], ['serif', 'Serif']], 'Text font')}</div><div class="nl-field"><label for="${id}-textSize">Text size</label>${select('textSize', [['16', '16 px'], ['18', '18 px'], ['20', '20 px']], 'Text size')}</div><div class="nl-field"><label for="${id}-width">Content width</label>${select('width', [['560', 'Narrow'], ['640', 'Standard'], ['720', 'Wide']], 'Content width')}</div><div class="nl-inspector-note">${icon('info')}<p>The layout follows the observed editor. These style controls are simplified for the library.</p></div></aside></div>`;
  }

  function audience() {
    const audienceGroup = (name, title, count) => `<section class="nl-audience-group"><div class="nl-section-heading"><h4>${esc(title)}</h4><span class="bh-badge violet">${shortNumber(count)} ${name === 'emailAll' ? 'recipients' : 'readers'}</span></div><div class="nl-nested-card"><div class="nl-nested-title">Tiers</div><label class="nl-checkbox-row"><input type="checkbox" data-nl-field="${name}" ${state[name] ? 'checked' : ''}><span>All subscribers</span><span class="nl-muted">1,248</span></label></div></section>`;
    return `<div class="nl-settings-column">${errorNotice()}<section class="nl-settings-card"><h3>Where do you want to publish?</h3><fieldset class="nl-channel-group"><legend class="nl-sr-only">Publication destination</legend>${[['both', 'Email and web', 'mail'], ['email', 'Email only', 'mail'], ['web', 'Web only', 'globe']].map(([value, title, glyph]) => `<label class="nl-channel-card ${state.channel === value ? 'selected' : ''}">${icon(glyph)}<span>${title}</span><input type="radio" name="${id}-channel" data-nl-field="channel" value="${value}" ${state.channel === value ? 'checked' : ''}></label>`).join('')}</fieldset></section>
      ${sendsEmail() ? audienceGroup('emailAll', 'Email audience', recipients()) : ''}
      ${sendsEmail() ? `<section class="nl-settings-card">${toggle('segments', 'Include or exclude segments', 'Use the fictional segments below to try audience changes.')} ${state.segments ? `<div class="nl-segment-fields"><div class="nl-field"><label for="${id}-include">Include</label>${select('include', [['all', 'All selected subscribers'], ['engaged', 'Engaged readers · 312']], 'Included segment')}</div><label class="nl-checkbox-row"><input type="checkbox" data-nl-field="exclude" ${state.exclude ? 'checked' : ''}><span>Exclude example group</span><span class="nl-muted">48</span></label></div>` : ''}</section>` : ''}
      ${publishesWeb() ? audienceGroup('webAll', 'Web audience', state.webAll ? 1248 : 0) : ''}
      <p class="nl-helper">All audience counts and segments are fictional. The destination determines which settings appear in this demo.</p></div>`;
  }

  function email() {
    return `<div class="nl-settings-column">${errorNotice()}<section class="nl-settings-card"><h3>Sending details</h3>${textareaField('subject', 'Subject line *', 'Same as your post title unless you modify it.', 200, true)}${button('Insert example field', 'insert-name', 'ghost small')} ${state.ab ? textareaField('subjectB', 'Subject line B', 'Illustrative variant. This demo does not run an experiment.', 200) : ''}${textareaField('preview', 'Preview text', 'Same as your subtitle unless you modify it.', 200, true)}<div class="nl-field"><label for="${id}-sender">Sender name</label>${select('sender', [['inherited', 'Inherited'], ['custom', 'Custom']], 'Sender name')}${state.sender === 'custom' ? `<input class="bh-input" aria-label="Custom sender name" data-nl-field="senderName" value="${esc(state.senderName)}">` : ''}<p class="nl-helper">From: <span data-nl-sender-preview>${esc(state.sender === 'inherited' ? 'The weekly edit' : state.senderName || 'Your publication')}</span> &lt;newsletter@example.com&gt;</p></div></section><section class="nl-settings-card"><h3>UTM parameters</h3>${toggle('emailUtm', 'Add tracking parameters', 'Illustrative setting. No links are tracked by this demo.')}</section></div>`;
  }

  function seoPreview() {
    return `<div class="nl-seo-preview"><span>The weekly edit</span><span class="nl-seo-url">example.com/p/<span data-nl-seo-slug>${esc(state.slug || 'your-post')}</span></span><strong data-nl-seo-title>${esc(state.metaTitle || state.title || 'Your post title')}</strong><p data-nl-seo-description>${esc(state.metaDescription || 'A short description of your post.')}</p></div>`;
  }

  function web() {
    return `<div class="nl-settings-column">${errorNotice()}<section class="nl-settings-card"><h3>Website settings</h3><div class="nl-field"><label for="${id}-slug">Post URL</label><div class="nl-url-control"><span>example.com/p/</span><input class="bh-input" id="${id}-slug" data-nl-field="slug" value="${esc(state.slug)}" ${fieldError('slug')}></div><p class="nl-helper">Use lowercase letters, numbers, and hyphens.</p></div><div class="nl-field"><label for="${id}-thumbnail">Thumbnail</label><label class="nl-thumbnail" for="${id}-thumbnail">${state.thumbnail ? `<img src="${state.thumbnail}" alt="Your locally selected thumbnail">` : `${icon('image')}<span>Choose a thumbnail</span><small>Image stays in this browser session.</small>`}</label><input id="${id}-thumbnail" type="file" data-nl-field="thumbnail" accept="image/*" class="nl-file-input">${state.thumbnail ? button('Remove thumbnail', 'remove-thumbnail', 'ghost small') : ''}</div></section><section class="nl-settings-card"><h3>Advanced</h3><div class="nl-field"><label for="${id}-capture">Email capture</label>${select('capture', [['None', 'None'], ['Optional', 'Optional']], 'Email capture')}</div><div class="nl-field"><label for="${id}-comments">Comments</label>${select('comments', [['All subscribers', 'All subscribers'], ['Paid subscribers', 'Paid subscribers'], ['Disabled', 'Disabled']], 'Comments')}</div></section><section class="nl-settings-card"><h3>UTM parameters</h3>${toggle('webUtm', 'Add tracking parameters', 'Local demo setting only.')}</section><section class="nl-settings-card"><h3>Audio</h3>${toggle('audio', 'Enable audio version', 'Illustrative control. No audio is generated.')}</section><section class="nl-settings-card"><h3>Search engine optimization</h3>${textareaField('metaTitle', 'Meta title', 'Recommended length: 60 characters. Maximum: 200.', 200, true)}${textareaField('metaDescription', 'Meta description', 'Recommended length: 145 characters. Maximum: 500.', 500, true)}${seoPreview()}</section></div>`;
  }

  function summaryCard(label, summary, glyph, content, editStage) {
    return `<details class="nl-review-card"><summary>${icon(glyph)}<span><small>${esc(label)}</small><strong>${esc(summary)}</strong></span>${icon('down')}</summary><div class="nl-review-details">${content}</div><div class="nl-review-edit">${button('Edit', 'edit-stage', 'ghost small', `data-nl-stage="${editStage}"`)}</div></details>`;
  }

  function review() {
    if (state.outcome) return outcomeView();
    return `<div class="nl-settings-column nl-review"><div class="nl-review-title">${icon('mail')}<h3>Review and publish</h3><p>Check your example post before completing the simulation.</p></div>${errorNotice()}
      ${summaryCard('Publish to', channelLabel(), 'users', `<dl>${sendsEmail() ? `<div><dt>Email audience</dt><dd>${shortNumber(recipients())} fictional recipients</dd></div>` : ''}${publishesWeb() ? `<div><dt>Web audience</dt><dd>${state.webAll ? 'All subscribers' : 'No selected readers'}</dd></div>` : ''}</dl>`, 'Audience')}
      ${summaryCard('Post title', state.title, 'pencil', `<p>${esc(state.subtitle)}</p><p>${esc(state.body.substring(0, 240))}${state.body.length > 240 ? '…' : ''}</p>`, 'Compose')}
      ${sendsEmail() ? summaryCard('Subject line', state.subject, 'mail', `<dl><div><dt>Subject</dt><dd>${esc(state.subject)}</dd></div><div><dt>Preview text</dt><dd>${esc(state.preview || 'None')}</dd></div><div><dt>Sender</dt><dd>${esc(state.sender === 'inherited' ? 'The weekly edit' : state.senderName)}</dd></div></dl>`, 'Email') : ''}
      ${summaryCard('Template style', 'Default Post Style', 'palette', `<p>${state.font === 'serif' ? 'Serif' : 'Sans serif'} text, ${state.textSize} px. ${state.width} px content width.</p>`, 'Compose')}
      <div class="nl-review-actions">${sendsEmail() ? button('Send test email', 'test-email', 'secondary') : '<span></span>'}${button('Schedule', 'schedule')}</div><p class="nl-helper">Both actions are local simulations. Nothing is sent, scheduled, or published in beehiiv.</p><div class="nl-inline-status" role="status" data-nl-test-status></div></div>`;
  }

  function outcomeView() {
    const later = state.outcome.timing === 'later';
    return `<div class="nl-settings-column"><div class="nl-outcome">${icon(later ? 'calendar' : 'check')}<span class="bh-badge violet">Demo only</span><h3>${later ? 'Scheduled in this demo' : 'Simulation complete'}</h3><p>${later ? `The example post is marked for ${esc(new Date(state.outcome.date).toLocaleString())} in your browser's time zone.` : 'You reached the end of the example publishing flow.'}</p><div class="nl-outcome-details">${sendsEmail() ? `<p><strong>Email</strong> ${later ? 'Pending simulated send' : 'Simulated send'} to ${shortNumber(recipients())} fictional recipients.</p>` : ''}${publishesWeb() ? `<p><strong>Web</strong> ${later ? 'Pending simulated publication' : 'Simulated publication'} at example.com/p/${esc(state.slug)}.</p>` : ''}</div><div class="bh-alert info">${icon('info')}<div>No email was sent, no website was published, and no future job was scheduled. This state exists only in the component-library demo.</div></div>${button('Return to draft', 'return-draft', 'secondary')}</div></div>`;
  }

  function previewDialog() {
    return `<dialog class="nl-dialog nl-preview-dialog" id="${id}-preview" aria-labelledby="${id}-preview-title"><div class="nl-dialog-heading"><h3 id="${id}-preview-title">Post preview <small>Demo</small></h3>${button(icon('close'), 'close-dialog', 'ghost', 'aria-label="Close preview"')}</div><article class="nl-preview-article" style="font-size:${state.textSize}px;font-family:${state.font === 'serif' ? 'Georgia,serif' : 'inherit'}">${state.thumbnail ? `<img class="nl-preview-thumbnail" src="${state.thumbnail}" alt="Selected post thumbnail">` : ''}<h2>${esc(state.title || 'Untitled post')}</h2><p class="nl-preview-subtitle">${esc(state.subtitle)}</p><div class="nl-author">The weekly edit · Fictional publication</div>${state.body.split(/\n\s*\n/).map(paragraph => `<p>${esc(paragraph).replace(/\n/g, '<br>')}</p>`).join('')}</article></dialog>`;
  }

  function scheduleDialog() {
    return `<dialog class="nl-dialog" id="${id}-schedule" aria-labelledby="${id}-schedule-title"><form data-nl-form="schedule" novalidate><div class="nl-dialog-heading"><h3 id="${id}-schedule-title">Schedule publication</h3>${button(icon('close'), 'close-dialog', 'ghost', 'aria-label="Close scheduling"')}</div><div class="nl-dialog-body"><span class="bh-badge violet">Local simulation</span><fieldset class="nl-timing-options"><legend class="nl-sr-only">Publication timing</legend>${[['later', 'Schedule for later'], ['now', 'Publish now']].map(([value, label]) => `<label><input type="radio" name="${id}-timing" data-nl-field="timing" value="${value}" ${state.timing === value ? 'checked' : ''}>${label}</label>`).join('')}</fieldset><div class="nl-field" data-nl-date-wrap ${state.timing === 'now' ? 'hidden' : ''}><label for="${id}-date">Date and time</label><input class="bh-input" type="datetime-local" id="${id}-date" data-nl-field="date" value="${esc(state.date)}"><p class="nl-helper">Your browser's local time zone. Choose a future time.</p></div><div class="nl-schedule-error" data-nl-schedule-error role="alert"></div><p class="nl-helper">This demonstration does not send email, publish a website, or create a real schedule.</p></div><div class="nl-dialog-footer">${button('Cancel', 'close-dialog', 'secondary')}<button class="bh-button" type="submit" data-nl-confirm>${state.timing === 'later' ? 'Simulate scheduling' : 'Simulate publication'}</button></div></form></dialog>`;
  }

  function render(focusName = null, focusStage = false) {
    if (disposed) return;
    const route = stages();
    if (!route.includes(state.stage)) state.stage = 'Audience';
    const index = route.indexOf(state.stage);
    container.innerHTML = `<section class="nl-demo" aria-label="Newsletter publishing demo"><div class="nl-demo-note"><span class="bh-badge violet">Interactive reconstruction</span><span>Fictional content. Changes reset when you leave this example.</span>${button('Reset demo', 'reset', 'ghost small')}</div><div class="nl-shell"><header class="nl-topbar"><div class="nl-post-mark">${icon('mail')}<span>Post editor</span></div><nav class="nl-stage-nav" aria-label="Post stages">${route.map(stage => `<button type="button" data-nl-action="stage" data-nl-stage="${stage}" ${stage === state.stage ? 'aria-current="step" class="active"' : ''}>${stage}</button>`).join('')}</nav><div class="nl-top-actions">${button('Preview', 'preview', 'secondary small')}${state.stage !== 'Review' ? button('Next', 'next', 'small') : ''}</div></header><div class="nl-draft-toolbar"><span class="bh-badge">${state.outcome ? 'Demo complete' : 'Draft'}</span><span class="nl-sync" role="status"><span aria-hidden="true"></span><span data-nl-save-status>Synced in demo</span></span><span class="nl-toolbar-divider"></span><span class="nl-toolbar-caption">${esc(state.stage)}</span><span class="nl-toolbar-caption nl-right">No live account connected</span></div><div class="nl-workspace"><div class="nl-stage-content" data-nl-stage-content tabindex="-1">${({Compose: compose, Audience: audience, Email: email, Web: web, Review: review})[state.stage]()}</div></div>${state.stage !== 'Review' ? `<footer class="nl-bottom-nav">${button('Back', 'back', 'ghost', index === 0 ? 'disabled' : '')}<span>${index + 1} of ${route.length}</span>${button(state.stage === route[route.length - 2] ? 'Review post' : 'Next', 'next', 'secondary')}</footer>` : ''}</div>${previewDialog()}${scheduleDialog()}</section>`;
    container.querySelectorAll('dialog').forEach(dialog => { dialog.addEventListener('close', restoreFocus); dialog.addEventListener('cancel', cancelPending); });
    if (focusName) (container.querySelector(`[data-nl-field="${focusName}"]:checked`) || container.querySelector(`[data-nl-field="${focusName}"]`))?.focus({preventScroll: true});
    else if (focusStage) container.querySelector('[data-nl-stage-content]')?.focus({preventScroll: true});
  }

  function validateReview() {
    if (!state.title.trim()) return {stage: 'Compose', field: 'title', message: 'Add a post title before reviewing your post.'};
    if (sendsEmail() && !state.subject.trim()) return {stage: 'Email', field: 'subject', message: 'Add a subject line for the email.'};
    if (sendsEmail() && state.subject.length > 200) return {stage: 'Email', field: 'subject', message: 'Shorten the subject line to 200 characters or fewer.'};
    if (sendsEmail() && state.preview.length > 200) return {stage: 'Email', field: 'preview', message: 'Shorten the preview text to 200 characters or fewer.'};
    if (sendsEmail() && recipients() === 0) return {stage: 'Audience', field: 'emailAll', message: 'Select at least one email recipient, or switch to Web only.'};
    if (publishesWeb() && !state.webAll) return {stage: 'Audience', field: 'webAll', message: 'Choose the web audience for this demo, or switch to Email only.'};
    if (publishesWeb() && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(state.slug)) return {stage: 'Web', field: 'slug', message: 'Use a post URL with lowercase letters, numbers, and single hyphens.'};
    return null;
  }

  function go(stage) {
    const problem = stage === 'Review' ? validateReview() : null;
    state.error = problem?.message || '';
    state.errorField = problem?.field || '';
    state.stage = problem?.stage || stage;
    state.outcome = null;
    render(problem?.field, !problem);
  }

  function restoreFocus() {
    if (dialogOpener?.isConnected) dialogOpener.focus({preventScroll: true});
  }

  function cancelPending() {
    clearTimeout(timer);
    state.busy = false;
    container.querySelectorAll('[data-nl-form="schedule"] input').forEach(input=>input.disabled=false);
    const confirm = container.querySelector('[data-nl-confirm]');
    if (confirm) { confirm.disabled = false; confirm.textContent = state.timing === 'later' ? 'Simulate scheduling' : 'Simulate publication'; }
  }

  function markSaved() {
    state.synced = false;
    const status = container.querySelector('[data-nl-save-status]');
    if (status) status.textContent = 'Saving locally…';
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      if (disposed) return;
      state.synced = true;
      const current = container.querySelector('[data-nl-save-status]');
      if (current) current.textContent = 'Synced in demo';
    }, 350);
  }

  function onInput(event) {
    if(state.busy)return;
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) return;
    const name = target.dataset.nlField;
    if (!name || target.type === 'checkbox' || target.type === 'radio' || target.type === 'file') return;
    state[name] = target.value;
    if (['subject', 'preview', 'slug', 'metaTitle', 'metaDescription'].includes(name)) state.overridden.add(name);
    if (name === 'title' || name === 'subtitle') derivedFields();
    const counter = container.querySelector(`[data-nl-counter="${name}"]`);
    if (counter) counter.textContent = `${state[name].length}${['subject', 'subjectB', 'preview', 'metaTitle'].includes(name) ? ' / 200' : name === 'metaDescription' ? ' / 500' : ''}`;
    const seoTitle = container.querySelector('[data-nl-seo-title]');
    const seoDescription = container.querySelector('[data-nl-seo-description]');
    const seoSlug = container.querySelector('[data-nl-seo-slug]');
    if (seoTitle) seoTitle.textContent = state.metaTitle || state.title || 'Your post title';
    if (seoDescription) seoDescription.textContent = state.metaDescription || 'A short description of your post.';
    if (seoSlug) seoSlug.textContent = state.slug || 'your-post';
    const senderPreview = container.querySelector('[data-nl-sender-preview]');
    if (senderPreview) senderPreview.textContent = state.sender === 'inherited' ? 'The weekly edit' : state.senderName;
    markSaved();
  }

  function onChange(event) {
    if(state.busy)return;
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement)) return;
    // Text input is already handled without rerendering; preserve blur and click targets.
    if(target instanceof HTMLInputElement&&!['checkbox','radio','file'].includes(target.type))return;
    const name = target.dataset.nlField;
    if (!name) return;
    if (name === 'thumbnail') {
      const file = target.files?.[0];
      if (!file) return;
      if (!file.type.startsWith('image/')) { state.error = 'Choose an image file for the thumbnail.'; state.errorField = 'thumbnail'; render(); return; }
      if (state.thumbnail) URL.revokeObjectURL(state.thumbnail);
      state.thumbnail = URL.createObjectURL(file);
    } else if (target.type === 'checkbox') state[name] = target.checked;
    else state[name] = target.value;
    if (name === 'timing') {
      container.querySelector('[data-nl-date-wrap]').hidden = state.timing === 'now';
      container.querySelector('[data-nl-confirm]').textContent = state.timing === 'later' ? 'Simulate scheduling' : 'Simulate publication';
      return;
    }
    if (name === 'date') return;
    state.error = ''; state.errorField = '';
    render(name);
  }

  function onClick(event) {
    const actionElement = event.target.closest('[data-nl-action]');
    if (!actionElement || !container.contains(actionElement)) return;
    const action = actionElement.dataset.nlAction;
    if (state.busy && action !== 'close-dialog') return;
    if (action === 'stage' || action === 'edit-stage') return go(actionElement.dataset.nlStage);
    if (action === 'next' || action === 'back') {
      const route = stages();
      return go(route[Math.max(0, Math.min(route.length - 1, route.indexOf(state.stage) + (action === 'next' ? 1 : -1)))]);
    }
    if (action === 'reset-field') {
      const name = actionElement.dataset.nlName;
      state.overridden.delete(name); derivedFields(); render(name); return;
    }
    if (action === 'insert-name') {
      state.subject = (state.subject + ' {{ first_name }}').slice(0, 200); state.overridden.add('subject'); render('subject'); return;
    }
    if (action === 'insert-paragraph' || action === 'insert-heading') {
      state.body += action === 'insert-heading' ? '\n\nYour next idea\n' : '\n\n'; render('body'); const field = container.querySelector('[data-nl-field="body"]'); field.setSelectionRange(field.value.length, field.value.length); return;
    }
    if (action === 'preview') {
      // Rebuild preview from current input values, then open it without losing draft state.
      render(); dialogOpener = container.querySelector('[data-nl-action="preview"]'); container.querySelector(`#${id}-preview`).showModal(); return;
    }
    if (action === 'schedule') {
      const problem = validateReview();
      if (problem) return go('Review');
      dialogOpener = actionElement; container.querySelector(`#${id}-schedule`).showModal(); return;
    }
    if (action === 'close-dialog') { cancelPending(); actionElement.closest('dialog')?.close(); return; }
    if (action === 'test-email') {
      const status = container.querySelector('[data-nl-test-status]'); status.textContent = 'Test preview simulated. No email was sent. Use Preview to inspect the example post.'; return;
    }
    if (action === 'return-draft') { state.outcome = null; return go('Compose'); }
    if (action === 'remove-thumbnail') { URL.revokeObjectURL(state.thumbnail); state.thumbnail = ''; render(); return; }
    if (action === 'reset') {
      clearTimeout(timer); clearTimeout(saveTimer);
      if (state.thumbnail) URL.revokeObjectURL(state.thumbnail);
      Object.assign(state, initialState, {overridden: new Set()});
      render(null, true);
    }
  }

  function onSubmit(event) {
    if (event.target.dataset.nlForm !== 'schedule') return;
    event.preventDefault();
    if (state.busy) return;
    const error = container.querySelector('[data-nl-schedule-error]');
    if (state.timing === 'later' && (!state.date || !Number.isFinite(new Date(state.date).getTime()) || new Date(state.date).getTime() <= Date.now())) {
      error.textContent = 'Choose a future date and time for the simulated schedule.';
      container.querySelector(`#${id}-date`).setAttribute('aria-invalid', 'true');
      container.querySelector(`#${id}-date`).focus(); return;
    }
    error.textContent = '';
    container.querySelector(`#${id}-date`).removeAttribute('aria-invalid');
    const submittedSchedule={timing:state.timing,date:state.date};
    container.querySelectorAll('[data-nl-form="schedule"] input').forEach(input=>input.disabled=true);
    state.busy = true;
    const confirm = container.querySelector('[data-nl-confirm]'); confirm.disabled = true; confirm.textContent = 'Completing simulation…';
    timer = setTimeout(() => {
      if (disposed) return;
      state.busy = false;
      state.outcome = submittedSchedule;
      container.querySelector(`#${id}-schedule`)?.close();
      render(null, true);
    }, 500);
  }

  container.addEventListener('input', onInput);
  container.addEventListener('change', onChange);
  container.addEventListener('click', onClick);
  container.addEventListener('submit', onSubmit);
  render();
  function cleanup() {
    disposed = true; clearTimeout(timer); clearTimeout(saveTimer);
    if (state.thumbnail) URL.revokeObjectURL(state.thumbnail);
    container.querySelectorAll('dialog').forEach(dialog => { dialog.removeEventListener('close', restoreFocus); dialog.removeEventListener('cancel', cancelPending); if (dialog.open) dialog.close(); });
    container.removeEventListener('input', onInput); container.removeEventListener('change', onChange);
    container.removeEventListener('click', onClick); container.removeEventListener('submit', onSubmit);
  }
  return cleanup;
}
