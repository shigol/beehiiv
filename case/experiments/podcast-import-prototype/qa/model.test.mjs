import test from 'node:test';
import assert from 'node:assert/strict';
import { SCENARIOS, SHOWS, createState, transition, derived, restoreState, canSearch, redirectOperation } from '../dist/model.js';

const apply = (state, ...events) => events.reduce((next, event) => transition(next, event), state);
function find(scenario = 'happy') {
  let state = apply(createState(scenario), {type: 'QUERY', value: 'The Weekly Build'}, 'SEARCH', 'SEARCH_DONE');
  if (state.results.length) state = apply(state, {type: 'SELECT', id: state.results[0].id}, 'RESOLVE');
  return state;
}
function importing(scenario = 'happy') {
  let state = find(scenario);
  if (!state.ads) state = transition(state, {type: 'CHOOSE_ADS', value: 'none'});
  return apply(state, 'NEXT', 'IMPORT');
}
function finish(state) {
  for (let attempt = 0; attempt < 20 && state.phase === 'import' && !state.failed; attempt++) state = transition(state, 'TICK');
  return state;
}

test('all requested scenarios have unique identifiers and JSON-safe initial state', () => {
  assert.equal(SCENARIOS.length, 25);
  assert.equal(new Set(SCENARIOS.map(item => item.id)).size, 25);
  for (const scenario of SCENARIOS) assert.deepEqual(JSON.parse(JSON.stringify(createState(scenario.id))), createState(scenario.id));
});

test('happy flow imports only after explicit IMPORT, once per unique episode', () => {
  let state = find();
  assert.equal(state.phase, 'questions'); assert.equal(state.ads, 'dynamic'); assert.equal(state.imported, 0);
  state = transition(state, 'NEXT'); assert.equal(state.phase, 'review'); assert.equal(state.imported, 0);
  state = transition(state, 'IMPORT'); const batch = state.batchId;
  state = transition(state, 'IMPORT'); assert.equal(state.batchId, batch);
  state = finish(state); assert.equal(state.phase, 'show'); assert.equal(state.imported, 312);
  assert.equal(new Set(state.importedIds).size, 312); assert.equal(derived(state).canPublish, false);
  assert.equal(derived(state).checklistDone, 1); assert.equal(state.sourceUnchanged, true);
});

test('Back preserves show and questions, premium retains the advertising answer', () => {
  let state = apply(find('undetected'), 'NEXT'); assert.equal(state.error.code, 'ads-required');
  state = apply(state, {type: 'CHOOSE_ADS', value: 'baked'}, {type: 'CHOOSE_PREMIUM', value: true}, 'NEXT', 'BACK');
  assert.equal(state.ads, 'baked'); assert.equal(state.premium, true);
  state = apply(state, 'BACK'); assert.equal(state.selected.id, SHOWS[0].id);
  state = apply(state, {type: 'SELECT', id: SHOWS[0].id}, 'RESOLVE'); assert.equal(state.ads, 'baked');
});

test('premium still requires advertising confirmation and accepts mixed ads', () => {
  let state = apply(find('premium'), 'NEXT'); assert.equal(state.error.code, 'ads-required');
  state = apply(state, {type: 'CHOOSE_ADS', value: 'both'}, 'NEXT', 'IMPORT');
  assert.equal(state.phase, 'import'); assert.equal(state.ads, 'both');
});

test('a different selected feed resets earlier preflight acknowledgements', () => {
  let state = apply(find('unknown-host'), 'IMPORT_ANYWAY', 'BACK');
  assert.equal(state.resolvedErrors.includes('unknown-host'), true);
  state = apply(state, {type: 'SELECT', id: SHOWS[1].id}, 'RESOLVE');
  assert.equal(state.error.code, 'unknown-host'); assert.equal(state.resolvedErrors.includes('unknown-host'), false);
});

test('only the first eligibility error applies and recovery respects priority', () => {
  let state = createState('happy'); state.issues = ['blocked', 'unknown-host', 'capacity', 'duplicate'];
  state = apply(state, {type: 'QUERY', value: 'weekly'}, 'SEARCH', 'SEARCH_DONE', {type: 'SELECT', id: SHOWS[0].id}, 'RESOLVE');
  assert.equal(state.error.code, 'duplicate'); assert.equal(transition(state, 'UPGRADE').plan, 'Free');
  assert.equal(transition(state, 'RECOVER_FEED').error.code, 'duplicate');
  state.resolvedErrors.push('duplicate'); state.searchStatus = 'resolving'; state = transition(state, 'RESOLVE');
  assert.equal(state.error.code, 'capacity'); state = transition(state, 'UPGRADE'); assert.equal(state.error.code, 'unknown-host');
  state = transition(state, 'IMPORT_ANYWAY'); assert.equal(state.error.code, 'blocked');
  state = transition(state, 'RECOVER_FEED'); assert.equal(state.phase, 'questions'); assert.equal(state.error, null);
});

test('plan upgrade and unknown-host acknowledgement do not start an import', () => {
  let state = transition(find('capacity'), 'UPGRADE'); assert.equal(state.plan, 'Lite'); assert.equal(state.phase, 'questions'); assert.equal(state.batchId, null);
  state = transition(find('unknown-host'), 'IMPORT_ANYWAY'); assert.equal(state.phase, 'questions'); assert.equal(state.imported, 0);
});

test('search errors, feed blockers, and stale results are bounded', () => {
  for (const scenario of ['youtube', 'no-results']) {
    const state = find(scenario); assert.equal(state.error.code, scenario); assert.equal(state.selected, null);
  }
  for (const scenario of ['missing', 'unavailable', 'blocked', 'private', 'locked', 'empty']) {
    let state = find(scenario); assert.equal(state.error.code, scenario); assert.equal(state.checkedShow, false);
    state = transition(state, 'RECOVER_FEED'); assert.equal(state.phase, 'questions'); assert.ok(state.selected.episodes > 0);
  }
  let state = apply(createState(), {type: 'QUERY', value: 'weekly'}, 'SEARCH'); const requestId = state.requestId;
  state = transition(state, {type: 'QUERY', value: 'another'});
  state = transition(state, {type: 'SEARCH_DONE', requestId}); assert.equal(state.results.length, 0);
});

