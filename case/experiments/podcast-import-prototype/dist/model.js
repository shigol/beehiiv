/**
 * Deterministic local prototype model. No network, browser, clock, payment or email APIs.
 * Counts, hosts, checks and notifications are fictional scenario fixtures.
 * Persistence: JSON.stringify(state), then restoreState(raw) to validate and resume.
 */
export const canSearch = query => [...String(query ?? '').trim()].length >= 3;

export const SCENARIOS = [
  ['happy', 'Audio and video with detected ads', 'Core flow', '312 episodes. Dynamic ads detected.'],
  ['audio', 'Audio-only show', 'Core flow', '48 audio episodes from Libsyn.'],
  ['undetected', 'No ads detected', 'Core flow', 'The user must choose an advertising answer.'],
  ['premium', 'Premium episodes', 'Core flow', 'Premium is selected. Advertising is still confirmed.'],
  ['baked', 'Baked-in advertising', 'Core flow', 'The user confirms ads embedded in the audio.'],
  ['feed-block', 'Existing Podcast Feed block', 'Core flow', 'The existing website block is linked after import.'],
  ['duplicate', 'Already hosted on beehiiv', 'Eligibility', 'A duplicate show cannot be imported.'],
  ['capacity', 'No room on the current plan', 'Eligibility', 'A simulated Lite upgrade resolves show capacity.'],
  ['unknown-host', 'Unknown redirect support', 'Eligibility', 'The user can choose to import after reading the warning.'],
  ['youtube', 'YouTube link', 'Discovery', 'A YouTube URL cannot be used as an RSS source.'],
  ['no-results', 'No matching show', 'Discovery', 'Search finds no matching directory listing.'],
  ['missing', 'RSS address not found', 'Feed access', 'The feed was moved, removed or mistyped.'],
  ['unavailable', 'Host temporarily unavailable', 'Feed access', 'Retry after the simulated host recovers.'],
  ['blocked', 'Host blocks the importer', 'Feed access', 'The user needs the host to allow feed access.'],
  ['private', 'Private RSS feed', 'Feed access', 'Use the public show feed.'],
  ['locked', 'RSS migration lock', 'Feed access', 'The migration lock must be removed at the source.'],
  ['empty', 'Feed has no episodes', 'Feed access', 'Use a feed containing episodes.'],
  ['unsupported', 'Three unsupported episodes', 'Import', 'Import 309 episodes and exclude three AAC files.'],
  ['all-unsupported', 'No supported episodes', 'Import', 'Prototype extension: importing zero episodes is blocked.'],
  ['interrupted', 'Import stops partway', 'Import', 'Stop at 214, then retry only the remaining 98 episodes.'],
  ['redirect-waiting', 'Waiting for redirect', 'Redirect', 'Import is complete. Publishing stays locked.'],
  ['redirect-overdue', 'Redirect not found after 24 hours', 'Redirect', 'One reminder appears in the prototype notification log.'],
  ['redirect-error', 'Redirect check unavailable', 'Redirect', 'Prototype extension: distinguish check failure from no redirect.'],
  ['wrong-target', 'Redirect points elsewhere', 'Redirect', 'Prototype extension: a different destination does not unlock publishing.'],
  ['complete', 'Redirect found', 'Redirect', 'Publishing and distribution controls are unlocked.']
].map(([id, label, group, description]) => Object.freeze({id, label, group, description}));

export const SHOWS = Object.freeze([
  Object.freeze({id: 'weekly-build', title: 'The Weekly Build', author: 'Maya Ellis', host: 'Buzzsprout', episodes: 312, video: true, feed: 'https://example.com/weekly-build/feed.xml', artKey: 'orange', unsupported: 0}),
  Object.freeze({id: 'weekly-builder', title: 'The Weekly Builder', author: 'Alex Rowan', host: 'Libsyn', episodes: 48, video: false, feed: 'https://example.com/weekly-builder/feed.xml', artKey: 'blue', unsupported: 0})
]);

