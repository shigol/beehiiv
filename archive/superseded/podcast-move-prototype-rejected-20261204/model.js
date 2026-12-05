/* Pure rules for the podcast move prototype. No DOM here.
   Every rule maps to a line in the PRD (case/experiments/podcast-import-flow.html).
   Tested by test/model.test.mjs. */
(function (root) {
  'use strict';

  /* PRD, step 1: "Only one message shows at a time: the first that applies, in this order." */
  const ISSUE_ORDER = [
    'duplicate',      // The show is already on beehiiv
    'capacity',       // No room for another show on the plan
    'unknownRedirect',// The host has no redirect we know of
    'youtube',        // A YouTube link
    'noMatch',        // No show matches the name
    'moved',          // The RSS was moved, removed or mistyped
    'down',           // The host is down or slow
    'blocked',        // The host blocks beehiiv
    'private',        // The RSS is private or for members only
    'locked',         // The RSS is locked against moving
    'empty'           // The RSS has no episodes
  ];

  /* ctx: { picked, duplicate, planFull, redirectKnown, rss, acknowledged: Set } */
  function firstIssue(ctx) {
    const ack = ctx.acknowledged || new Set();
    const applies = {
      duplicate: ctx.picked && ctx.duplicate,
      capacity: ctx.picked && ctx.planFull,
      unknownRedirect: ctx.picked && ctx.redirectKnown === false,
      moved: ctx.picked && ctx.rss === 'moved',
      down: ctx.picked && ctx.rss === 'down',
      blocked: ctx.picked && ctx.rss === 'blocked',
      private: ctx.picked && ctx.rss === 'private',
      locked: ctx.picked && ctx.rss === 'locked',
      empty: ctx.picked && ctx.rss === 'empty'
    };
    for (const id of ISSUE_ORDER) {
      if (applies[id] && !ack.has(id)) return id;
    }
    return null;
  }

  /* What the search box holds. YouTube and no-match are checked as they type. */
  function classifyQuery(q) {
    const t = (q || '').trim();
    if (!t) return { kind: 'empty' };
    if (/(^|\/\/|\.)(youtube\.com|youtu\.be)\b/i.test(t)) return { kind: 'youtube' };
    if (/^(https?:\/\/|feeds?\.|www\.)/i.test(t) || /\.(rss|xml)(\?|$)/i.test(t)) return { kind: 'rss', url: t };
    return { kind: 'name', text: t };
  }

  function searchDirectory(directory, text) {
    const n = norm(text);
    if (n.length < 2) return [];
    return directory.filter(s => norm(s.name).includes(n)).slice(0, 5);
  }
  function norm(s) { return s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/\s+/g, ' ').trim(); }

  /* PRD step 2: Baked in and Dynamic can mix. None is exclusive. */
  function toggleAd(selected, value) {
    const next = new Set(selected);
    if (value === 'none') return next.has('none') ? new Set() : new Set(['none']);
    next.delete('none');
    if (next.has(value)) next.delete(value); else next.add(value);
    return next;
  }

  /* PRD step 2: detection pre-selects Dynamic only if the user has not touched the question. */
  function applyDetection(answers, detected) {
    if (answers.adsTouched || detected !== 'dynamic') return answers;
    return Object.assign({}, answers, { ads: new Set(['dynamic']), adsFromDetection: true });
  }

  /* PRD step 3: the RSS lists each file type, so exclusions are known before the click. */
  function importPlan(show) {
    const excluded = show.aacEpisodes ? show.aacEpisodes.length : 0;
    const eligible = Math.max(0, show.episodes - excluded);
    return { total: show.episodes, eligible, excluded, canImport: eligible > 0 };
  }

  /* PRD step 4: progress, and the stop partway. Retry keeps what was copied. */
  function importStep(job, stepSize) {
    if (job.status !== 'running') return job;
    const stopAt = job.failAt != null && !job.failedOnce ? job.failAt : null;
    let done = Math.min(job.eligible, job.done + stepSize);
    if (stopAt != null && done >= stopAt) {
      return Object.assign({}, job, { done: stopAt, status: 'failed', failedOnce: true });
    }
    return Object.assign({}, job, { done, status: done >= job.eligible ? 'done' : 'running' });
  }
  function retryImport(job) {
    if (job.status !== 'failed') return job;
    return Object.assign({}, job, { status: 'running' });
  }
  function percent(done, total) { return total ? Math.floor((done / total) * 100) : 0; }

  /* PRD step 5: only a found redirect unlocks. Before 24 hours, not found is waiting, not failure. */
  function checkOutcome(result, hoursSinceImport) {
    if (result === 'found') return 'found';
    if (result === 'wrong') return 'wrong';
    return hoursSinceImport >= 24 ? 'overdue' : 'notFound';
  }
  function publishingUnlocked(redirectState) { return redirectState === 'found'; }

  /* PRD step 6: "Keep your Buzzsprout account until 25 December". Three weeks from the redirect,
     from Buzzsprout's own guidance. Not a rule for every host. */
  function keepUntil(foundDate) {
    const d = new Date(foundDate.getFullYear(), foundDate.getMonth(), foundDate.getDate() + 21);
    return d.getDate() + ' ' + d.toLocaleString('en-GB', { month: 'long' });
  }

  function plural(n, one, many) { return new Intl.NumberFormat('en-US').format(n) + ' ' + (n === 1 ? one : many); }

  /* The step 2 and 3 summary line: "312 episodes, audio and video, on Buzzsprout" */
  function showSummary(show) {
    const format = show.video ? 'audio and video' : 'audio';
    return plural(show.episodes, 'episode', 'episodes') + ', ' + format + ', on ' + show.host;
  }

  const api = { ISSUE_ORDER, firstIssue, classifyQuery, searchDirectory, toggleAd, applyDetection,
    importPlan, importStep, retryImport, percent, checkOutcome, publishingUnlocked, keepUntil, plural, showSummary };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PodModel = api;
})(typeof window !== 'undefined' ? window : globalThis);