test('unsupported files are excluded before import rather than failed imports', () => {
  let state = importing('unsupported'); assert.equal(derived(state).importable, 309); assert.equal(derived(state).excluded, 3);
  state = finish(state); assert.equal(state.imported, 309); assert.equal(state.failed, false); assert.equal(derived(state).remaining, 0);
  state = importing('all-unsupported'); assert.equal(state.phase, 'review'); assert.equal(state.error.code, 'all-unsupported'); assert.equal(state.batchId, null);
  state = transition(state, 'RECOVER_FEED'); state = transition(state, 'IMPORT'); assert.equal(state.phase, 'import');
});

test('interrupted import retries exactly the remainder and keeps the same batch', () => {
  let state = finish(importing('interrupted')); const batch = state.batchId;
  assert.equal(state.imported, 214); assert.equal(derived(state).remaining, 98); assert.equal(state.failed, true);
  const ids = [...state.importedIds]; state = transition(state, 'RETRY_IMPORT'); state = finish(state);
  assert.equal(state.batchId, batch); assert.equal(state.imported, 312); assert.deepEqual(state.importedIds.slice(0, 214), ids);
  assert.equal(new Set(state.importedIds).size, 312); assert.equal(state.notifications.filter(item => item.type === 'import-interrupted').length, 1);
});

test('background completion survives close and serialization and logs one completion notification', () => {
  let state = apply(importing(), 'TICK', 'CLOSE'); state = JSON.parse(JSON.stringify(state)); state = finish(state);
  assert.equal(state.phase, 'show'); assert.equal(state.dialogOpen, false);
  assert.equal(state.notifications.filter(item => item.type === 'import-complete').length, 1);
  state = apply(state, 'TICK', 'RESUME'); assert.equal(state.notifications.length, 1);
});

test('feed block is updated only when copying completes', () => {
  let state = importing('feed-block'); assert.equal(state.feedBlockUpdated, false);
  state = finish(state); assert.equal(state.feedBlockUpdated, true);
});

test('redirect does not unlock merely because the user confirms their host action', () => {
  let state = createState('redirect-waiting'); state = transition(state, 'HOST_CONFIRMED'); assert.equal(derived(state).canPublish, false);
  state = apply(state, 'CHECK_REDIRECT', 'REDIRECT_RESULT'); assert.equal(derived(state).canPublish, true);
  assert.equal(derived(state).checklistDone, 2); assert.equal(state.notifications.filter(item => item.type === 'redirect-found').length, 1);
  state = apply(state, 'CHECK_REDIRECT', 'REDIRECT_RESULT'); assert.equal(state.notifications.length, 1);
});

test('redirect wait has a 24-hour boundary and reminder is idempotent', () => {
  let state = createState('redirect-waiting');
  state = apply(state, {type: 'ADVANCE_TIME', minutes: 1439}, 'REDIRECT_RESULT');
  assert.equal(state.redirect, 'waiting'); assert.equal(state.notifications.length, 0);
  state = transition(state, {type: 'ADVANCE_TIME', minutes: 1});
  state = transition(state, 'REDIRECT_RESULT'); assert.equal(state.redirect, 'overdue');
  state = transition(state, {type: 'ADVANCE_TIME', minutes: 1440}); assert.equal(state.notifications.length, 1);
});

test('unavailable and wrong-target redirect checks remain locked until valid detection', () => {
  let state = apply(createState('redirect-error'), 'CHECK_REDIRECT', 'REDIRECT_RESULT'); assert.equal(state.redirect, 'error'); assert.equal(derived(state).canPublish, false);
  state = apply(state, 'RECOVER_FEED', 'HOST_CONFIRMED', 'CHECK_REDIRECT', 'REDIRECT_RESULT'); assert.equal(derived(state).canPublish, true);
  state = apply(createState('wrong-target'), 'CHECK_REDIRECT', 'REDIRECT_RESULT'); assert.equal(state.redirect, 'wrong-target');
  state = apply(state, 'HOST_CONFIRMED', 'CHECK_REDIRECT', 'REDIRECT_RESULT'); assert.equal(derived(state).canPublish, true);
});

test('transition is pure and reset clears previous import, redirect, answers and notifications', () => {
  const original = createState(); const snapshot = cloneForTest(original);
  transition(original, {type: 'QUERY', value: 'weekly'}); assert.deepEqual(original, snapshot);
  const reset = transition(createState('complete'), {type: 'RESET', scenario: 'happy'});
  const {requestId, redirectCheckId, sessionGeneration, ...rest} = reset;
  const {requestId: initialRequest, redirectCheckId: initialCheck, sessionGeneration: initialSession, ...initial} = createState();
  assert.deepEqual(rest, initial); assert.equal(reset.batchId, null); assert.equal(reset.redirect, 'idle');
});
const cloneForTest = value => JSON.parse(JSON.stringify(value));

test('clearing all advertising choices removes a prior detection and blocks continuation', () => {
  let state = find(); assert.equal(state.ads, 'dynamic');
  state = transition(state, {type: 'CHOOSE_ADS', value: null}); assert.equal(state.ads, null);
  state = transition(state, 'NEXT'); assert.equal(state.phase, 'questions'); assert.equal(state.error.code, 'ads-required');
  state = apply(state, 'BACK', {type: 'SELECT', id: SHOWS[0].id}, 'RESOLVE'); assert.equal(state.ads, null);
});

test('editing the query clears selection and invalidates preflight acknowledgement', () => {
  let state = apply(find('unknown-host'), 'IMPORT_ANYWAY', 'BACK');
  state = transition(state, {type: 'QUERY', value: 'https://example.com/a-different-feed.xml'});
  assert.equal(state.selected, null); assert.equal(state.checkedShow, false); assert.equal(state.resolvedErrors.includes('unknown-host'), false);
});