const ERRORS = {
  'query-required': ['Find your show', 'Enter your show name, a public podcast link, or its RSS address.', 'Enter a name or RSS'],
  duplicate: ['This show is already on beehiiv', 'Importing it again can duplicate episodes and break the RSS.', 'Open your show'],
  capacity: ['Make room for another show', 'Your plan has no room for another show. Upgrade to add this podcast.', 'Upgrade to Lite and import'],
  'unknown-host': ['Check whether your host supports redirects', 'Without a redirect, listeners stay on your old host. Ask your host before you import.', 'Import anyway'],
  youtube: ["YouTube links don't work here", 'Paste the public RSS from your podcast host.', "Where's my RSS?"],
  'no-results': ["We couldn't find that show", 'Try its exact name, or paste your public RSS.', "Where's my RSS?"],
  missing: ["We can't find anything at this address", 'Check the public RSS address with your host.', 'Paste a different RSS'],
  unavailable: ["Your host isn't answering right now", 'Nothing changed on your old host. Try again in a few minutes.', 'Try again'],
  blocked: ['Your host is blocking us', 'Ask your host to allow the importer to read your public RSS.', 'Copy note for my host'],
  private: ['This RSS is private', "Paste your show's public RSS.", 'Paste a different RSS'],
  locked: ['Your RSS is locked', 'Unlock migration at your current host, wait a few minutes, and try again.', 'Try again'],
  empty: ['This RSS has no episodes to import', "Check that this is your podcast's RSS.", 'Paste a different RSS'],
  'all-unsupported': ['No supported episodes to import', 'Convert the files to a supported audio format and try the feed again.', 'See unsupported episodes'],
  'ads-required': ['Choose an advertising option', 'Choose baked-in ads, dynamic ads, or none before continuing.', 'Choose an option'],
  interrupted: ['The import stopped partway', 'The completed episodes are safe. Retry to bring over only the remaining episodes.', 'Try again'],
  'redirect-error': ["We couldn't check the redirect", 'This check failed. It does not mean your redirect is missing.', 'Try checking again'],
  'wrong-target': ['The redirect points to a different feed', 'Update the target at your old host to the beehiiv RSS shown here.', 'Check the destination']
};

const FEED_ERRORS = ['missing', 'unavailable', 'blocked', 'private', 'locked', 'empty'];
const ELIGIBILITY = ['duplicate', 'capacity', 'unknown-host', ...FEED_ERRORS];
const REDIRECT_PRESETS = ['redirect-waiting', 'redirect-overdue', 'redirect-error', 'wrong-target', 'complete'];
const clone = value => JSON.parse(JSON.stringify(value));
const validScenario = scenario => SCENARIOS.some(item => item.id === scenario) ? scenario : 'happy';
const errorFor = code => {
  const [title, message, action] = ERRORS[code] || ERRORS.missing;
  return {code, title, message, action};
};
const addResolution = (state, code) => { if (code && !state.resolvedErrors.includes(code)) state.resolvedErrors.push(code); };
const unresolved = (state, code) => state.issues.includes(code) && !state.resolvedErrors.includes(code);

function notification(state, type, subject, body) {
  const id = `${state.batchId || state.scenario}:${type}`;
  if (!state.notifications.some(item => item.id === id)) state.notifications.push({id, type, subject, body, atMinute: state.clockMinutes});
}

function scenarioShow(scenario, fixture = SHOWS[0], resolvedErrors = []) {
  const show = clone(fixture);
  if (scenario === 'audio') Object.assign(show, clone(SHOWS[1]));
  if (scenario === 'unknown-host') show.host = 'Independent host';
  if (scenario === 'empty' && !resolvedErrors.includes('empty')) show.episodes = 0;
  if (scenario === 'unsupported') show.unsupported = Math.min(3, show.episodes);
  if (scenario === 'all-unsupported' && !resolvedErrors.includes('all-unsupported')) show.unsupported = show.episodes;
  return show;
}

function episodeIds(state) {
  const count = Math.max(0, (state.selected?.episodes || 0) - (state.selected?.unsupported || 0));
  return Array.from({length: count}, (_, index) => `${state.selected.id}:episode-${String(index + 1).padStart(3, '0')}`);
}

const validAdBreaksUpload = upload => upload && typeof upload === 'object' && !Array.isArray(upload)
  && typeof upload.name === 'string' && upload.name.trim().length > 0
  && Number.isSafeInteger(upload.rows) && upload.rows > 0;

function clearManualAdBreaks(state) {
  state.manualAdBreaks = false; state.adBreaksUpload = null; state.adBreaksSkipped = false;
}

export function derived(state) {
  const total = Math.max(0, state.selected?.episodes || 0);
  const excluded = Math.min(total, Math.max(0, state.selected?.unsupported || 0));
  const importable = total - excluded;
  const remaining = Math.max(0, importable - state.imported);
  const importDone = Boolean(state.batchId && importable > 0 && remaining === 0 && !state.failed);
  const canPublish = importDone && state.phase === 'show' && state.redirect === 'found';
  const hasDynamicAds = ['dynamic', 'both'].includes(state.ads);
  const autoAdBreaks = hasDynamicAds && (!state.manualAdBreaks || state.adBreaksSkipped);
  return {hasDynamicAds, autoAdBreaks, importable, excluded, remaining, progress: importable ? Math.min(100, Math.floor(state.imported / importable * 100)) : 0,
    canPublish, checklistDone: Number(importDone) + Number(importDone && state.redirect === 'found'), importDone,
    redirectOverdue: importDone && state.redirect !== 'found' && state.clockMinutes - state.redirectStartedAt >= 1440};
}

