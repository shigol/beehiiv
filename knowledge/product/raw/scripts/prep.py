# usage: python3 -I prep.py <raw_dir> <out_dir> <article_id>...
import json,re,sys,os,subprocess,urllib.request
from markdownify import markdownify as md
from PIL import Image
raw,out=sys.argv[1],sys.argv[2]; ids=set(sys.argv[3:])
arts=json.load(open(f'{raw}/all.json'))
secs={s['id']:s for s in json.load(open(f'{raw}/sections.json'))['sections']}
cats={c['id']:c for c in json.load(open(f'{raw}/categories.json'))['categories']}
for a in arts:
    if str(a['id']) not in ids: continue
    d=f"{out}/{a['id']}"; os.makedirs(d,exist_ok=True)
    body=a['body'] or ''; n=[0]; imgs=[]
    def rep(m):
        n[0]+=1; src=re.search(r'src="([^"]+)"',m.group(0)); alt=re.search(r'alt="([^"]*)"',m.group(0))
        imgs.append(src.group(1) if src else ''); return f"<p>[IMAGE {n[0]}: img{n[0]:02d}.png alt='{alt.group(1) if alt else ''}']</p>"
    body=re.sub(r'<img[^>]*>',rep,body)
    s=secs[a['section_id']]
    hdr=f"# {a['title']}\nURL: {a['html_url']}\nCategory: {cats[s['category_id']]['name']} > Section: {s['name']}\nUpdated: {a['updated_at']}  Images: {len(imgs)}\n\n"
    open(f'{d}/article.md','w').write(hdr+md(body,heading_style='ATX'))
    for i,u in enumerate(imgs,1):
        p=f'{d}/img{i:02d}.png'
        try:
            req=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'})
            data=urllib.request.urlopen(req,timeout=60).read(); open(p+'.raw','wb').write(data)
            im=Image.open(p+'.raw'); im=im.convert('RGBA') if im.mode in('P','LA') else im
            im.thumbnail((1200,1200)); im.save(p); os.remove(p+'.raw')
        except Exception as e: print('FAIL',a['id'],i,u,e)
    print(a['id'],len(imgs),'imgs')