test('reset does not recycle request tokens or batch identifiers', () => {
  let state = apply(createState(), {type: 'QUERY', value: 'weekly'}, 'SEARCH'); const staleRequest = state.requestId;
  state = apply(state, 'RESET', {type: 'QUERY', value: 'weekly'}, 'SEARCH');
  assert.notEqual(state.requestId, staleRequest);
  state = transition(state, {type: 'SEARCH_DONE', requestId: staleRequest}); assert.equal(state.searchStatus, 'loading');
  let original = importing(); const oldBatch = original.batchId;
  let next = apply(original, 'RESET', {type: 'QUERY', value: 'weekly'}, 'SEARCH', 'SEARCH_DONE', {type: 'SELECT', id: SHOWS[0].id}, 'RESOLVE', 'NEXT', 'IMPORT');
  assert.notEqual(next.batchId, oldBatch);
  next = transition(next, {type: 'TICK', batchId: oldBatch, count: 312}); assert.equal(next.imported, 0);
});

test('a reported redirect to the wrong target cannot unlock publication', () => {
  let state = apply(createState('redirect-waiting'), 'CHECK_REDIRECT');
  state = transition(state, {type: 'REDIRECT_RESULT', status: 'found', target: 'https://example.com/not-the-new-show.xml'});
  assert.equal(state.redirect, 'wrong-target'); assert.equal(derived(state).canPublish, false);
  state = transition(state, 'CHECK_REDIRECT');
  state = transition(state, {type: 'REDIRECT_RESULT', status: 'found', target: state.targetFeed});
  assert.equal(derived(state).canPublish, true);
});

test('automatic redirect polling continues after 24 hours and accumulates partial minutes', () => {
  let state = createState('redirect-overdue'); const checks = state.redirectChecks;
  state = transition(state, {type: 'ADVANCE_TIME', minutes: 1}); assert.equal(state.redirect, 'checking');
  assert.equal(state.redirectChecks, checks + 1); state = transition(state, 'REDIRECT_RESULT'); assert.equal(state.redirect, 'overdue');
  state = createState('redirect-waiting');
  state = transition(state, {type: 'ADVANCE_TIME', minutes: 0.5}); assert.equal(state.redirect, 'waiting');
  state = transition(state, {type: 'ADVANCE_TIME', minutes: 0.5}); assert.equal(state.redirect, 'checking');
});

test('recovering unsupported formats persists when revisiting the same selected show', () => {
  let state = importing('all-unsupported');
  state = apply(state, 'RECOVER_FEED', 'BACK', 'BACK', {type: 'SELECT', id: SHOWS[0].id}, 'RESOLVE', 'NEXT');
  assert.equal(derived(state).importable, 312); assert.equal(state.error, null);
  state = transition(state, 'IMPORT'); assert.equal(state.phase, 'import');
});

test('opening an existing show preserves the chosen record and does not simulate a new import or confirmed redirect', () => {
  let state = apply(createState('duplicate'), {type: 'QUERY', value: 'weekly'}, 'SEARCH', 'SEARCH_DONE', {type: 'SELECT', id: SHOWS[1].id}, 'RESOLVE');
  assert.equal(state.error.code, 'duplicate');
  state = transition(state, 'OPEN_EXISTING');
  assert.equal(state.selected.id, 'weekly-builder'); assert.equal(state.selected.title, 'The Weekly Builder');
  assert.equal(state.imported, 48); assert.equal(state.importGeneration, 0); assert.equal(state.importOrigin, 'existing');
  assert.equal(state.batchId, 'weekly-builder:existing-record'); assert.equal(state.phase, 'show');
  assert.equal(state.redirect, 'waiting'); assert.equal(derived(state).canPublish, false); assert.equal(state.notifications.length, 0);
  const unchanged = apply(state, 'IMPORT', 'TICK'); assert.equal(unchanged.imported, 48); assert.equal(unchanged.importGeneration, 0);
});

test('restore rejects malformed and inconsistent saves without throwing', () => {
  for (const raw of [null, undefined, '', '{', [], {}, {version: 2}, {...createState('complete'), selected: null},
    {...createState(), issues: null}, {...createState(), results: [null]}, {...createState(), notifications: [null]},
    {...createState(), requestId: -1}, {...createState('complete'), imported: 313},
    {...createState('complete'), importedIds: ['duplicate', 'duplicate']},
    {...createState('complete'), targetFeed: 'https://example.com/another-show.xml'},
    {...createState(), redirect: 'found'}, {...createState(), phase: 'import'}]) {
    assert.equal(restoreState(raw), null);
  }
});

test('all scenario saves and pending operations restore without changing valid state', () => {
  const states = SCENARIOS.map(item => createState(item.id));
  states.push(apply(createState(), {type: 'QUERY', value: 'weekly'}, 'SEARCH'));
  states.push(apply(createState(), {type: 'QUERY', value: 'weekly'}, 'SEARCH', 'SEARCH_DONE', {type: 'SELECT', id: SHOWS[0].id}));
  states.push(find(), transition(find(), 'NEXT'), transition(importing(), 'TICK'), finish(importing('interrupted')));
  states.push(transition(createState('redirect-waiting'), 'CHECK_REDIRECT'));
  for (const state of states) assert.deepEqual(restoreState(JSON.stringify(state)), state);
});

test('legacy version-1 progress gets additive defaults and resumes only remaining episodes', () => {
  const legacy = transition(importing(), 'TICK'); const batch = legacy.batchId;
  for (const key of ['sessionGeneration', 'importOrigin', 'targetFeed', 'lastRedirectCheckAt', 'importedIds']) delete legacy[key];
  const state = restoreState(legacy);
  assert.ok(state); assert.equal(state.imported, 52); assert.equal(state.batchId, batch);
  assert.equal(state.importOrigin, 'copy'); assert.equal(state.importedIds.length, 52);
  assert.equal(derived(state).remaining, 260);
  const completed = finish(state); assert.equal(completed.imported, 312); assert.equal(completed.batchId, batch);
  assert.equal(derived(completed).canPublish, false);
  const restored = restoreState(completed); restored.selected.title = 'Edited local object';
  assert.notEqual(completed.selected.title, restored.selected.title);
});

