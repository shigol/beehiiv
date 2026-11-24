import json,re,os,glob,collections
R='/home/user/beehiiv/knowledge/product'; S='/tmp/claude-0/s1'
arts=json.load(open(f'{S}/raw/all.json'))
secs={s['id']:s for s in json.load(open(f'{S}/raw/sections.json'))['sections']}
cats={c['id']:c for c in json.load(open(f'{S}/raw/categories.json'))['categories']}
FP={'Account Setup','Setting Up Your Publication','Writing & Publishing','Adding Content to Posts','Design & Formatting','Welcome Emails','Migrating to beehiiv','beehiiv Agent','MCP','Getting Started (Advanced Website Builder)','Email Deliverability','API'}
by=collections.defaultdict(list)
for a in arts:
    i=str(a['id']); s=secs[a['section_id']]; c=cats[s['category_id']]['name']
    t=open(f'{S}/notes/{i}.md').read()
    m=re.search(r'One-line summary:\s*(.+)',t); summ=m.group(1).strip() if m else ''
    fp=re.search(r'## First-post relevance\n(.*?)(\n## |\Z)',t,re.S); fp=fp.group(1).strip() if fp else ''
    n=len(re.findall(r'<img',a['body'] or ''))
    slug=a['html_url'].rsplit('/',1)[1].lower()[:80]
    by[(c,s['name'],s.get('position',0))].append(dict(title=a['title'],url=a['html_url'],n=n,summ=summ,fp=fp,slug=slug,mode='images read' if s['name'] in FP else 'text only',upd=a['updated_at'][:10]))
os.makedirs(f'{R}/sections',exist_ok=True)
L=["# beehiiv support center: index of all 400 articles","","Source: Zendesk Help Center API (beehiivhelp.zendesk.com, en-us), pulled 2026-11-24. Each row links the article and our note. 'images read' = the 119 first-publish articles, read with every screenshot; 'text only' = the other 281 (Eugene's choice, 2026-11-24).",""]
for k in sorted(by):
    c,sn,_=k; rows=by[k]
    sfile=re.sub(r'[^a-z0-9]+','-',(c+' '+sn).lower()).strip('-')
    L+= [f"## {c} > {sn} ({len(rows)}) · [section notes](sections/{sfile}.md)","","| Article | Images | Read | Summary |","|---|---|---|---|"]
    S2=[f"# {c} > {sn}","",f"{len(rows)} articles. Generated from the article notes; open a note for full facts.",""]
    for r in rows:
        L.append(f"| [{r['title']}]({r['url']}) ([note](articles/{r['slug']}.md)) | {r['n']} | {r['mode']} | {r['summ'].replace('|','/')} |")
        S2+= [f"## {r['title']}",f"[article]({r['url']}) · [note](../articles/{r['slug']}.md) · updated {r['upd']} · {r['n']} images, {r['mode']}","",r['summ'],"","First-post relevance:",r['fp'] or "- (none)",""]
    L.append("")
    open(f'{R}/sections/{sfile}.md','w').write('\n'.join(S2))
open(f'{R}/INDEX.md','w').write('\n'.join(L))
print('sections',len(by))