export function createState(scenario = 'happy') {
  scenario = validScenario(scenario);
  const state = {
    version: 1, scenario, phase: 'find', dialogOpen: true, query: '', results: [], selected: null, sessionGeneration: 0,
    error: null, searchStatus: 'idle', requestId: 0, premium: scenario === 'premium',
    ads: scenario === 'baked' ? 'baked' : null, adsChosen: scenario === 'baked', checkedShow: false,
    manualAdBreaks: false, adBreaksUpload: null, adBreaksSkipped: false, adBreaksReadyAt: null,
    adBreaksReadyClockMinutes: null, adBreaksStatus: 'none',
    detectedDynamic: !['undetected', 'audio', 'baked', 'premium'].includes(scenario),
    feedBlock: scenario === 'feed-block', feedBlockUpdated: false, imported: 0, importedIds: [],
    excluded: 0, failed: false, hasInterrupted: false, batchId: null, importGeneration: 0, importOrigin: null,
    redirect: 'idle', redirectPaused: false, redirectDemoDeadline: null, redirectChecks: 0, redirectCheckId: 0, hostConfirmed: false, lastRedirectCheckAt: null, targetFeed: null,
    redirectStartedAt: null, clockMinutes: 0, notifications: [], notificationReadIds: [], plan: 'Free', resolvedErrors: [],
    issues: [...(ELIGIBILITY.includes(scenario) ? [scenario] : []), ...(['youtube', 'no-results'].includes(scenario) ? [scenario] : [])],
    connectedApps: [], sourceUnchanged: true
  };
  if (REDIRECT_PRESETS.includes(scenario)) {
    state.selected = scenarioShow(scenario);
    state.query = state.selected.title;
    state.results = [clone(state.selected)];
    state.checkedShow = true;
    state.ads = 'dynamic';
    state.phase = 'show';
    state.dialogOpen = false;
    state.batchId = `${state.selected.id}:session-0:import-1`;
    state.importGeneration = 1;
    state.importOrigin = 'copy';
    state.importedIds = episodeIds(state);
    state.imported = state.importedIds.length;
    state.redirectStartedAt = 0;
    state.lastRedirectCheckAt = 0;
    state.targetFeed = `https://example.com/beehiiv/${state.selected.id}.xml`;
    state.redirect = scenario === 'complete' ? 'found' : scenario === 'redirect-overdue' ? 'overdue' : scenario === 'redirect-error' ? 'error' : scenario === 'wrong-target' ? 'wrong-target' : 'waiting';
    state.hostConfirmed = scenario === 'complete';
    if (scenario === 'redirect-overdue') {
      state.clockMinutes = 1440;
      notification(state, 'redirect-overdue', "We haven't seen your redirect yet", 'Check the target feed at your old host. Your show remains there until the redirect is confirmed.');
    }
    if (scenario === 'redirect-error' || scenario === 'wrong-target') state.error = errorFor(scenario);
    if (scenario === 'complete') notification(state, 'redirect-found', 'Redirect found', 'The simulated redirect is confirmed. Publishing is unlocked in this prototype.');
  }
  return state;
}

/** Restore current and earlier version-1 saves. Invalid or inconsistent saves return null.
 * Missing additive fields receive defaults; pending-operation tokens and progress survive.
 * This validates a local demo snapshot, not credentials or trusted server state.
 */