test('search requires three trimmed Unicode code points, not UTF-16 units or surrounding spaces', () => {
  for (const query of ['', '  ', 'w', 'we', ' we ', '\twe\n', '😀a', '😀😀']) {
    assert.equal(canSearch(query), false, JSON.stringify(query));
    const state = apply(createState(), {type:'QUERY', value:query}, 'SEARCH', 'SEARCH_DONE');
    assert.equal(state.searchStatus, 'idle'); assert.deepEqual(state.results, []); assert.equal(state.error, null);
  }
  for (const query of ['wee', '  wee\n', '😀ab', '東京語']) {
    assert.equal(canSearch(query), true, JSON.stringify(query));
    const state = apply(createState(), {type:'QUERY', value:query}, 'SEARCH');
    assert.equal(state.searchStatus, 'loading');
  }
});

test('partial title search filters rather than returning every show for any weekly-like query', () => {
  const search = query => apply(createState(), {type:'QUERY',value:query}, 'SEARCH', 'SEARCH_DONE');
  assert.deepEqual(search('wee').results.map(show=>show.id), ['weekly-build','weekly-builder']);
  assert.deepEqual(search('  BUILDER  ').results.map(show=>show.id), ['weekly-builder']);
  assert.deepEqual(search('ilder').results.map(show=>show.id), ['weekly-builder']);
  const noMatch = search('weekly nonexistent');
  assert.equal(noMatch.error.code, 'no-results'); assert.deepEqual(noMatch.results, []);
});

test('a stale debounced SEARCH cannot run the new query, and late responses cannot replace newer results', () => {
  let state = transition(createState(), {type:'QUERY',value:'wee'});
  const staleDebounce = state.requestId;
  state = transition(state, {type:'QUERY',value:'builder'});
  const currentDebounce = state.requestId;
  state = transition(state, {type:'SEARCH',requestId:staleDebounce});
  assert.equal(state.searchStatus, 'idle'); assert.equal(state.requestId, currentDebounce);
  state = transition(state, {type:'SEARCH',requestId:currentDebounce});
  const firstRequest = state.requestId;
  state = apply(state, {type:'QUERY',value:'weekly'}, 'SEARCH');
  const secondRequest = state.requestId;
  state = transition(state, {type:'SEARCH_DONE',requestId:firstRequest});
  assert.equal(state.searchStatus, 'loading'); assert.deepEqual(state.results, []);
  state = transition(state, {type:'SEARCH_DONE',requestId:secondRequest});
  assert.equal(state.results.length, 2);
  state = transition(state, {type:'SEARCH_DONE',requestId:firstRequest});
  assert.equal(state.results.length, 2); assert.equal(state.query, 'weekly');
});

test('clearing or shortening a query cancels in-flight results and selected-show resolution', () => {
  for (const shortened of ['', 'w', 'we', '  we  ']) {
    let state = apply(createState(), {type:'QUERY',value:'weekly'}, 'SEARCH');
    const pending = state.requestId;
    state = apply(state, {type:'QUERY',value:shortened}, {type:'SEARCH_DONE',requestId:pending}, 'SEARCH');
    assert.equal(state.searchStatus, 'idle'); assert.deepEqual(state.results, []); assert.equal(state.selected, null);
  }
  let state = apply(createState(), {type:'QUERY',value:'weekly'}, 'SEARCH', 'SEARCH_DONE', {type:'SELECT',id:'weekly-build'});
  const pending = state.requestId;
  state = apply(state, {type:'QUERY',value:''}, {type:'RESOLVE',requestId:pending});
  assert.equal(state.phase, 'find'); assert.equal(state.selected, null); assert.equal(state.checkedShow, false);
});

test('repeat redirect checks create fresh operations and reject stale successful results', () => {
  let state = transition(createState('redirect-waiting'), 'CHECK_REDIRECT');
  const first = state.redirectCheckId;
  state = transition(state, 'CHECK_REDIRECT');
  assert.equal(state.redirectChecks, 1); assert.equal(state.redirectCheckId, first);
  state = transition(state, {type:'REDIRECT_RESULT',checkId:first,status:'waiting'});
  state = transition(state, 'CHECK_REDIRECT'); const second = state.redirectCheckId;
  assert.ok(second > first); assert.equal(state.redirectChecks, 2);
  state = transition(state, {type:'REDIRECT_RESULT',checkId:first,status:'found',target:state.targetFeed});
  assert.equal(state.redirect, 'checking'); assert.equal(derived(state).canPublish, false);
  state = transition(state, {type:'REDIRECT_RESULT',checkId:second,status:'waiting'});
  assert.equal(state.redirect, 'waiting'); assert.equal(state.notifications.length, 0);
  state = apply(state, 'CHECK_REDIRECT', {type:'RESET',scenario:'redirect-waiting'}, 'CHECK_REDIRECT');
  state = transition(state, {type:'REDIRECT_RESULT',checkId:second,status:'found',target:state.targetFeed});
  assert.equal(state.redirect, 'checking'); assert.equal(derived(state).canPublish, false);
});

test('deleting a completed or interrupted podcast preserves the account plan and invalidates old callbacks', () => {
  for (const initial of [createState('complete'), finish(importing('interrupted'))]) {
    initial.plan = 'Lite';
    const oldBatch = initial.batchId, oldRequest = initial.requestId, oldCheck = initial.redirectCheckId;
    let state = transition(initial, 'DELETE_PODCAST');
    assert.equal(state.plan, 'Lite'); assert.equal(state.scenario, 'happy'); assert.equal(state.phase, 'find');
    assert.equal(state.selected, null); assert.equal(state.imported, 0); assert.equal(state.batchId, null);
    assert.deepEqual(state.importedIds, []); assert.deepEqual(state.notifications, []);
    assert.equal(state.redirect, 'idle'); assert.equal(derived(state).canPublish, false);
    assert.ok(state.requestId > oldRequest); assert.ok(state.redirectCheckId > oldCheck);
    assert.ok(state.sessionGeneration > initial.sessionGeneration);
    const clean = cloneForTest(state);
    state = apply(state, {type:'TICK',batchId:oldBatch,count:312}, {type:'SEARCH_DONE',requestId:oldRequest},
      {type:'RESOLVE',requestId:oldRequest}, {type:'REDIRECT_RESULT',checkId:oldCheck,status:'found'});
    assert.deepEqual(state, clean);
    state = apply(state, {type:'QUERY',value:'weekly'}, 'SEARCH', 'SEARCH_DONE', {type:'SELECT',id:'weekly-build'}, 'RESOLVE', 'NEXT', 'IMPORT');
    assert.equal(state.phase, 'import'); assert.notEqual(state.batchId, oldBatch);
    state = transition(state, {type:'TICK',batchId:oldBatch,count:312}); assert.equal(state.imported, 0);
    state = finish(state); assert.equal(state.imported, 312); assert.equal(state.plan, 'Lite');
  }
});

