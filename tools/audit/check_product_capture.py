"""Verify stored HTML-to-Markdown identity without network access or rewriting sources.

Requires markdownify==1.2.4. Run from any directory. Output is evidence of
representation equivalence, not comprehension of text or inspection of images.
"""
from pathlib import Path
from collections import Counter
import hashlib
import json
import re
from markdownify import markdownify

ROOT = Path(__file__).resolve().parents[2]
RAW = ROOT / 'archive/raw/product'


def read(name):
    return json.loads((RAW / 'zendesk-api' / name).read_text())


def main():
    articles = read('articles-2026-11-25.json')
    exact = []
    for article in articles:
        image_number = [0]

        def image_marker(match):
            image_number[0] += 1
            alt = re.search(r'alt="([^"]*)"', match.group(0))
            return f"<p>[IMAGE {image_number[0]}: img{image_number[0]:02d}.png alt='{alt.group(1) if alt else ''}']</p>"

        body = re.sub(r'<img[^>]*>', image_marker, article['body'] or '')
        converted = markdownify(body, heading_style='ATX')
        saved = (RAW / f"articles/{article['id']}/article.md").read_text().split('\n\n', 1)[1]
        assert converted == saved, f"Representation mismatch: {article['id']}"
        exact.append(article['id'])

    old = {a['id']: a for a in articles}
    pages = [a for i in range(1, 5) for a in read(f'a{i}.json')['articles']]
    assert len(pages) == 400 and {a['id'] for a in pages} == set(old)
    page_differences = Counter()
    for article in pages:
        for field in article.keys() | old[article['id']].keys():
            if article.get(field) != old[article['id']].get(field):
                page_differences[field] += 1
                assert field == 'user_segment_ids'
                assert article.get(field) is None and old[article['id']][field] == []

    new = {a['id']: a for a in read('articles-2026-11-27.json')['articles']}
    assert set(old) == set(new)
    changes = {str(k): sorted(f for f in old[k].keys() | new[k].keys()
                             if old[k].get(f) != new[k].get(f))
               for k in old if old[k] != new[k]}
    result = {
        'as_of': '2026-11-30',
        'method': 'Exact Markdown body equality using the historical replacement algorithm and markdownify 1.2.4; article objects compared by ID.',
        'exact_body_count': len(exact),
        'exact_article_ids': exact,
        'page_object_differences': dict(page_differences),
        'november_27_changes': changes,
        'sources': {str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest()
                    for p in sorted((RAW / 'zendesk-api').glob('*.json'))},
        'limits': 'Body equivalence does not imply image/video inspection or literal review of every machine metadata field. The two November 27 body additions were separately read as exact diffs. updated_at can change for voting alone.'
    }
    (ROOT / 'archive/process/audit-product-capture-equivalence.json').write_text(json.dumps(result, indent=2) + '\n')
    print(f"PASS: {len(exact)} exact Markdown bodies; {len(changes)} changed November 27 objects.")


if __name__ == '__main__':
    main()
