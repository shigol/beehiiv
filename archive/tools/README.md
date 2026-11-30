# Historical collection and checking scripts

All nine scripts here were read as source on November 30, 2026. They were not rerun. They document how earlier material was collected; they do not validate every research conclusion.

## Collection limits found in the code

- `fetch_raw.py` removes tags and selected script/style blocks with regular expressions. It does not render a browser, evaluate visibility or recover client-loaded content. Its "verbatim visible text" label is stronger than its method supports.
- `crawl/analyse.py` chooses the earliest sitemap `lastmod` as the candidate first post. Modification time is not publication time. It then attempts to extract `datePublished` from that one selected page, which does not prove no earlier post exists. The saved body excerpt is at most 600 characters. Failed fetches and blocked responses require separate classification.
- `crawl/ccfetch.sh` requests a selected set of Common Crawl result pages, not an exhaustive continuous page range. Retries do not remove archive selection bias.
- `reddit/comments.py` requests at most 100 comments from one endpoint, with a fallback but no pagination. It omits deleted and removed bodies. A saved thread is not necessarily a complete discussion.
- `reddit/arctic.py` advances the next page to the final timestamp plus one second. If a page boundary cuts through multiple posts sharing that timestamp, some could be skipped. `reddit/pull.py` also has a fixed twelve-page cap per search term.
- The founder quote checkers normalize punctuation, whitespace and case. Ellipsis-separated fragments need only occur somewhere in the corpus or source, without checking order, adjacency, speaker or context. A match is not strict character-for-character verification and does not establish the interpretation.
- `founder/check_synthesis_quotes.py` uses paths from before the repository refactor and skips missing synthesis files. A reassuring run can cover fewer files than intended. `founder/rss2md.py` converts selected HTML elements to text and image alt text; it does not inspect the images.

These are direct observations of the checked-in code, not evidence that every possible failure occurred. Preserve original captures. For future collection, record the response status, exact content identity, pagination completeness and extraction method, and distinguish a complete source from a fragment or model summary.

## Product collection scripts and duplicate API captures

The four scripts in [the product archive](../raw/product/scripts/) were also fully read. `prep.py` resizes images to fit 1,200 by 1,200 and saves a PNG without iterating animation frames. An original animated source therefore cannot be reconstructed from that static capture alone. `prep_md.py` deliberately uses an empty image-download loop. `index.py` assigns "images read" from membership in a predefined section list; that label is not a per-image review receipt. `publish.py` copies notes and extracts insight lines; it does not validate their claims.

[check_product_capture.py](../../tools/audit/check_product_capture.py) reproduced all 400 November 25 article Markdown bodies exactly from the stored HTML using the historical conversion algorithm and `markdownify` 1.2.4. The original paginated API responses have the same article objects except an absent versus empty `user_segment_ids` field. This establishes representation equivalence, not image comprehension.

The November 27 snapshot has two body additions: instructions for deactivating automation triggers and a notice that the hiiv Slack community is migrating and temporarily inaccessible. Four other article objects change voting fields and `updated_at` without changing the body. That is direct evidence that an article's update timestamp does not necessarily date a content or product change. The [comparison receipt](../process/audit-product-capture-equivalence.json) preserves the IDs, changed fields and source hashes. Original sources remain untouched.

## The compressed sitemap archive

The [structure audit](../process/audit-sitemap-archive-structure.json) parsed and hashed all 2,872 regular members of `sitemaps.tgz` in memory. It found 2,868 XML sitemaps and four redirect responses, containing 341,413 URL entries. These are URL entries in a selected crawl, not a count of customers, active publications or paid accounts. No linked pages were fetched during this check.

All 359 news-extension records were separately read, including publication name, language, date and title; their [extraction](../process/audit-sitemap-news-text.json) preserves the member mapping. Some visibly Japanese, Korean, Dutch and Romanian titles have language `en`, so that field alone cannot establish actual content language. The archive remains only structurally inspected for its hundreds of thousands of ordinary URL/date entries. Neither a sitemap date nor a news headline verifies the underlying article's claims.
