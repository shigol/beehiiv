import re,sys,html
from email.utils import parsedate_to_datetime
from bs4 import BeautifulSoup
src,out=sys.argv[1],sys.argv[2]
x=open(src).read()
for it in re.findall(r'<item>(.*?)</item>',x,re.S):
    g=lambda t: (re.search(rf'<{t}>(.*?)</{t}>',it,re.S) or [None,''])[1]
    unc=lambda s: re.sub(r'^<!\[CDATA\[|\]\]>$','',s.strip())
    title=html.unescape(unc(g('title'))); link=unc(g('link')).split('?')[0]
    d=parsedate_to_datetime(g('pubDate')).date().isoformat()
    body=unc(g('content:encoded'))
    soup=BeautifulSoup(body,'html.parser')
    for s in soup(['style','script']): s.decompose()
    lines=[]
    for el in soup.find_all(['h1','h2','h3','h4','p','li','blockquote','img']):
        if el.name=='img':
            if el.get('alt'): lines.append(f"[image: {el.get('alt')}]")
            continue
        if el.find_parent(['li','blockquote']) and el.name=='p': continue
        t=' '.join(el.get_text(' ').split())
        if not t: continue
        pre={'h1':'# ','h2':'## ','h3':'### ','h4':'#### ','li':'- ','blockquote':'> '}.get(el.name,'')
        lines.append(pre+t)
    slug=link.rstrip('/').split('/')[-1]
    open(f"{out}/{d}-{slug}.md",'w').write(f"---\ntitle: {title}\ndate: {d}\nurl: {link}\nsource: RSS feed https://rss.beehiiv.com/feeds/i35z8zgZS0.xml, fetched 2026-11-24\n---\n\n"+'\n\n'.join(lines)+'\n')
    print(d,slug,sum(len(l.split()) for l in lines))
