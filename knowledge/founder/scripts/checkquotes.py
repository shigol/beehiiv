import re,sys,glob,os
root=sys.argv[1]
norm=lambda s: re.sub(r'\s+',' ',s.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"').replace('\\"','"').replace('—','-').replace('–','-')).strip().lower()
tot=bad=0
for f in sorted(glob.glob(root+'/issues/*.md')):
    raw=norm(open(root+'/raw/'+os.path.basename(f)).read())
    q=open(f).read().split('## Quotes')[1].split('## Tags')[0]
    for line in q.strip().splitlines():
        m=re.match(r'-\s*"(.*)"\s*$',line.strip())
        if not m: continue
        tot+=1; s=norm(m.group(1))
        parts=[p.strip(' .') for p in re.split(r'\.\.\.|…',s) if len(p.strip())>3]
        if not all(p in raw for p in parts): bad+=1; print(os.path.basename(f),'|',m.group(1)[:90])
print(f'{tot-bad} of {tot} quotes found verbatim')