test('delete does not discard an unimported search selection', () => {
  const state = find(); assert.deepEqual(transition(state, 'DELETE_PODCAST'), state);
});

test('canceling a pending redirect rejects its late success and preserves copied episodes', () => {
  let state = transition(createState('redirect-waiting'), 'CHECK_REDIRECT');
  const pending = state.redirectCheckId;
  const ids = [...state.importedIds];
  state = transition(state, 'CANCEL_REDIRECT');
  assert.equal(state.redirect, 'idle'); assert.equal(state.redirectPaused, true);
  assert.ok(state.redirectCheckId > pending); assert.equal(state.error, null);
  assert.equal(state.imported, 312); assert.deepEqual(state.importedIds, ids);
  state = transition(state, {type:'REDIRECT_RESULT',checkId:pending,status:'found',target:state.targetFeed});
  assert.equal(state.redirect, 'idle'); assert.equal(derived(state).canPublish, false);
  assert.equal(state.notifications.length, 0);
});

test('a canceled redirect stays paused through elapsed time and storage restore without reminders', () => {
  let state = apply(createState('redirect-waiting'), 'CHECK_REDIRECT', 'CANCEL_REDIRECT');
  const checks = state.redirectChecks, token = state.redirectCheckId;
  state = transition(state, {type:'ADVANCE_TIME',minutes:2880});
  state = restoreState(JSON.stringify(state));
  assert.ok(state); assert.equal(state.redirectPaused, true); assert.equal(state.redirect, 'idle');
  state = transition(state, {type:'ADVANCE_TIME',minutes:1440});
  assert.equal(state.clockMinutes, 4320); assert.equal(state.redirectChecks, checks);
  assert.equal(state.redirectCheckId, token); assert.equal(state.notifications.length, 0);
  assert.equal(derived(state).canPublish, false);
});

test('explicit restart after cancellation uses a fresh check and only the correct destination unlocks', () => {
  let state = transition(createState('redirect-waiting'), 'CHECK_REDIRECT');
  const oldCheck = state.redirectCheckId;
  state = apply(state, 'CANCEL_REDIRECT', 'HOST_CONFIRMED', 'CHECK_REDIRECT');
  const restartedCheck = state.redirectCheckId;
  assert.equal(state.redirectPaused, false); assert.ok(restartedCheck > oldCheck);
  state = transition(state, {type:'REDIRECT_RESULT',checkId:oldCheck,status:'found',target:state.targetFeed});
  assert.equal(state.redirect, 'checking'); assert.equal(derived(state).canPublish, false);
  state = transition(state, {type:'REDIRECT_RESULT',checkId:restartedCheck,status:'found',target:'https://example.com/wrong.xml'});
  assert.equal(state.redirect, 'wrong-target'); assert.equal(derived(state).canPublish, false);
  state = transition(state, 'CHECK_REDIRECT');
  state = transition(state, {type:'REDIRECT_RESULT',checkId:state.redirectCheckId,status:'found',target:state.targetFeed});
  assert.equal(derived(state).canPublish, true);
  assert.equal(state.notifications.filter(n=>n.type==='redirect-found').length, 1);
});

test('cancel is bounded to an in-flight check and paused fields validate for legacy storage', () => {
  for (const initial of [createState(), createState('redirect-waiting'), createState('complete')]) {
    assert.deepEqual(transition(initial, 'CANCEL_REDIRECT'), initial);
  }
  const legacy = createState('redirect-waiting'); delete legacy.redirectPaused;
  assert.equal(restoreState(legacy).redirectPaused, false);
  assert.equal(restoreState({...legacy,redirectPaused:'true'}), null);
  const reset = apply(createState('redirect-waiting'), 'CHECK_REDIRECT', 'CANCEL_REDIRECT', 'RESET');
  assert.equal(reset.redirectPaused, false);
});


test('manual redirect check remains locked until the exact ten-second deadline', () => {
  const started = 1_800_000_000_000;
  const pending = transition(createState('redirect-waiting'), {type:'CHECK_REDIRECT',demoStartedAt:started});
  assert.equal(pending.redirectDemoDeadline, started + 10000);
  const operation = redirectOperation(pending, started);
  assert.equal(operation.delay, 10000);
  assert.equal(operation.event.target, pending.targetFeed);
  for (const at of [undefined, started, started + 9999]) {
    const early = transition(pending, {...operation.event, at});
    assert.deepEqual(early, pending);
    assert.equal(derived(early).canPublish, false);
  }
  const done = transition(pending, {...operation.event,at:started + 10000});
  assert.equal(done.redirect, 'found'); assert.equal(done.redirectDemoDeadline, null);
  assert.equal(derived(done).canPublish, true);
  assert.equal(done.notifications.filter(n=>n.type==='redirect-found').length, 1);
  assert.deepEqual(transition(done, {...operation.event,at:started + 10001}), done);
});

test('a reloaded timed check waits only the remainder and an expired one finishes immediately', () => {
  const pending = transition(createState('redirect-waiting'), {type:'CHECK_REDIRECT',demoStartedAt:1000});
  const resumed = restoreState(JSON.stringify(pending));
  assert.deepEqual(resumed, pending);
  assert.equal(redirectOperation(resumed, 6000).delay, 5000);
  assert.equal(redirectOperation(resumed, 10999).delay, 1);
  assert.equal(redirectOperation(resumed, 11000).delay, 0);
  const expired = redirectOperation(resumed, 21000);
  assert.equal(expired.delay, 0);
  assert.equal(transition(resumed, {...expired.event,at:21000}).redirect, 'found');
});