export function restoreState(raw) {
  try {
    const saved = typeof raw === 'string' ? JSON.parse(raw) : clone(raw);
    const record = value => value && typeof value === 'object' && !Array.isArray(value);
    const integer = value => Number.isSafeInteger(value) && value >= 0;
    const number = value => Number.isFinite(value) && value >= 0;
    if (!record(saved) || saved.version !== 1 || !SCENARIOS.some(item => item.id === saved.scenario)
      || !['find', 'questions', 'ad-breaks', 'review', 'import', 'show'].includes(saved.phase)) return null;
    const state = createState(saved.scenario);
    // Ignore unknown properties rather than carrying arbitrary persisted data forward.
    for (const key of Object.keys(state)) if (Object.hasOwn(saved, key)) state[key] = saved[key];
    const validShow = show => record(show) && SHOWS.some(item => item.id === show.id)
      && ['title', 'author', 'host', 'feed', 'artKey'].every(key => typeof show[key] === 'string')
      && typeof show.video === 'boolean' && integer(show.episodes) && show.episodes <= 10000
      && (show.unsupported === undefined || (integer(show.unsupported) && show.unsupported <= show.episodes));
    if (!Array.isArray(state.results) || !state.results.every(validShow)) return null;
    if (saved.selected == null && state.phase !== 'find') return null;
    if (state.selected !== null && !validShow(state.selected)) return null;
    state.results.forEach(show => { show.unsupported ??= 0; });
    if (state.selected) state.selected.unsupported ??= 0;
    if (typeof state.query !== 'string'
      || !['idle', 'loading', 'results', 'resolving', 'error'].includes(state.searchStatus)
      || ![null, 'baked', 'dynamic', 'both', 'none'].includes(state.ads)
      || !['idle', 'checking', 'waiting', 'overdue', 'found', 'error', 'wrong-target'].includes(state.redirect)
      || !['Free', 'Lite'].includes(state.plan)
      || ![null, 'copy', 'existing'].includes(state.importOrigin)) return null;
    for (const key of ['dialogOpen', 'premium', 'adsChosen', 'checkedShow', 'detectedDynamic', 'feedBlock',
      'feedBlockUpdated', 'failed', 'hasInterrupted', 'hostConfirmed', 'sourceUnchanged', 'redirectPaused', 'manualAdBreaks', 'adBreaksSkipped']) {
      if (typeof state[key] !== 'boolean') return null;
    }
    for (const key of ['sessionGeneration', 'requestId', 'imported', 'excluded', 'importGeneration', 'redirectChecks', 'redirectCheckId']) {
      if (!integer(state[key])) return null;
    }
    if (!number(state.clockMinutes)) return null;
    if (!['none', 'pending', 'ready'].includes(state.adBreaksStatus)) return null;
    if (state.adBreaksUpload !== null && !validAdBreaksUpload(state.adBreaksUpload)) return null;
    if (state.adBreaksUpload) state.adBreaksUpload = {name:state.adBreaksUpload.name, rows:state.adBreaksUpload.rows};
    if (state.manualAdBreaks && !derived(state).hasDynamicAds) return null;
    if (!state.manualAdBreaks && (state.adBreaksUpload !== null || state.adBreaksSkipped)) return null;
    if (state.phase === 'ad-breaks' && !state.manualAdBreaks) return null;
    for (const key of ['adBreaksReadyAt', 'adBreaksReadyClockMinutes']) {
      if (state[key] !== null && !number(state[key])) return null;
    }
    if (state.adBreaksStatus === 'none' && (state.adBreaksReadyAt !== null || state.adBreaksReadyClockMinutes !== null)) return null;
    if (state.adBreaksStatus !== 'none' && !derived(state).importDone) return null;
    if (state.adBreaksStatus === 'pending' && (!derived(state).autoAdBreaks || state.adBreaksReadyClockMinutes === null)) return null;
    if (['import','show'].includes(state.phase) && state.manualAdBreaks && !state.adBreaksSkipped && !validAdBreaksUpload(state.adBreaksUpload)) return null;
    if (state.redirectDemoDeadline !== null && (!number(state.redirectDemoDeadline) || state.redirect !== 'checking' || state.redirectPaused)) return null;
    for (const key of ['redirectStartedAt', 'lastRedirectCheckAt']) {
      if (state[key] !== null && (!number(state[key]) || state[key] > state.clockMinutes)) return null;
    }
    for (const key of ['resolvedErrors', 'issues', 'connectedApps']) {
      if (!Array.isArray(state[key]) || !state[key].every(item => typeof item === 'string')) return null;
    }
    if (!Array.isArray(state.notifications) || !state.notifications.every(item => record(item)
      && ['id', 'type', 'subject', 'body'].every(key => typeof item[key] === 'string') && number(item.atMinute))) return null;
    if (!Array.isArray(state.notificationReadIds)
      || !state.notificationReadIds.every(id => typeof id === 'string' && state.notifications.some(item => item.id === id))
      || new Set(state.notificationReadIds).size !== state.notificationReadIds.length) return null;
    if (state.error !== null) {
      if (!record(state.error) || !Object.hasOwn(ERRORS, state.error.code)) return null;
      state.error = errorFor(state.error.code);
    }
    if (state.batchId !== null && (typeof state.batchId !== 'string' || !state.batchId)) return null;
    const expectedFeed = state.selected ? `https://example.com/beehiiv/${state.selected.id}.xml` : null;
    if (saved.targetFeed !== undefined && state.targetFeed !== expectedFeed) return null;
    state.targetFeed = expectedFeed;
    const ids = state.selected ? episodeIds(state) : [];
    if (state.imported > ids.length) return null;
    if (saved.importedIds === undefined) state.importedIds = ids.slice(0, state.imported);
    if (!Array.isArray(state.importedIds) || state.importedIds.length !== state.imported
      || state.importedIds.some((id, index) => id !== ids[index])) return null;
    state.excluded = state.selected?.unsupported || 0;
    if (state.batchId && saved.importOrigin === undefined) state.importOrigin = state.batchId.endsWith(':existing-record') ? 'existing' : 'copy';
    if (state.imported > 0 && !state.batchId) return null;
    if (['questions', 'ad-breaks', 'review'].includes(state.phase) && !state.checkedShow) return null;
    if (state.searchStatus === 'resolving' && (state.phase !== 'find' || !state.selected)) return null;
    if (state.searchStatus === 'loading' && state.phase !== 'find') return null;
    if (['import', 'show'].includes(state.phase) && (!state.batchId || !state.selected || !ids.length)) return null;
    if (state.phase === 'import' && (state.imported === ids.length || !state.checkedShow)) return null;
    if (state.phase === 'show' && (state.imported !== ids.length || state.failed)) return null;
    if (state.redirect !== 'idle' && !derived(state).importDone) return null;
    if (derived(state).importDone) {
      state.redirectStartedAt ??= state.clockMinutes;
      state.lastRedirectCheckAt ??= state.redirectStartedAt;
    }
    return state;
  } catch { return null; }
}

