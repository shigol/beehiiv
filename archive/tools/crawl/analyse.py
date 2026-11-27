import re, os, json, sys, subprocess, html, collections
from concurrent.futures import ThreadPoolExecutor
base = sys.argv[1]
os.chdir(base)
rows = []
for f in os.listdir('sm'):
    s = open('sm/' + f, errors='ignore').read()
    posts = re.findall(r'<loc>([^<]*/p/[^<]*)</loc>\s*<lastmod>(\d{4}-\d\d-\d\d)', s)
    if posts:
        rows.append((f[:-4], posts))
new = []
for host, posts in rows:
    first = min(p[1] for p in posts)
    if "2026-06-01" <= first <= "2026-10-28":
        new.append((host, sorted(posts, key=lambda p: p[1])))

def page(url):
    r = subprocess.run(["curl", "-s", "-L", "-m", "25", url], capture_output=True, text=True, errors='ignore')
    return r.stdout

def info(item):
    host, posts = item
    url = posts[0][0]
    h = page(url)
    dp = re.search(r'"datePublished"\s*:\s*"(\d{4}-\d\d-\d\d)', h)
    title = re.search(r'<title>(.*?)</title>', h, re.S)
    body = re.sub(r'<script.*?</script>|<style.*?</style>', ' ', h, flags=re.S)
    m = re.search(r'id="content-blocks"(.*?)(?:<footer|id="web-footer"|class="footer)', body, re.S)
    txt = html.unescape(re.sub(r'<[^>]+>', ' ', m.group(1) if m else body))
    txt = re.sub(r'\s+', ' ', txt).strip()
    return dict(host=host, n_posts=len(posts), first_lastmod=posts[0][1],
                second=posts[1][1] if len(posts) > 1 else None, last=posts[-1][1],
                first_url=url, date_published=dp.group(1) if dp else None,
                title=html.unescape(title.group(1).strip()) if title else None,
                words=len(txt.split()) if m else None, text=txt[:600],
                same_day=sum(1 for p in posts if p[1] == posts[0][1]))

with ThreadPoolExecutor(12) as ex:
    out = list(ex.map(info, new))
json.dump(out, open('sample.json', 'w'), indent=1)
print(len(rows), "publications with posts;", len(out), "first post Jun 1 to Oct 28")
