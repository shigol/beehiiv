/**
 * Browser-only reconstruction of beehiiv's podcast import pattern.
 * Visual reference: Eugene's 4 December 2026 captures.
 * No fetch calls, live account changes, imports, redirects or publication.
 * Error, loading duration, recovery and completion copy are demo behavior.
 */
let instanceCount = 0;

const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[character]));

const HOSTS = ['Acast', 'ART19', 'Blubrry', 'Buzzsprout', 'Captivate', 'Castos',
  'Libsyn', 'Megaphone', 'Omny Studio', 'Podbean', 'Podigee', 'Podomatic',
  'Podspace', 'RedCircle', 'RSS.com', 'Simplecast', 'SoundCloud',
  'Spotify for Creators', 'Spreaker', 'Transistor', 'Other'];

const AD_OPTIONS = [
  ['baked', 'I bake ads into the episodes', 'Ads are part of the audio file you upload.'],
  ['dynamic', 'I insert ads dynamically', 'Ads are inserted with dynamic ad insertion (DAI) by an ad server.'],
  ['none', 'No, it does not have ads', 'My podcast does not currently run advertising.']
];

const TITLES = {
  host: 'What podcast hosting platform are you importing from?',
  episodes: 'How many episodes are in your podcast feed?',
  format: 'What format is your podcast in?',
  premium: "Is the podcast you're importing premium?",
  monetization: 'Do you monetize your podcast?',
  feed: 'Do you currently use the beehiiv Podcast Feed block?',
  review: 'Ready to import your podcast',
  next: "Here's what's next",
  show: 'Complete your podcast import'
};

const SUBTITLES = {
  host: 'Select your hosting platform so we can personalize your import steps and provide redirect guidance.',
  episodes: 'An estimate is fine. This helps us understand the size of your podcast library and prepare your import.',
  format: 'Check all that apply.',
  premium: 'Choose yes if all or some of its episodes are available only to paid subscribers.',
  monetization: 'Check all that apply.',
  feed: 'The Podcast Feed block lets you pull in episodes from an externally hosted podcast RSS feed using a content block in the Website Builder.',
  review: 'Add your current RSS feed URL to start the import.',
  next: 'Your example feed has been checked. Continue through the remaining demo steps.',
  show: 'Example show · Local simulation'
};