function resolveSelection(state) {
  const blocker = ELIGIBILITY.find(code => unresolved(state, code) && !(code === 'capacity' && state.plan === 'Lite'));
  if (blocker) {
    state.error = errorFor(blocker); state.searchStatus = 'error'; state.checkedShow = false;
  } else {
    state.error = null; state.searchStatus = 'results'; state.checkedShow = true;
    state.phase = 'questions';
    if (!state.adsChosen) state.ads = state.detectedDynamic ? 'dynamic' : null;
  }
}

function completeImport(state, at) {
  state.phase = 'show';
  state.failed = false;
  state.error = null;
  state.redirect = 'idle';
  state.redirectStartedAt = state.clockMinutes;
  state.lastRedirectCheckAt = state.clockMinutes;
  state.feedBlockUpdated = state.feedBlock;
  if (derived(state).autoAdBreaks) {
    state.adBreaksStatus = 'pending';
    state.adBreaksReadyAt = Number.isFinite(at) && at >= 0 ? at + 86400000 : null;
    state.adBreaksReadyClockMinutes = state.clockMinutes + 1440;
  } else if (derived(state).hasDynamicAds && validAdBreaksUpload(state.adBreaksUpload)) {
    state.adBreaksStatus = 'ready';
  }
  notification(state, 'import-complete', 'Your episodes are on beehiiv', `${state.imported} episodes were imported in this simulation. Your show is still live on ${state.selected.host}. Next: set up the redirect.`);
  state.dialogOpen = false;
}

/**
 * Optional stale-response tokens: SEARCH_DONE/RESOLVE requestId; REDIRECT_RESULT checkId;
 * TICK batchId. Request IDs and batch generation are not reused after RESET.
 * Result events without tokens resolve the currently pending local operation.
 */
