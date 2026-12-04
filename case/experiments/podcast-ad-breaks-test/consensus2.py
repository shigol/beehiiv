import sys; sys.path.insert(0,'/tmp/claude-0/daitool')
from frames import frames
from difflib import SequenceMatcher
def fmt(s): s=round(s); return f"{s//3600}:{s%3600//60:02d}:{s%60:02d}"
def blocks(a,b,minlen=40):
    return [m for m in SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks() if m.size>=minlen]
def analyze(paths):
    FF=[frames(p) for p in paths]; F=[[x[0] for x in f] for f in FF]
    spf=FF[0][0][1]
    ref=min(range(len(F)),key=lambda i:len(F[i])); R=F[ref]
    mask=[True]*len(R)
    for j,G in enumerate(F):
        if j==ref: continue
        m=[False]*len(R)
        for b in blocks(R,G):
            for k in range(b.a,b.a+b.size): m[k]=True
        mask=[x and y for x,y in zip(mask,m)]
    clean=[h for h,k in zip(R,mask) if k]
    pts={}
    for j,G in enumerate(F):
        bl=blocks(clean,G)
        if not bl: continue
        if bl[0].b>0: pts.setdefault(0,[]).append(bl[0].b*spf)
        for x,y in zip(bl,bl[1:]):
            gap=y.b-(x.b+x.size)-(y.a-(x.a+x.size))
            if gap>0: pts.setdefault(x.a+x.size,[]).append(gap*spf)
        tail=len(G)-(bl[-1].b+bl[-1].size)
        if tail>0: pts.setdefault(len(clean),[]).append(tail*spf)
    merged=[]
    for p in sorted(pts):
        if merged and p-merged[-1][0] < 3/spf: merged[-1][1].extend(pts[p])
        else: merged.append([p,list(pts[p])])
    print(f"{len(F)} copies, lengths {[fmt(len(g)*spf) for g in F]}; show without ads {fmt(len(clean)*spf)}")
    for p,ads in merged:
        kind='pre-roll' if p==0 else ('post-roll' if p>=len(clean)-2 else 'mid-roll')
        print(f"  {kind:9s} at {fmt(p*spf)}  seen in {len(ads)}/{len(F)} copies, ad length {min(ads):.0f}-{max(ads):.0f}s")
analyze(sys.argv[1:])