test('canceling at the last millisecond aborts success and restart receives ten fresh seconds', () => {
  const pending = transition(createState('redirect-waiting'), {type:'CHECK_REDIRECT',demoStartedAt:1000});
  const oldResult = {...redirectOperation(pending, 10999).event,at:11000};
  let canceled = transition(pending, 'CANCEL_REDIRECT');
  assert.equal(canceled.redirectDemoDeadline, null);
  assert.equal(redirectOperation(canceled, 11000), null);
  canceled = restoreState(JSON.stringify(canceled));
  assert.equal(canceled.redirectPaused, true);
  assert.deepEqual(transition(canceled, oldResult), canceled);
  let restarted = transition(canceled, {type:'CHECK_REDIRECT',demoStartedAt:10999});
  assert.equal(redirectOperation(restarted, 10999).delay, 10000);
  assert.equal(restarted.redirectDemoDeadline, 20999);
  assert.deepEqual(transition(restarted, oldResult), restarted);
  const nextResult = redirectOperation(restarted, 11000).event;
  assert.equal(transition(restarted, {...nextResult,at:20998}).redirect, 'checking');
  restarted = transition(restarted, {...nextResult,at:20999});
  assert.equal(restarted.redirect, 'found'); assert.equal(restarted.imported, 312);
});

test('manual success overrides error fixtures but automatic and legacy checks retain those fixtures', () => {
  for (const [scenario, expected] of [['redirect-waiting','waiting'],['redirect-error','error'],['wrong-target','wrong-target']]) {
    const manual = transition(createState(scenario), {type:'CHECK_REDIRECT',demoStartedAt:0});
    const op = redirectOperation(manual, 10000);
    assert.equal(transition(manual, {...op.event,at:10000}).redirect, 'found');
    const automatic = transition(createState(scenario), 'CHECK_REDIRECT');
    const legacy = {...automatic}; delete legacy.redirectDemoDeadline;
    const restored = restoreState(legacy);
    assert.equal(restored.redirectDemoDeadline, null);
    const poll = redirectOperation(restored, 10000);
    assert.equal(poll.delay, 1000); assert.equal(poll.event.status, undefined);
    assert.equal(transition(restored, poll.event).redirect, expected);
  }
});

test('time advancement and repeated activation cannot shorten or restart a pending manual check', () => {
  const pending = transition(createState('redirect-waiting'), {type:'CHECK_REDIRECT',demoStartedAt:1000});
  const repeated = transition(pending, {type:'CHECK_REDIRECT',demoStartedAt:5000});
  assert.deepEqual(repeated, pending);
  const advanced = transition(repeated, {type:'ADVANCE_TIME',minutes:1440});
  assert.equal(advanced.redirect, 'checking');
  assert.equal(advanced.redirectCheckId, pending.redirectCheckId);
  assert.equal(advanced.redirectDemoDeadline, 11000);
  const result = redirectOperation(advanced, 10999).event;
  assert.equal(transition(advanced, {...result,at:10999}).redirect, 'checking');
  assert.equal(transition(advanced, {...result,at:11000}).redirect, 'found');
});

test('timed check storage rejects invalid or inconsistent deadlines and reset invalidates its result', () => {
  const pending = transition(createState('redirect-waiting'), {type:'CHECK_REDIRECT',demoStartedAt:1000});
  for (const redirectDemoDeadline of [-1, '11000']) {
    assert.equal(restoreState({...pending,redirectDemoDeadline}), null);
  }
  assert.equal(restoreState({...pending,redirect:'waiting'}), null);
  assert.equal(restoreState({...pending,redirectPaused:true}), null);
  const event = {...redirectOperation(pending, 11000).event,at:11000};
  const reset = transition(pending, {type:'RESET',scenario:'redirect-waiting'});
  assert.deepEqual(transition(reset, event), reset);
  assert.equal(reset.redirectDemoDeadline, null);
});

const manualAdBreaks = () => apply(find(), {type:'CHOOSE_MANUAL_AD_BREAKS',value:true}, 'NEXT');
const uploadAdBreaks = {type:'UPLOAD_AD_BREAKS',upload:{name:'markers.csv',rows:12}};

test('manual dynamic ad-break route requires valid metadata and preserves it through Back', () => {
  let state = manualAdBreaks();
  assert.equal(state.phase, 'ad-breaks'); assert.equal(derived(state).hasDynamicAds, true);
  assert.equal(derived(state).autoAdBreaks, false);
  assert.deepEqual(transition(state, 'NEXT'), state);
  for (const upload of [null, {name:'',rows:1}, {name:'markers.csv',rows:0}, {name:'markers.csv',rows:1.5}, {name:'markers.csv',rows:'2'}]) {
    assert.deepEqual(transition(state, {type:'UPLOAD_AD_BREAKS',upload}), state);
  }
  state = transition(state, uploadAdBreaks);
  assert.deepEqual(restoreState(JSON.stringify(state)), state);
  state = apply(state, 'NEXT', 'BACK');
  assert.equal(state.phase, 'ad-breaks'); assert.deepEqual(state.adBreaksUpload, uploadAdBreaks.upload);
  state = transition(state, 'BACK'); assert.equal(state.phase, 'questions'); assert.equal(state.manualAdBreaks, true);
  state = apply(state, 'NEXT', 'NEXT', 'IMPORT'); assert.equal(state.phase, 'import');
  state = transition(state, {type:'TICK',count:312,at:1000});
  assert.equal(state.adBreaksStatus, 'ready'); assert.equal(state.adBreaksReadyAt, null);
  assert.equal(state.adBreaksReadyClockMinutes, null); assert.equal(state.imported, 312);
  assert.equal(state.notifications.some(n=>n.type==='ad-breaks-ready'), false);
  assert.deepEqual(restoreState(JSON.stringify(state)), state);
});

test('Skip falls back to automatic detection and revisiting can switch to a manual upload', () => {
  let state = apply(manualAdBreaks(), 'SKIP_AD_BREAKS');
  assert.equal(state.phase, 'review'); assert.equal(state.adBreaksSkipped, true);
  assert.equal(derived(state).autoAdBreaks, true);
  state = transition(state, 'BACK'); assert.equal(state.phase, 'ad-breaks');
  assert.equal(state.adBreaksSkipped, true);
  assert.deepEqual(transition(state, 'NEXT'), state);
  state = apply(state, uploadAdBreaks, 'NEXT');
  assert.equal(state.adBreaksSkipped, false); assert.equal(derived(state).autoAdBreaks, false);
  const skippedWithUpload = apply(state, 'BACK', 'SKIP_AD_BREAKS');
  assert.deepEqual(skippedWithUpload.adBreaksUpload, uploadAdBreaks.upload);
  assert.equal(derived(skippedWithUpload).autoAdBreaks, true);
  const done = transition(transition(skippedWithUpload, 'IMPORT'), {type:'TICK',count:312,at:5000});
  assert.equal(done.adBreaksStatus, 'pending'); assert.equal(done.adBreaksReadyAt, 86405000);
});