export function transition(previous, input) {
  const event = typeof input === 'string' ? {type: input} : input;
  if (!event || typeof event.type !== 'string') return previous;
  if(event.type==='DELETE_PODCAST') {
    if(!previous.selected || !previous.batchId || !['show','import'].includes(previous.phase)) return previous;
    const fresh=transition(previous,{type:'RESET',scenario:'happy'});
    fresh.plan=previous.plan;
    return fresh;
  }
  if (event.type === 'RESET') {
    const reset = createState(event.scenario || previous.scenario);
    reset.requestId = previous.requestId + 1;
    reset.redirectCheckId = previous.redirectCheckId + 1;
    reset.sessionGeneration = (previous.sessionGeneration || 0) + 1;
    if (reset.batchId) {
      const oldBatch = reset.batchId;
      reset.batchId = `${reset.selected.id}:session-${reset.sessionGeneration}:import-1`;
      reset.notifications.forEach(item => { item.id = item.id.replace(oldBatch, reset.batchId); });
    }
    return reset;
  }
  const state = clone(previous);
  switch (event.type) {
    case 'READ_NOTIFICATIONS':
      state.notificationReadIds = [...new Set(state.notifications.map(item => item.id))];
      break;
    case 'QUERY':
      if (state.phase !== 'find') break;
      if (String(event.value ?? '') === state.query) break;
      state.query = String(event.value ?? ''); state.requestId++;
      state.searchStatus = 'idle'; state.results = []; state.error = null;
      state.selected = null; state.targetFeed = null; state.checkedShow = false;
      state.excluded = 0; clearManualAdBreaks(state);
      state.resolvedErrors = state.resolvedErrors.filter(code => ![...ELIGIBILITY, 'all-unsupported'].includes(code));
      // BACK preserves answers; changing the query invalidates a prior source selection.
      break;
    case 'SEARCH':
      if (state.phase !== 'find' || state.searchStatus === 'loading' || state.searchStatus === 'resolving') break;
      if (!canSearch(state.query) || (event.requestId !== undefined && event.requestId !== state.requestId)) break;
      state.requestId++; state.searchStatus = 'loading'; state.results = []; state.error = null;
      break;
    case 'SEARCH_DONE': {
      if (state.searchStatus !== 'loading' || (event.requestId !== undefined && event.requestId !== state.requestId)) break;
      const query = state.query.trim().toLowerCase();
      if (/^(?:https?:\/\/)?(?:www\.)?(?:youtube\.com|youtu\.be)(?:\/|$)/i.test(query) || unresolved(state, 'youtube')) {
        state.error = errorFor('youtube'); state.searchStatus = 'error'; break;
      }
      const available = state.scenario === 'audio' ? [SHOWS[1]] : SHOWS;
      const fixtures = /^https?:\/\//i.test(query) ? [available[0]] : available.filter(show => show.title.toLowerCase().includes(query));
      if (unresolved(state, 'no-results') || !fixtures.length) {
        state.error = errorFor('no-results'); state.searchStatus = 'error'; break;
      }
      state.results = fixtures.map(show => scenarioShow(state.scenario, show, state.resolvedErrors));
      state.searchStatus = 'results'; break;
    }
    case 'SELECT': {
      if (state.phase !== 'find' || !['results', 'error'].includes(state.searchStatus)) break;
      const show = state.results.find(item => item.id === event.id);
      if (!show) break;
      const changed = state.selected?.id !== show.id;
      state.selected = clone(show); state.excluded = show.unsupported || 0;
      state.targetFeed = `https://example.com/beehiiv/${show.id}.xml`;
      state.requestId++; state.searchStatus = 'resolving'; state.error = null; state.checkedShow = false;
      if (changed) {
        clearManualAdBreaks(state);
        state.resolvedErrors = state.resolvedErrors.filter(code => ![...ELIGIBILITY, 'all-unsupported'].includes(code));
        state.selected = scenarioShow(state.scenario, SHOWS.find(item => item.id === show.id), state.resolvedErrors);
        state.excluded = state.selected.unsupported || 0;
        state.premium = state.scenario === 'premium'; state.adsChosen = state.scenario === 'baked';
        state.ads = state.scenario === 'baked' ? 'baked' : null;
        state.detectedDynamic = show.id === SHOWS[0].id && !['undetected', 'audio', 'baked', 'premium'].includes(state.scenario);
      }
      break;
    }
    case 'RESOLVE':
      if (state.phase === 'find' && state.selected && state.searchStatus === 'resolving' && (event.requestId === undefined || event.requestId === state.requestId)) resolveSelection(state);
      break;
    case 'CHOOSE_PREMIUM':
      if (state.phase === 'questions') { state.premium = Boolean(event.value); state.error = null; }
      break;
    case 'CHOOSE_ADS':
      if (state.phase === 'questions' && [null, 'baked', 'dynamic', 'both', 'none'].includes(event.value)) {
        state.ads = event.value; state.adsChosen = true; state.error = null;
        if (!derived(state).hasDynamicAds) clearManualAdBreaks(state);
      }
      break;
    case 'CHOOSE_MANUAL_AD_BREAKS':
      if (state.phase === 'questions' && derived(state).hasDynamicAds && typeof event.value === 'boolean') {
        if (event.value) state.manualAdBreaks = true;
        else clearManualAdBreaks(state);
      }
      break;
    case 'UPLOAD_AD_BREAKS':
      if (state.phase === 'ad-breaks' && state.manualAdBreaks && derived(state).hasDynamicAds && validAdBreaksUpload(event.upload)) {
        state.adBreaksUpload = {name:event.upload.name.trim(), rows:event.upload.rows};
        state.adBreaksSkipped = false;
      }
      break;
    case 'CLEAR_AD_BREAKS_UPLOAD':
      if (state.phase === 'ad-breaks') { state.adBreaksUpload = null; state.adBreaksSkipped = false; }
      break;
    case 'SKIP_AD_BREAKS':
      if (state.phase === 'ad-breaks' && state.manualAdBreaks && derived(state).hasDynamicAds) {
        state.adBreaksSkipped = true; state.phase = 'review';
        state.error = derived(state).importable ? null : errorFor('all-unsupported');
      }
      break;
    case 'NEXT':
      if (state.phase === 'questions' && state.checkedShow) {
        if (!state.ads) state.error = errorFor('ads-required');
        else { state.phase = state.manualAdBreaks && derived(state).hasDynamicAds ? 'ad-breaks' : 'review'; state.error = null; if (!derived(state).importable) state.error = errorFor('all-unsupported'); }
      } else if (state.phase === 'ad-breaks' && validAdBreaksUpload(state.adBreaksUpload)) {
        state.adBreaksSkipped = false; state.phase = 'review';
        state.error = derived(state).importable ? null : errorFor('all-unsupported');
      }
      break;
    case 'BACK':
      if (state.phase === 'review') { state.phase = state.manualAdBreaks && derived(state).hasDynamicAds ? 'ad-breaks' : 'questions'; state.error = null; }
      else if (state.phase === 'ad-breaks') { state.phase = 'questions'; state.error = null; }
      else if (state.phase === 'questions') { state.phase = 'find'; state.searchStatus = 'results'; state.error = null; }
      break;
    case 'IMPORT': {
      if (state.phase !== 'review' || !state.checkedShow || state.batchId) break;
      if (!state.ads) { state.error = errorFor('ads-required'); break; }
      if (state.manualAdBreaks && derived(state).hasDynamicAds && !state.adBreaksSkipped && !validAdBreaksUpload(state.adBreaksUpload)) break;
      if (!derived(state).importable) { state.error = errorFor('all-unsupported'); break; }
      if (ELIGIBILITY.some(code => unresolved(state, code) && !(code === 'capacity' && state.plan === 'Lite'))) break;
      state.phase = 'import'; state.error = null; state.failed = false;
      state.importOrigin = 'copy';
      state.importGeneration++; state.batchId = `${state.selected.id}:session-${state.sessionGeneration || 0}:import-${state.importGeneration}`;
      break;
    }
    case 'OPEN_EXISTING': {
      if (state.error?.code !== 'duplicate' || !state.selected) break;
      // Navigate to a fictional existing record. This does not create an import batch
      // or claim the record's redirect is complete. Identity comes from the selection.
      state.phase = 'show'; state.dialogOpen = false; state.searchStatus = 'results';
      state.error = null; state.checkedShow = true; state.failed = false;
      state.requestId++; state.redirectCheckId++;
      state.batchId = `${state.selected.id}:existing-record`;
      state.importOrigin = 'existing';
      state.importedIds = episodeIds(state); state.imported = state.importedIds.length;
      state.excluded = state.selected.unsupported || 0;
      state.redirect = 'waiting'; state.hostConfirmed = false;
      state.redirectStartedAt = state.clockMinutes; state.lastRedirectCheckAt = state.clockMinutes;
      state.targetFeed = `https://example.com/beehiiv/${state.selected.id}.xml`;
      break;
    }
    case 'TICK': {
      if (state.phase !== 'import' || state.failed || !state.batchId || (event.batchId !== undefined && event.batchId !== state.batchId)) break;
      const ids = episodeIds(state);
      const count = Number.isFinite(event.count) ? Math.max(0, Math.floor(event.count)) : 52;
      let nextCount = Math.min(ids.length, state.imported + count);
      const failureAt = Math.min(214, Math.max(1, ids.length - 1));
      if (state.scenario === 'interrupted' && !state.hasInterrupted && nextCount >= failureAt) {
        nextCount = failureAt; state.failed = true; state.hasInterrupted = true;
        state.error = errorFor('interrupted');
      }
      state.importedIds = ids.slice(0, nextCount); state.imported = state.importedIds.length;
      if (state.failed) notification(state, 'import-interrupted', 'Your import stopped partway', `${state.imported} of ${ids.length} episodes were imported in this simulation. Nothing changed on ${state.selected.host}. Retry the remaining ${ids.length - state.imported}.`);
      else if (state.imported === ids.length) completeImport(state, event.at);
      break;
    }
    case 'RETRY_IMPORT':
      if (state.phase === 'import' && state.failed) { state.failed = false; state.error = null; addResolution(state, 'interrupted'); }
      break;
    case 'CHECK_REDIRECT':
      if (!derived(state).importDone || state.redirect === 'found' || state.redirect === 'checking') break;
      state.redirect = 'checking'; state.redirectPaused = false; state.error = null; state.redirectChecks++; state.redirectCheckId++;
      state.redirectDemoDeadline = Number.isFinite(event.demoStartedAt) && event.demoStartedAt >= 0 ? event.demoStartedAt + 10000 : null;
      state.lastRedirectCheckAt = state.clockMinutes;
      break;
    case 'CANCEL_REDIRECT':
      if (state.redirect !== 'checking') break;
      state.redirect = 'idle'; state.redirectPaused = true; state.redirectDemoDeadline = null; state.error = null;
      // Invalidate the in-flight detector response. The next explicit check gets
      // another token; elapsed time alone must not silently resume a canceled check.
      state.redirectCheckId++;
      break;
    case 'REDIRECT_RESULT': {
      if (state.redirect !== 'checking' || (event.checkId !== undefined && event.checkId !== state.redirectCheckId)) break;
      if (state.redirectDemoDeadline !== null && (!Number.isFinite(event.at) || event.at < state.redirectDemoDeadline)) break;
      state.redirectDemoDeadline = null;
      let status = event.status;
      if (!['waiting', 'found', 'error', 'wrong-target'].includes(status)) {
        status = state.scenario === 'redirect-error' && !state.resolvedErrors.includes('redirect-error') ? 'error'
          : state.scenario === 'wrong-target' && !state.resolvedErrors.includes('wrong-target') ? 'wrong-target'
          : state.hostConfirmed ? 'found' : 'waiting';
      }
      // A found result is a simulated detector assertion. If a destination is supplied,
      // it must match the expected feed; an arbitrary redirect is insufficient.
      if (status === 'found' && event.target !== undefined && event.target !== state.targetFeed) status = 'wrong-target';
      state.redirect = status === 'waiting' && state.clockMinutes - state.redirectStartedAt >= 1440 ? 'overdue' : status;
      state.error = status === 'error' ? errorFor('redirect-error') : status === 'wrong-target' ? errorFor('wrong-target') : null;
      if (status === 'found') notification(state, 'redirect-found', 'Redirect found', 'The simulated redirect points to the correct beehiiv feed. Publishing is unlocked.');
      break;
    }
    case 'HOST_CONFIRMED':
      state.hostConfirmed = event.value === undefined ? true : Boolean(event.value);
      if (state.hostConfirmed) addResolution(state, 'wrong-target');
      break;
    case 'ADVANCE_TIME': {
      const minutes = Number(event.minutes);
      if (!Number.isFinite(minutes) || minutes < 0) break;
      state.clockMinutes += minutes;
      if (state.adBreaksStatus === 'pending' && derived(state).importDone
        && ((Number.isFinite(event.at) && state.adBreaksReadyAt !== null && event.at >= state.adBreaksReadyAt)
          || (state.adBreaksReadyClockMinutes !== null && state.clockMinutes >= state.adBreaksReadyClockMinutes))) {
        state.adBreaksStatus = 'ready';
        notification(state, 'ad-breaks-ready', 'Your ad breaks are ready', 'Ad-break detection has finished in this simulation. This is a placeholder notification; no email was sent.');
      }
      if (!derived(state).importDone || state.redirect === 'found' || state.redirectPaused) break;
      if (state.clockMinutes - state.redirectStartedAt >= 1440) {
        notification(state, 'redirect-overdue', "We haven't seen your redirect yet", 'Check the target feed at your old host. Your show remains there until the redirect is confirmed.');
        if (!['error', 'wrong-target', 'checking'].includes(state.redirect)) state.redirect = 'overdue';
      }
      if (state.clockMinutes - (state.lastRedirectCheckAt ?? state.redirectStartedAt) >= 1 && state.redirect !== 'checking') {
        state.redirect = 'checking'; state.error = null; state.redirectChecks++; state.redirectCheckId++;
        state.lastRedirectCheckAt = state.clockMinutes;
      }
      break;
    }
    case 'CLOSE': state.dialogOpen = false; break;
    case 'RESUME': state.dialogOpen = state.phase !== 'show'; break;
    case 'UPGRADE':
      if (state.error?.code === 'capacity') { state.plan = 'Lite'; addResolution(state, 'capacity'); resolveSelection(state); }
      break;
    case 'IMPORT_ANYWAY':
      if (state.error?.code === 'unknown-host') { addResolution(state, 'unknown-host'); resolveSelection(state); }
      break;
    case 'RECOVER_FEED': {
      const code = state.error?.code || (state.redirect === 'error' ? 'redirect-error' : state.redirect === 'wrong-target' ? 'wrong-target' : null);
      if (code === 'duplicate' || code === 'capacity' || code === 'unknown-host') break;
      if (code) addResolution(state, code);
      state.error = null;
      if (state.phase === 'show') { state.redirect = 'waiting'; break; }
      if (code === 'all-unsupported' && state.selected) {
        state.selected.unsupported = 0; state.excluded = 0;
        state.results = state.results.map(show => show.id === state.selected.id ? clone(state.selected) : show);
        break;
      }
      if (state.selected && state.phase === 'find') {
        if (code === 'empty') state.selected.episodes = SHOWS.find(show => show.id === state.selected.id)?.episodes || 312;
        state.results = state.results.map(show => show.id === state.selected.id ? clone(state.selected) : show);
        resolveSelection(state);
      } else { state.searchStatus = 'idle'; state.results = []; }
      break;
    }
    default: return previous;
  }
  return state;
}

// The presentation-only manual check is time-based; normal scenario polling keeps
// its explicit waiting/error fixtures. The browser supplies the clock.
export function redirectOperation(state, now) {
  if (state.redirect !== 'checking') return null;
  const demo = state.redirectDemoDeadline !== null;
  return {delay: demo ? Math.max(0, state.redirectDemoDeadline - now) : 1000,
    event: {type:'REDIRECT_RESULT', checkId:state.redirectCheckId,
      ...(demo ? {status:'found',target:state.targetFeed} : {})}};
}
