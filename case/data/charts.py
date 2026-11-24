"""Charts for case/data. Run: python3 case/data/charts.py (needs matplotlib)."""
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from pathlib import Path
OUT=Path(__file__).parent/"charts"
C=["#2a78d6","#eb6834","#1baf7a","#eda100","#e87ba4","#008300","#6250d6","#e34948"]
INK,INK2,GRID,BG="#0b0b0b","#52514e","#e4e3df","#fcfcfb"
plt.rcParams.update({"font.size":11,"axes.edgecolor":GRID,"axes.labelcolor":INK2,"xtick.color":INK2,"ytick.color":INK2,
 "axes.spines.top":False,"axes.spines.right":False,"figure.facecolor":BG,"axes.facecolor":BG,"text.color":INK,"axes.titleweight":"bold","axes.titlesize":13})
def save(fig,name,src="Source: beehiiv Growth PM case PDF. Math in case/data/calc.py."):
    fig.text(0.01,-0.3/fig.get_figheight(),src,fontsize=8.5,color=INK2); fig.savefig(OUT/name,dpi=160,bbox_inches="tight"); plt.close(fig)
I={'No experience':(5300,3380,2302,1452,740,106,49),'Experienced':(1400,980,758,548,350,77,82),
   'Migrating':(1500,1200,1050,900,690,250,118),'Business':(500,300,200,140,70,8,135),'Just exploring':(1300,520,260,110,50,6,45)}

# 1 where signups end up
fig,ax=plt.subplots(figsize=(10,4.2))
names=list(I)[::-1]; labels=["Never finished onboarding","Onboarded, no post","Created, never published","Published"]
for i,n in enumerate(names):
    s,o,c,t,p,*_=I[n]; parts=[s-o,o-c,c-p,p]; left=0
    for j,v in enumerate(parts):
        ax.barh(i,v,left=left,color=C[j],edgecolor=BG,linewidth=2,height=0.7,label=labels[j] if i==0 else None)
        if v>=180: ax.text(left+v/2,i,f"{v:,}",ha="center",va="center",fontsize=9,color="white" if j in (0,5) else INK)
        left+=v
ax.set_yticks(range(len(names)),names); ax.set_xlabel("Signups per week")
ax.legend(ncol=4,loc="upper center",bbox_to_anchor=(0.5,1.13),frameon=False,fontsize=9.5)
ax.set_title("Where each week's 10,000 signups end up, by intent",pad=34,loc="left"); ax.grid(axis="x",color=GRID); ax.set_axisbelow(True)
save(fig,"1-where-signups-end-up.png")

# 2 step rates
fig,ax=plt.subplots(figsize=(9,4.6))
steps=["Finish\nonboarding","Create a post\n(of onboarded)","Send a test\n(of creators)","Publish\n(per test sender)"]
for k,(n,v) in enumerate(I.items()):
    s,o,c,t,p,*_=v; r=[o/s,c/o,t/c,p/t]
    ax.plot(range(4),[x*100 for x in r],color=C[k],lw=2,marker="o",ms=8,mec=BG,mew=2,label=n)
    ax.text(3.08,r[3]*100+{"No experience":1.6,"Business":-1.6}.get(n,0),n,va="center",fontsize=9.5,color=INK2)
ax.set_xticks(range(4),steps); ax.set_ylim(30,95); ax.set_ylabel("Step conversion, %"); ax.set_xlim(-0.2,3.9)
ax.grid(axis="y",color=GRID); ax.set_axisbelow(True); ax.legend(frameon=False,fontsize=9,ncol=5,loc="upper center",bbox_to_anchor=(0.5,1.12))
ax.set_title("Each step as a share of the step before it. The gap is widest at the last step.",loc="left",pad=30)
save(fig,"2-step-rates-by-intent.png","Last step is a ratio: 250 of 1,900 publishers never sent a test. Source: case PDF, table 1.")

# 3 the 8.4x taken apart
fig,ax=plt.subplots(figsize=(9,3.8))
lab=["Publishers vs all non-publishers\n(the case's 8.4x)","Publishers vs users who sent\na test but never published","Same gap inside each intent\nsegment (model, see calc.py)","Gap you'd see if publishing did\nnothing (intent mix alone)"]
val=[8.44,5.21,4.68,2.16]
ax.barh(range(4)[::-1],val,color=[C[0],C[0],C[0],"#b8b7b2"],height=0.6,edgecolor=BG)
for i,v in zip(range(4)[::-1],val): ax.text(v+0.1,i,f"{v:.1f}x",va="center",fontsize=11,fontweight="bold")
ax.set_yticks(range(4)[::-1],lab,fontsize=9.5); ax.set_xlim(0,10); ax.axvline(1,color=INK2,lw=1,ls=":")
ax.set_title("How big is the publish-to-paid gap? It depends on who you compare",loc="left"); ax.set_xlabel("Paid conversion, publishers divided by comparison group")
save(fig,"3-the-8x-taken-apart.png")

