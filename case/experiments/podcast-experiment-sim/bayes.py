# Bayesian stop check for the podcast import experiment (experiment 1).
# Current setup, 7 December 2026: baseline 60% (Eugene's assumptions), MDE +5 points to 65%,
# 94 import starters a week split half and half (about 6.7 a day per group),
# outcomes count after 14 days, weekly looks from week 4, ship at a 95% chance of better, stop at week 24.
import numpy as np
rng = np.random.default_rng(1)
PER_DAY = 94 / 7 / 2
BASE = 0.60

def run(p1, maxw, runs=1500):
    stops = []; ships = 0
    days = maxw * 7
    for _ in range(runs):
        na = rng.poisson(PER_DAY, days); nb = rng.poisson(PER_DAY, days)
        ya = rng.binomial(na, BASE); yb = rng.binomial(nb, p1)
        done = None
        for w in range(4, maxw + 1):
            mature = w * 7 - 14
            if mature <= 0:
                continue
            A = ya[:mature].sum(); NA = na[:mature].sum(); B = yb[:mature].sum(); NB = nb[:mature].sum()
            sa = rng.beta(1 + A, 1 + NA - A, 4000); sb = rng.beta(1 + B, 1 + NB - B, 4000)
            if (sb > sa).mean() > 0.95:
                done = w; ships += 1; break
        stops.append(done or maxw)
    return float(np.median(stops)), ships / runs

if __name__ == "__main__":
    print("True +5 points (60% to 65%): median stop week, share that ships", run(0.65, 24))
    print("No real lift (60% both): median stop week, share that ships", run(0.60, 24))