export function mountFlow(container) {
  if (!(container instanceof HTMLElement)) throw new TypeError('mountFlow needs a container element.');
  const prefix = `podcast-flow-${++instanceCount}`;
  let disposed = false;
  let timer = null;
  let stage = 'host';
  let loading = false;
  let error = '';
  let simulateFailure = false;
  let redirected = false;
  let episodeNotice = false;
  let videoNotice = false;
  let form = freshForm();

  function icon(name) {
    const paths = {
      audio: '<path d="M9 18V5l12-2v13M9 8l12-2"/><ellipse cx="6" cy="18" rx="3" ry="3"/><ellipse cx="18" cy="16" rx="3" ry="3"/>',
      video: '<rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 9 5-3v12l-5-3"/>',
      dynamic: '<path d="m13 2-3 8H5l6 12 3-9h5L13 2Z"/>',
      none: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
      warning: '<path d="m10.3 3.8-8 13.9a2 2 0 0 0 1.7 3h16a2 2 0 0 0 1.7-3l-8-13.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 4h.01"/>',
      info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
      check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>'
    };
    return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.info}</svg>`;
  }

  function freshForm() {
    return { host: '', episodes: '', formats: [], premium: '', monetization: [], feed: '', rss: '' };
  }

  function stages() {
    return ['host', 'episodes', 'format', 'premium', ...(form.premium === 'Yes' ? [] : ['monetization']), 'feed', 'review', 'next'];
  }

  function selected(name, value) {
    return Array.isArray(form[name]) ? form[name].includes(value) : form[name] === value;
  }

  function choice(name, value, description = '', multiple = false, compact = false, iconName = '', displayLabel = value) {
    const id = `${prefix}-${name}-${value.replace(/[^a-zA-Z0-9]/g, '-')}`;
    const active = selected(name, value);
    return `<label class="bh-choice ${active ? 'selected' : ''} ${compact ? 'flow-chip' : 'flow-row'} ${iconName ? 'flow-rich-choice' : ''}" for="${id}">
      ${iconName ? `<span class="flow-choice-icon">${icon(iconName)}</span>` : ''}
      <span class="flow-choice-copy"><span class="flow-choice-title">${escapeHTML(displayLabel)}</span>${description ? `<span class="bh-help">${escapeHTML(description)}</span>` : ''}</span>
      <input id="${id}" type="${multiple ? 'checkbox' : 'radio'}" name="${prefix}-${name}" data-field="${name}" value="${escapeHTML(value)}" ${active ? 'checked' : ''}>
    </label>`;
  }

  function adChoice(value, title, description) {
    const id = `${prefix}-monetization-${value}`;
    return `<label class="bh-choice flow-row flow-rich-choice ${selected('monetization', value) ? 'selected' : ''}" for="${id}">
      <span class="flow-choice-icon">${icon(value === 'baked' ? 'audio' : value)}</span>
      <span class="flow-choice-copy"><span class="flow-choice-title">${escapeHTML(title)}</span><span class="bh-help">${escapeHTML(description)}</span></span>
      <input id="${id}" type="checkbox" name="${prefix}-monetization" data-field="monetization" value="${value}" ${selected('monetization', value) ? 'checked' : ''}>
    </label>`;
  }

  function ready() {
    if (stage === 'host') return Boolean(form.host);
    if (stage === 'episodes') return Boolean(form.episodes);
    if (stage === 'format') return form.formats.length > 0;
    if (stage === 'premium') return Boolean(form.premium);
    if (stage === 'monetization') return form.monetization.length > 0;
    if (stage === 'feed') return Boolean(form.feed);
    if (stage === 'review') return Boolean(form.rss.trim());
    return true;
  }

  function group(content, className = 'flow-stacked') {
    return `<fieldset class="flow-options ${className}" aria-labelledby="${prefix}-title"><legend class="flow-sr-only">${escapeHTML(TITLES[stage])}</legend>${content}</fieldset>`;
  }

  function content() {
    if (stage === 'host') return group(HOSTS.map(host => choice('host', host, '', false, true)).join(''), 'flow-chip-group flow-host-grid');
    if (stage === 'episodes') return group([['Under 50', '< 50'], ['50 to 100', '50–100'], ['100 to 250', '100–250'], ['250+', '250+']].map(([value, label]) => choice('episodes', value, '', false, true, '', label)).join(''), 'flow-chip-group flow-count-group');
    if (stage === 'format') return (form.formats.includes('Video') ? `<div class="bh-alert warning">${icon('warning')}<div><strong>Video hosting is coming soon.</strong><p>For now, we'll migrate your audio, and you can keep managing video separately. Video distribution to Apple, Spotify, and YouTube is coming to beehiiv soon.</p></div></div>` : '') + group(
      choice('formats', 'Audio', 'Audio-first episodes distributed by RSS.', true, false, 'audio') +
      choice('formats', 'Video', 'Episodes include video or a separate video upload workflow.', true, false, 'video')
    ) + (videoNotice ? '<p class="bh-help" role="status">Demo only. No notification subscription was created.</p>' : '');
    if (stage === 'premium') return group(choice('premium', 'Yes') + choice('premium', 'No'));
    if (stage === 'monetization') return group(AD_OPTIONS.map(item => adChoice(...item)).join(''));
    if (stage === 'feed') return group(['Yes', 'No', "I don't know"].map(value => choice('feed', value)).join(''));
    if (stage === 'review') {
      const rows = [
        ['Current host', form.host], ['Episodes in feed', form.episodes], ['Format', form.formats.join(', ')],
        ['Premium podcast', form.premium],
        ...(form.premium === 'Yes' ? [] : [['Monetization', form.monetization.map(value => AD_OPTIONS.find(item => item[0] === value)?.[1]).join(', ')]]),
        ['Podcast Feed block', form.feed]
      ];
      return `<div class="bh-alert info">${icon('info')}<div>By importing, you confirm that you own or have a license to this content.</div></div>
        <dl class="flow-summary">${rows.map(([key, value]) => `<div><dt>${escapeHTML(key)}</dt><dd>${escapeHTML(value)}</dd></div>`).join('')}</dl>
        <div class="bh-field"><label for="${prefix}-rss">Podcast RSS feed URL</label>
          <input class="bh-input" id="${prefix}-rss" data-field="rss" type="url" inputmode="url" autocomplete="off" spellcheck="false" placeholder="https://example.com/feed.xml" value="${escapeHTML(form.rss)}" aria-describedby="${prefix}-rss-help ${error ? `${prefix}-error` : `${prefix}-simulation`}" ${error ? 'aria-invalid="true"' : ''} ${loading ? 'disabled' : ''}>
          <p class="bh-help" id="${prefix}-rss-help">We'll use your feed to prepare your ad break template.</p>
        </div>
        <p class="bh-help" id="${prefix}-simulation">In this library, the URL is checked locally for its format. No feed is fetched or imported.</p>
        ${error ? `<div id="${prefix}-error" class="bh-alert error" role="alert">${escapeHTML(error)}</div>` : ''}
        ${loading ? '<div class="bh-alert info" role="status">Checking the example feed…</div>' : ''}`;
    }
    if (stage === 'next') return `<ol class="flow-next-list"><li>Review the import to confirm all your episodes moved to beehiiv.</li><li>Set up your redirect.</li><li>Sync your distribution accounts for Apple Podcasts, Spotify, and other listening apps.</li></ol>
      <div class="bh-alert success">${icon('check')}<div><strong>Example import complete</strong><p>Set up your redirect before publishing new episodes.</p></div></div>
      <p class="bh-help">This demo clarifies the completion message. The captured product screen says “You're all set” before the redirect is complete.</p>`;
    if (stage === 'show') return `<div class="flow-show-header"><div><strong>The weekly edit</strong><p class="bh-help">Fictional podcast for this demo</p></div><span class="bh-badge ${redirected ? 'success' : ''}">${redirected ? 'Ready' : 'Redirect pending'}</span></div>
      <ul class="flow-checklist">
        <li class="flow-checklist-done"><span aria-hidden="true">✓</span><span>Validate RSS feed <small class="bh-help">Complete in this simulation</small></span></li>
        <li class="flow-checklist-done"><span aria-hidden="true">✓</span><span>Import episodes <small class="bh-help">Complete in this simulation</small></span></li>
        <li><span aria-hidden="true">${redirected ? '✓' : '○'}</span><span><strong>Redirect your previous host to beehiiv</strong><p class="bh-help">${redirected ? 'The demo redirect is confirmed. Publishing controls are now enabled.' : `Set up the redirect at ${escapeHTML(form.host || 'your previous host')}. This demo lets you simulate the confirmation.`}</p>${!redirected ? '<button type="button" class="bh-button secondary" data-action="redirect">Simulate redirect confirmation</button>' : ''}</span></li>
      </ul>
      ${!redirected ? '<div class="bh-alert info">You can publish new episodes and manage feed distribution when your redirect is in place.</div>' : '<div class="bh-alert success" role="status">Redirect confirmed in this demo. Your example show is ready for a new episode.</div>'}
      <button type="button" class="bh-button" data-action="episode" ${redirected ? '' : 'disabled'}>New episode</button>
      ${episodeNotice ? '<p class="bh-help" role="status">The new-episode action is enabled. This library demo ends here; no episode was created or published.</p>' : ''}`;
    return '';
  }

  function render(focusTarget = null, focusTitle = false) {
    if (disposed) return;
    const route = stages();
    const index = route.indexOf(stage);
    const isShow = stage === 'show';
    container.innerHTML = `<div class="flow-demo-header">
      <p class="bh-help"><strong>Interactive reconstruction.</strong> Choices stay in this demo. Nothing changes in beehiiv.</p>
      <details class="flow-demo-controls"><summary>Demo controls</summary><div class="flow-demo-actions"><button class="bh-button secondary" type="button" data-action="review" ${loading ? 'disabled' : ''}>Try the review step</button><button class="bh-button ghost" type="button" data-action="restart">Restart</button><label class="flow-failure-option"><input type="checkbox" data-action="failure" ${simulateFailure ? 'checked' : ''} ${loading ? 'disabled' : ''}> Simulate the next feed check failing</label></div><p class="bh-help">Loading, error recovery, and redirect confirmation are illustrative demo states.</p></details>
    </div>
    <section class="flow-card" aria-labelledby="${prefix}-title" ${loading ? 'aria-busy="true"' : ''}>
      <form novalidate>
        <div class="flow-body">
          ${!isShow ? `<div class="flow-progress" role="progressbar" aria-label="Import setup" aria-valuemin="1" aria-valuemax="${route.length}" aria-valuenow="${index + 1}" aria-valuetext="Step ${index + 1} of ${route.length}: ${escapeHTML(TITLES[stage])}">${route.map((name, i) => `<span class="flow-dot ${i === index ? 'active' : ''}" aria-hidden="true"></span>`).join('')}</div><p class="flow-step-label flow-sr-only">Step ${index + 1} of ${route.length}</p>` : ''}
          <h3 class="flow-title" id="${prefix}-title" tabindex="-1">${escapeHTML(TITLES[stage])}</h3>
          <p class="flow-subtitle">${escapeHTML(SUBTITLES[stage])}</p>
          ${content()}
        </div>
        ${!isShow ? `<div class="flow-footer">${index > 0 && stage !== 'next' ? `<button type="button" class="bh-button ghost" data-action="back" ${loading ? 'disabled' : ''}>Back</button>` : '<span></span>'}<div class="flow-footer-actions">${stage === 'format' && form.formats.includes('Video') ? `<button type="button" class="bh-button secondary" data-action="video-notice">${videoNotice ? 'Demo notification selected' : "Notify me when it's ready"}</button>` : ''}<button type="submit" class="bh-button" ${!ready() || loading ? 'disabled' : ''}>${loading ? 'Checking feed…' : stage === 'review' ? (error ? 'Try again' : 'Check feed and continue') : stage === 'next' ? 'Open demo show' : 'Continue'}</button></div></div>` : '<div class="flow-footer"><button type="button" class="bh-button ghost" data-action="back-to-next">Back to next steps</button><button type="button" class="bh-button secondary" data-action="restart">Restart demo</button></div>'}
      </form>
    </section>`;
    if (focusTitle) container.querySelector(`#${prefix}-title`)?.focus({ preventScroll: true });
    else if (focusTarget) container.querySelector(`#${CSS.escape(focusTarget)}`)?.focus({ preventScroll: true });
  }

  function navigate(next) {
    stage = next;
    error = '';
    render(null, true);
  }

  function checkFeed() {
    let parsed;
    try { parsed = new URL(form.rss.trim()); } catch { /* Render a specific, recoverable error below. */ }
    if (!parsed || !['https:', 'http:'].includes(parsed.protocol) || !parsed.hostname.includes('.')) {
      error = 'Enter a complete RSS feed URL, such as https://example.com/feed.xml.';
      render(`${prefix}-rss`);
      return;
    }
    loading = true;
    error = '';
    render(null, true);
    timer = setTimeout(() => {
      if (disposed) return;
      loading = false;
      if (simulateFailure) {
        simulateFailure = false;
        error = "We couldn't read this feed. Check the URL and try again. This was a simulated failure; the next attempt can succeed.";
        render(`${prefix}-rss`);
      } else navigate('next');
    }, 900);
  }

  function onSubmit(event) {
    event.preventDefault();
    if (loading || !ready()) return;
    if (stage === 'review') return checkFeed();
    if (stage === 'next') return navigate('show');
    const route = stages();
    navigate(route[route.indexOf(stage) + 1] || 'next');
  }

  function onChange(event) {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement)) return;
    if (target.dataset.action === 'failure') { simulateFailure = target.checked; return; }
    const name = target.dataset.field;
    if (!name || name === 'rss' || loading) return;
    if (Array.isArray(form[name])) {
      const values = new Set(form[name]);
      if (target.checked) values.add(target.value); else values.delete(target.value);
      if (name === 'monetization' && target.checked) {
        if (target.value === 'none') { values.clear(); values.add('none'); }
        else values.delete('none');
      }
      form[name] = [...values];
    } else form[name] = target.value;
    render(target.id);
  }

  function onInput(event) {
    if (event.target.dataset.field !== 'rss') return;
    form.rss = event.target.value;
    const submit = container.querySelector('button[type="submit"]');
    if (submit) submit.disabled = !ready() || loading;
  }

  function onClick(event) {
    const button = event.target.closest('button[data-action]');
    if (!button || !container.contains(button)) return;
    const action = button.dataset.action;
    if (action === 'restart') {
      clearTimeout(timer);
      loading = false;
      redirected = false;
      episodeNotice = false;
      videoNotice = false;
      simulateFailure = false;
      form = freshForm();
      return navigate('host');
    }
    if (loading) return;
    if (action === 'review') {
      redirected = false;
      episodeNotice = false;
      videoNotice = false;
      form = { host: 'Spotify for Creators', episodes: 'Under 50', formats: ['Audio'], premium: 'No', monetization: ['none'], feed: 'No', rss: 'https://example.com/feed.xml' };
      return navigate('review');
    }
    if (action === 'back') {
      const route = stages();
      return navigate(route[Math.max(0, route.indexOf(stage) - 1)]);
    }
    if (action === 'back-to-next') return navigate('next');
    if (action === 'redirect') { redirected = true; render(null, true); }
    if (action === 'episode') { episodeNotice = true; render(null, true); }
    if (action === 'video-notice') { videoNotice = true; render(null, true); }
  }

  container.addEventListener('submit', onSubmit);
  container.addEventListener('change', onChange);
  container.addEventListener('input', onInput);
  container.addEventListener('click', onClick);
  render();
  return function unmountFlow() {
    disposed = true;
    clearTimeout(timer);
    container.removeEventListener('submit', onSubmit);
    container.removeEventListener('change', onChange);
    container.removeEventListener('input', onInput);
    container.removeEventListener('click', onClick);
  };
}
