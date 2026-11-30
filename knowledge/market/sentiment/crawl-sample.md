# New beehiiv publications found by a public web crawl (checked 2026-11-27)

> Audit note, 2026-11-30: this synthesis contains historical observations and hypotheses. See the [evidence audit](../../audit/market-methods-audit.md) before treating inferred causes, denominators, current competitor capabilities or Five Whys chains as established facts.
Our earlier sample of first posts came from Reddit, where people choose to post ([first-posts.md](first-posts.md)). This one does not depend on anyone speaking up. We took every beehiiv address in the November 2026 Common Crawl, a free public crawl of the web. That gave 3,031 publications on a beehiiv.com address. We read the public sitemap of each one, which lists every live post and the date it was last changed. 2,677 had at least one post. 259 had their first live post between 2026-06-01 and 2026-10-28, which is old enough to see what came next.

Raw data: [hosts, sitemaps and results](../../../archive/raw/sentiment/crawl-2026-11-27/). Scripts: [archive/tools/crawl/](../../../archive/tools/crawl/).

## The big limit: this sample leans towards publications that kept going

183 of the 259 (71%) posted again in the last 30 days. The case says only 19% of signups ever publish, and most stop. So a crawl finds the publications that others link to, and those are mostly active ones. This sample cannot tell how many new writers drop off. It can only show what real first posts look like. Publications on their own domain are also missing, because we only searched beehiiv.com addresses.

A second limit: a sitemap gives the date a post was last changed, not the date it went out. A first post that was edited later will look newer than it is. Post pages themselves sit behind a Cloudflare bot check from our cloud machine, so we judged each first post by its web address, not its text.

## What we found

1. **About 1 in 4 new publications put many posts live on the same first day.** 63 of the 259 (24%) had 3 or more posts with the same first date, with a median of 10. 60 of those 63 posted again later, so these are not spam bursts. Most are probably imports by people moving from another platform. Imported posts go to the web only and are never emailed. Why it matters: in the case metric, an import day may count as a "first post" even though nothing was sent to anyone. This matches the migrating group's 46% publish rate and their 3-day median to a first post. Confidence: medium.

2. **Some first posts are placeholders that went live.** 7 of the 259 first posts have a test or placeholder address. 5 of them are "new-post" followed by a random code, which looks like the address a post gets when nobody gave it a title. We have not checked this in the product. One is "test-post-2" and one is an "untitled newsletter". 4 of the 5 "new-post" ones went live between 2026-10-19 and 2026-10-23, in the days right after the 2026-10-19 release that moved the Send test button and added the mobile editor. Why it matters: the case counts these as real first posts. The timing is a hint worth asking about, but 4 posts is too few to prove anything. Confidence: low.

3. **About 1 in 11 first posts is a "welcome" or launch post.** 23 of the 259 (9%) have addresses like "welcome-to-…", "hello-world", "issue-01" or "why-i-m-starting-this-newsletter". Why it matters: a welcome post has little content and may go to almost no one. This is the kind of first post that the Framer growth lead warned about, a publish that does not mean the person is set up. Confidence: medium for the count. We matched on the address only.

4. **Publications that stopped at one or two posts almost never came back.** 37 of the 259 had only one or two posts. Only 7 of them posted in the last 30 days. Among all 259, 218 had a second post within 30 days of the first, with a median gap of 3.5 days. Why it matters: in this sample the second post comes quickly or not at all. This supports tracking a second post within 30 days next to the first post. Confidence: low, because the sample leans towards survivors.

## What this sample cannot tell us

- How many new signups never publish. The sample only holds publications that the crawl found.
- Whether a first post was emailed or only put on the web. A public page does not say.
- What the first post says, beyond its address. That would need the browser on Eugene's Mac, page by page.

## Bottom line

In 259 publications whose first live post came between June and October 2026, about 1 in 4 put 3 or more posts live on day one, most likely imports that were never emailed. Others started with a welcome note or a placeholder post. So some "first posts" in the metric are not a real first send to readers. The sample leans heavily toward publications that kept going (71% posted in the last 30 days), so it cannot measure drop-off.
