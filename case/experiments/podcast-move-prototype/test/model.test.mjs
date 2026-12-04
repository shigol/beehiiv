import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const M = createRequire(import.meta.url)('../model.js');

test('one message at a time, in PRD order', () => {
  const ctx = { picked: true, duplicate: true, planFull: true, redirectKnown: false, rss: 'blocked', acknowledged: new Set() };
  assert.equal(M.firstIssue(ctx), 'duplicate');
  assert.equal(M.firstIssue({ ...ctx, duplicate: false }), 'capacity');
  assert.equal(M.firstIssue({ ...ctx, duplicate: false, planFull: false }), 'unknownRedirect');
  assert.equal(M.firstIssue({ ...ctx, duplicate: false, planFull: false, acknowledged: new Set(['unknownRedirect']) }), 'blocked');
  assert.equal(M.firstIssue({ picked: true, rss: 'ok', redirectKnown: true }), null);
  assert.equal(M.firstIssue({ picked: false, duplicate: true }), null);
});
test('rss errors keep their order', () => {
  const order = ['moved', 'down', 'blocked', 'private', 'locked', 'empty'];
  for (const r of order) assert.equal(M.firstIssue({ picked: true, rss: r, redirectKnown: true }), r);
  assert.deepEqual(M.ISSUE_ORDER.filter(i => order.includes(i)), order);
});
test('classify search input', () => {
  assert.equal(M.classifyQuery('https://www.youtube.com/@show').kind, 'youtube');
  assert.equal(M.classifyQuery('youtu.be/abc').kind, 'youtube');
  assert.equal(M.classifyQuery('https://feeds.buzzsprout.com/1234567.rss').kind, 'rss');
  assert.equal(M.classifyQuery('The Weekly Build').kind, 'name');
  assert.equal(M.classifyQuery('   ').kind, 'empty');
});
test('search ignores case and accents', () => {
  const dir = [{ name: 'The Weekly Build' }, { name: 'The Weekly Builder' }, { name: 'Café Talk' }];
  assert.equal(M.searchDirectory(dir, 'weekly build').length, 2);
  assert.equal(M.searchDirectory(dir, 'cafe').length, 1);
  assert.equal(M.searchDirectory(dir, 'w').length, 0);
});
test('ads: mix baked and dynamic, None is exclusive', () => {
  let s = M.toggleAd(new Set(), 'baked');
  s = M.toggleAd(s, 'dynamic');
  assert.deepEqual([...s].sort(), ['baked', 'dynamic']);
  s = M.toggleAd(s, 'none');
  assert.deepEqual([...s], ['none']);
  s = M.toggleAd(s, 'baked');
  assert.deepEqual([...s], ['baked']);
});
test('detection never overrides a manual answer', () => {
  const touched = { ads: new Set(['baked']), adsTouched: true };
  assert.deepEqual([...M.applyDetection(touched, 'dynamic').ads], ['baked']);
  const fresh = { ads: new Set(), adsTouched: false };
  assert.deepEqual([...M.applyDetection(fresh, 'dynamic').ads], ['dynamic']);
  assert.equal(M.applyDetection(fresh, 'none').ads.size, 0);
});
test('import plan separates AAC exclusions, zero eligible blocks', () => {
  assert.deepEqual(M.importPlan({ episodes: 312, aacEpisodes: [1, 2, 3] }), { total: 312, eligible: 309, excluded: 3, canImport: true });
  assert.equal(M.importPlan({ episodes: 2, aacEpisodes: [1, 2] }).canImport, false);
});
test('import stops partway once, retry keeps copied episodes', () => {
  let j = { eligible: 312, done: 0, status: 'running', failAt: 214, failedOnce: false };
  while (j.status === 'running') j = M.importStep(j, 3);
  assert.equal(j.status, 'failed'); assert.equal(j.done, 214);
  j = M.retryImport(j);
  while (j.status === 'running') j = M.importStep(j, 3);
  assert.equal(j.status, 'done'); assert.equal(j.done, 312);
  assert.equal(M.percent(214, 312), 68);
});
test('only a found redirect unlocks; waiting is not failure before 24 hours', () => {
  assert.equal(M.checkOutcome('notFound', 2), 'notFound');
  assert.equal(M.checkOutcome('notFound', 24), 'overdue');
  assert.equal(M.checkOutcome('wrong', 1), 'wrong');
  assert.equal(M.publishingUnlocked('notFound'), false);
  assert.equal(M.publishingUnlocked('wrong'), false);
  assert.equal(M.publishingUnlocked('found'), true);
});
test('keep the old host three weeks: 4 December gives 25 December', () => {
  assert.equal(M.keepUntil(new Date(2026, 11, 4)), '25 December');
});
test('copy reads right at 1 and at large counts', () => {
  assert.equal(M.plural(1, 'episode', 'episodes'), '1 episode');
  assert.equal(M.plural(2418, 'episode', 'episodes'), '2,418 episodes');
  assert.equal(M.showSummary({ episodes: 312, video: true, host: 'Buzzsprout' }), '312 episodes, audio and video, on Buzzsprout');
  assert.equal(M.showSummary({ episodes: 48, video: false, host: 'Libsyn' }), '48 episodes, audio, on Libsyn');
});
