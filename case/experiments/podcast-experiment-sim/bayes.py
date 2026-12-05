import numpy as np
rng=np.random.default_rng(1)
def run(p1,maxw,runs=3000):
    stops=[];ships=0
    for _ in range(runs):
        days=maxw*7
        # enrollment per day per group ~ 16
        na=np.zeros(days);nb=np.zeros(days);ya=np.zeros(days);yb=np.zeros(days)
        for d in range(days):
            a=rng.poisson(16);b=rng.poisson(16)
            na[d]=a;nb[d]=b;ya[d]=rng.binomial(a,.2);yb[d]=rng.binomial(b,p1)
        done=None
        for w in range(4,maxw+1):
            mature=w*7-14
            if mature<=0: continue
            A=ya[:mature].sum();NA=na[:mature].sum();B=yb[:mature].sum();NB=nb[:mature].sum()
            sa=rng.beta(1+A,1+NA-A,4000);sb=rng.beta(1+B,1+NB-B,4000)
            if (sb>sa).mean()>0.95: done=w;ships+=1;break
        stops.append(done or maxw)
    return np.median(stops),ships/runs
for maxw in (10,12):
    print(maxw,'H1',run(.25,maxw,800),'H0',run(.20,maxw,800))