# 4 where paid users come from
fig,ax=plt.subplots(figsize=(9,3.8))
r=4.68; names=list(I)[::-1]
for i,n in enumerate(names):
    s,o,c,t,p,pd,_=I[n]; a=pd/(p*r+(s-p)); pp=p*a*r; npd=pd-pp
    ax.barh(i,pp,color=C[0],edgecolor=BG,height=0.65,label="Paid, published first post" if i==0 else None)
    ax.barh(i,npd,left=pp,color=C[1],edgecolor=BG,height=0.65,label="Paid, never published" if i==0 else None)
    ax.text(pd+3,i,f"{pd} paid ({pd/447:.0%})",va="center",fontsize=9.5)
ax.set_yticks(range(len(names)),names); ax.set_xlim(0,320); ax.set_xlabel("New paid users per week")
ax.legend(frameon=False,fontsize=9.5,loc="lower right"); ax.set_title("Migrators bring 56% of new paid users from 15% of signups",loc="left")
save(fig,"4-where-paid-comes-from.png","Split between published and never published is a model (same multiplier in every segment). Totals are from the case.")

# 5 audience at first send vs Free cap
fig,ax=plt.subplots(figsize=(9,3.4))
seg=["From scratch","Business","Experienced","Migrators"]; aud=[12,60,250,4800]
ax.barh(range(4),aud,color=C[0],height=0.55,edgecolor=BG); ax.set_xscale("log")
for i,v in enumerate(aud): ax.text(v*1.12,i,f"{v:,}",va="center",fontweight="bold")
ax.axvline(2500,color=C[7],lw=2,ls="--"); ax.text(2500*0.92,2.5,"Free plan cap:\n2,500 subscribers",color=INK,ha="right",fontsize=9.5)
ax.set_yticks(range(4),seg); ax.set_xlim(5,20000); ax.set_xticks([10,100,1000,10000],["10","100","1,000","10,000"]); ax.set_xlabel("Median subscribers at first send (log scale)")
ax.set_title("A median migrator's first send is bigger than the Free plan allows",loc="left")
save(fig,"5-audience-vs-free-cap.png","Medians from the case PDF. Free cap from beehiiv's pricing page (knowledge/product).")

# 6 sizing
fig,ax=plt.subplots(figsize=(10,4.3))
sc=["A. No-exp: publish of\ncreators 32% to 46%\n(+319 publishers/wk)","B. 20% of test-only\nusers publish\n(+300/wk)","E. Migrators: publish\nof creators 66% to 76%\n(+108/wk)","C. No-exp onboarding\n64% to 70%\n(+72/wk)"]
naive=[2285,1971,774,518]; model=[807,1110,1280,183]; half=[403,555,640,91]
import numpy as np; x=np.arange(4); w=0.26
for k,(vals,lab) in enumerate(((naive,"If every publisher gains the full 8.4x gap"),(model,"Segment model, publishing fully causal"),(half,"Segment model, half causal"))):
    b=ax.bar(x+(k-1)*w,vals,w,color=C[k],edgecolor=BG,linewidth=2,label=lab)
    for xi,v in zip(x+(k-1)*w,vals): ax.text(xi,v+30,f"{v:,}",ha="center",fontsize=8.5)
ax.set_xticks(x,sc,fontsize=9); ax.set_ylabel("Extra paid users per year"); ax.grid(axis="y",color=GRID); ax.set_axisbelow(True)
ax.legend(frameon=False,fontsize=9,loc="upper right"); ax.set_title("Same publisher gain, very different paid outcome: who publishes matters",loc="left")
save(fig,"6-sizing.png")

# 7 exit survey vs non-publisher mix
fig,ax=plt.subplots(figsize=(9,3.4))
rs=["Don't know what to write","Too few subscribers to bother","Just exploring","Editor or design felt complex","Still setting up website or branding"]
v=[31,24,19,14,12]
ax.barh(range(5)[::-1],v,color=C[0],height=0.6,edgecolor=BG)
for i,val in zip(range(5)[::-1],v): ax.text(val+0.5,i,f"{val}%  (about {round(val*81,-2):,.0f} a week if respondents are typical)",va="center",fontsize=9)
ax.set_yticks(range(5)[::-1],rs); ax.set_xlim(0,75); ax.set_xlabel("Share of 1,200 respondents (one answer each, adds to exactly 100%)")
ax.set_title("Exit survey: five answers that add up to exactly 100%",loc="left")
save(fig,"7-exit-survey.png")
print("ok")
