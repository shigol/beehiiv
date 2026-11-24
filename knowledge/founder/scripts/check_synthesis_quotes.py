"""Check that every "quoted" phrase (12+ chars, per line) in the synthesis files appears verbatim in raw/.
Run from knowledge/founder: python3 -I scripts/check_synthesis_quotes.py"""
import re,glob
norm=lambda s: re.sub(r'\s+',' ',re.sub(r'\s+([,.!?])',r'\1',s.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"').replace('—','-').replace('–','-'))).strip().lower()
corpus=norm(' '.join(open(f).read() for f in glob.glob('raw/*.md')+glob.glob('raw/external/*.md')+glob.glob('x/*.tsv')))
for fn in ['x/TOP-POSTS.md','BELIEFS.md','VIEWS.md','PHRASES.md','THEMES.md','SUMMARY.md','../../case/insights-inbox/S2.md']:
    try: lines=open(fn)
    except FileNotFoundError: continue
    qs=[]
    for line in lines:
        line=line.replace('“','"').replace('”','"')
        qs+=[q for q in re.findall(r'"([^"]{12,})"',line) if '](' not in q and '|' not in q]
    bad=[q for q in qs if not all(norm(p).strip(' .') in corpus for p in re.split(r'\.\.\.|…',q) if len(p.strip())>3)]
    print(fn,len(qs)-len(bad),'of',len(qs),'verbatim'); [print('  X',b[:110]) for b in bad]