test('removing dynamic ads or manual opt-in clears all draft upload choices', () => {
  for (const event of [{type:'CHOOSE_MANUAL_AD_BREAKS',value:false}, ...['baked','none',null].map(value=>({type:'CHOOSE_ADS',value}))]) {
    let state = apply(manualAdBreaks(), uploadAdBreaks, 'SKIP_AD_BREAKS', 'BACK', 'BACK', event);
    assert.equal(state.manualAdBreaks, false); assert.equal(state.adBreaksUpload, null); assert.equal(state.adBreaksSkipped, false);
  }
  let mixed = apply(manualAdBreaks(), uploadAdBreaks, 'BACK', {type:'CHOOSE_ADS',value:'both'});
  assert.equal(mixed.manualAdBreaks, true); assert.deepEqual(mixed.adBreaksUpload, uploadAdBreaks.upload);
  for (const ads of ['none','baked']) {
    const state = transition(find(), {type:'CHOOSE_ADS',value:ads});
    assert.deepEqual(transition(state, {type:'CHOOSE_MANUAL_AD_BREAKS',value:true}), state);
  }
  const pending = manualAdBreaks();
  assert.deepEqual(transition(pending, {type:'CHOOSE_MANUAL_AD_BREAKS',value:false}), pending);
});

test('clearing uploaded metadata prevents manual import even if review is entered directly', () => {
  const state = apply(manualAdBreaks(), uploadAdBreaks, 'CLEAR_AD_BREAKS_UPLOAD');
  assert.equal(state.adBreaksUpload, null);
  assert.deepEqual(transition(state, 'NEXT'), state);
  const forgedReview = {...state,phase:'review'};
  assert.deepEqual(transition(forgedReview, 'IMPORT'), forgedReview);
  assert.equal(transition(transition(state, 'SKIP_AD_BREAKS'), 'IMPORT').phase, 'import');
});

test('changing source, reset and deletion cannot reuse prior manual markers', () => {
  let state = apply(manualAdBreaks(), uploadAdBreaks, 'BACK', 'BACK');
  state = apply(state, {type:'SELECT',id:'weekly-builder'}, 'RESOLVE');
  assert.equal(state.manualAdBreaks, false); assert.equal(state.adBreaksUpload, null);
  state = apply(manualAdBreaks(), uploadAdBreaks, 'BACK', 'BACK', {type:'QUERY',value:'weekly'});
  assert.equal(state.adBreaksUpload, null); assert.equal(state.manualAdBreaks, false);
  assert.equal(transition(apply(manualAdBreaks(), uploadAdBreaks), 'RESET').adBreaksUpload, null);
  state = apply(manualAdBreaks(), uploadAdBreaks, 'NEXT', 'IMPORT', {type:'TICK',count:312,at:1000}, 'DELETE_PODCAST');
  assert.equal(state.adBreaksStatus, 'none'); assert.equal(state.adBreaksUpload, null); assert.equal(state.adBreaksReadyAt, null);
});

test('automatic detection starts at successful completion and reaches ready once after 24 hours', () => {
  let state = importing('interrupted');
  state = transition(state, {type:'TICK',count:312,at:1000});
  assert.equal(state.failed, true); assert.equal(state.adBreaksStatus, 'none'); assert.equal(state.adBreaksReadyAt, null);
  state = apply(state, 'RETRY_IMPORT', {type:'TICK',count:98,at:9000});
  assert.equal(state.adBreaksStatus, 'pending'); assert.equal(state.adBreaksReadyAt, 86409000);
  state = restoreState(JSON.stringify(state)); assert.ok(state);
  state = transition(state, {type:'ADVANCE_TIME',minutes:1439}); assert.equal(state.adBreaksStatus, 'pending');
  state = transition(state, {type:'ADVANCE_TIME',minutes:1}); assert.equal(state.adBreaksStatus, 'ready');
  assert.equal(state.notifications.filter(n=>n.type==='ad-breaks-ready').length, 1);
  state = transition(state, {type:'ADVANCE_TIME',minutes:1440});
  assert.equal(state.notifications.filter(n=>n.type==='ad-breaks-ready').length, 1);
  assert.deepEqual(restoreState(JSON.stringify(state)), state);
});

test('real-time ad detection readiness is independent of redirect cancellation or verification', () => {
  for (const redirect of ['paused','found']) {
    let state = transition(importing(), {type:'TICK',count:312,at:1000});
    state = redirect === 'paused' ? apply(state, 'CHECK_REDIRECT', 'CANCEL_REDIRECT')
      : apply(state, 'HOST_CONFIRMED', 'CHECK_REDIRECT', 'REDIRECT_RESULT');
    state = transition(state, {type:'ADVANCE_TIME',minutes:0,at:86400999}); assert.equal(state.adBreaksStatus, 'pending');
    state = restoreState(JSON.stringify(state));
    state = transition(state, {type:'ADVANCE_TIME',minutes:0,at:86401000}); assert.equal(state.adBreaksStatus, 'ready');
    assert.equal(state.notifications.filter(n=>n.type==='ad-breaks-ready').length, 1);
  }
});

test('non-dynamic and historical imported shows do not invent processing jobs', () => {
  for (const ads of ['none','baked']) {
    const state = apply(find(), {type:'CHOOSE_ADS',value:ads}, 'NEXT', 'IMPORT', {type:'TICK',count:312,at:1000});
    assert.equal(state.adBreaksStatus, 'none'); assert.equal(state.adBreaksReadyAt, null);
  }
  const legacy = createState('complete');
  for (const key of ['manualAdBreaks','adBreaksUpload','adBreaksSkipped','adBreaksReadyAt','adBreaksReadyClockMinutes','adBreaksStatus']) delete legacy[key];
  let restored = restoreState(JSON.stringify(legacy));
  assert.equal(restored.adBreaksStatus, 'none'); assert.equal(restored.manualAdBreaks, false);
  restored = transition(restored, {type:'ADVANCE_TIME',minutes:2880,at:1_800_000_000_000});
  assert.equal(restored.adBreaksStatus, 'none'); assert.equal(restored.notifications.some(n=>n.type==='ad-breaks-ready'), false);
});

