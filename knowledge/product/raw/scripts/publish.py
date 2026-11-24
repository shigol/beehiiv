# copy notes into repo and rebuild insight inbox; usage: python3 -I publish.py
import json,re,os,glob
R='/home/user/beehiiv'; S='/tmp/claude-0/s1'
arts={str(a['id']):a for a in json.load(open(f'{S}/raw/all.json'))}
os.makedirs(f'{R}/knowledge/product/articles',exist_ok=True); os.makedirs(f'{R}/case/insights-inbox',exist_ok=True)
lines=[]
for f in sorted(glob.glob(f'{S}/notes/*.md')):
    i=os.path.basename(f)[:-3]; slug=arts[i]['html_url'].rsplit('/',1)[1].lower()[:80]
    txt=open(f).read(); open(f'{R}/knowledge/product/articles/{slug}.md','w').write(txt)
    m=re.search(r'## Insight lines\n(.*?)(\n## |\Z)',txt,re.S)
    if m: lines+=[l.strip() for l in m.group(1).splitlines() if l.strip().startswith('- ') and l.count('|')>=4]
hdr="# S1 support center: insight inbox\n\nFormat: insight | funnel step | segment | source URL | confidence. Generated from the article notes in knowledge/product/articles/. Interpretations, not facts; not yet merged into case/insights.md.\n\n"
open(f'{R}/case/insights-inbox/S1.md','w').write(hdr+'\n'.join(lines)+'\n')
print(len(glob.glob(f'{S}/notes/*.md')),'notes,',len(lines),'insight lines')