test('restore rejects invalid manual-marker branches and processing metadata', () => {
  const state = manualAdBreaks();
  for (const delta of [{manualAdBreaks:false}, {ads:'none'}, {adBreaksUpload:{name:'x.csv',rows:0}}, {manualAdBreaks:'true'}, {adBreaksReadyAt:1000}, {adBreaksStatus:'pending'}]) {
    assert.equal(restoreState({...state,...delta}), null);
  }
  const done = transition(importing(), {type:'TICK',count:312,at:1000});
  for (const delta of [{adBreaksReadyAt:-1}, {adBreaksReadyClockMinutes:null}, {adBreaksStatus:'failed'}]) assert.equal(restoreState({...done,...delta}), null);
});


test('active and background import completion both create one persistent inbox item', () => {
  const activeImport = importing();
  assert.equal(activeImport.dialogOpen, true);
  const active = finish(activeImport);
  const background = finish(transition(activeImport, 'CLOSE'));
  const completed = state => state.notifications.filter(item=>item.type==='import-complete');
  assert.equal(completed(active).length, 1);
  assert.deepEqual(completed(active), completed(background));
  const restored = restoreState(JSON.stringify(active));
  assert.ok(restored);
  const afterLateCallbacks = apply(restored, {type:'TICK',batchId:activeImport.batchId,count:312}, 'RETRY_IMPORT', 'RESUME');
  assert.deepEqual(completed(afterLateCallbacks), completed(active));
  assert.equal(afterLateCallbacks.imported, 312);
});

test('interruption does not announce completion and retry creates exactly one completion item', () => {
  let state = finish(importing('interrupted'));
  assert.equal(state.notifications.some(item=>item.type==='import-complete'), false);
  state = restoreState(JSON.stringify(state));
  state = finish(transition(state, 'RETRY_IMPORT'));
  assert.equal(state.notifications.filter(item=>item.type==='import-interrupted').length, 1);
  assert.equal(state.notifications.filter(item=>item.type==='import-complete').length, 1);
  const ids = state.notifications.map(item=>item.id);
  state = apply(restoreState(JSON.stringify(state)), 'RETRY_IMPORT', 'TICK');
  assert.deepEqual(state.notifications.map(item=>item.id), ids);
});

test('import and accepted redirect completion remain separate single inbox items across reloads', () => {
  let state = finish(importing());
  assert.equal(state.notifications.filter(item=>item.type==='import-complete').length, 1);
  state = transition(state, {type:'CHECK_REDIRECT',demoStartedAt:1000});
  const result = redirectOperation(state, 11000).event;
  state = transition(state, {...result,at:10999});
  assert.equal(state.notifications.some(item=>item.type==='redirect-found'), false);
  state = transition(restoreState(JSON.stringify(state)), {...result,at:11000});
  assert.deepEqual(state.notifications.map(item=>item.type), ['import-complete','redirect-found']);
  const persisted = restoreState(JSON.stringify(state));
  state = apply(persisted, {...result,at:11001}, 'CHECK_REDIRECT', 'REDIRECT_RESULT', 'TICK');
  assert.deepEqual(state.notifications, persisted.notifications);
  assert.equal(derived(state).canPublish, true);
});


test('reading notifications persists seen IDs without deleting items or marking future notifications', () => {
  let state = finish(importing());
  const first = state.notifications[0];
  assert.deepEqual(state.notificationReadIds, []);
  state = transition(state, 'READ_NOTIFICATIONS');
  assert.deepEqual(state.notificationReadIds, [first.id]);
  assert.deepEqual(state.notifications, [first]);
  state = restoreState(JSON.stringify(state));
  assert.deepEqual(state.notificationReadIds, [first.id]);
  state = apply(state, 'HOST_CONFIRMED', 'CHECK_REDIRECT', 'REDIRECT_RESULT');
  const unread = state.notifications.filter(item=>!state.notificationReadIds.includes(item.id));
  assert.deepEqual(unread.map(item=>item.type), ['redirect-found']);
  assert.deepEqual(state.notificationReadIds, [first.id]);
  state = transition(state, 'READ_NOTIFICATIONS');
  assert.equal(state.notificationReadIds.length, 2);
  assert.equal(state.notifications.length, 2);
  assert.deepEqual(transition(state, 'READ_NOTIFICATIONS'), state);
  assert.deepEqual(restoreState(JSON.stringify(state)), state);
});

test('legacy notification saves default unread and malformed read markers are rejected', () => {
  const legacy = createState('complete'); delete legacy.notificationReadIds;
  assert.deepEqual(restoreState(JSON.stringify(legacy)).notificationReadIds, []);
  const id = legacy.notifications[0].id;
  for (const notificationReadIds of [null, 'all', [123], ['unknown-notification'], [id, id]]) {
    assert.equal(restoreState({...legacy,notificationReadIds}), null);
  }
  assert.deepEqual(restoreState({...legacy,notificationReadIds:[id]}).notificationReadIds, [id]);
});

test('reading an empty inbox cannot premark future items and reset clears read history', () => {
  let state = transition(importing(), 'READ_NOTIFICATIONS');
  assert.deepEqual(state.notificationReadIds, []);
  state = finish(state);
  assert.equal(state.notifications.length, 1); assert.deepEqual(state.notificationReadIds, []);
  state = transition(state, 'READ_NOTIFICATIONS');
  const oldRead = state.notificationReadIds[0];
  state = transition(state, {type:'RESET',scenario:'complete'});
  assert.deepEqual(state.notificationReadIds, []);
  assert.equal(state.notifications.length, 1);
  assert.notEqual(state.notifications[0].id, oldRead);
  assert.deepEqual(restoreState(JSON.stringify(state)), state);
});
